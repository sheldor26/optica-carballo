import { NextResponse } from 'next/server';
import { autorizadoOptiSys } from '@/lib/auth/optisys';
import { mlFetch } from '@/lib/integrations/mercadolibre/api-client';
import { getActiveMLIntegration } from '@/lib/integrations/mercadolibre/integrations-repo';
import {
  conOferta,
  ESPERAN_DESPACHO,
  leerCampanas,
  leerEnvio,
  leerEstadoDePublicacion,
  leerPedido,
  leerPlazo,
  leerResultados,
  LISTAS,
  MAX_PAGINAS_DE_LISTA,
  POR_PAGINA_DE_LISTA,
  type EnvioLeido,
  type Lista,
  type PublicacionLeida,
} from '@/lib/integrations/mercadolibre/lectura-optisys';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const maxDuration = 60;

/** Cuántas cosas se le piden a Mercado Libre a la vez. */
const A_LA_VEZ = 5;
/** Con tantas campañas seguidas sin contestar, no se insiste. */
const FALLAS_DE_CAMPANAS = 3;

type Pedir = (ruta: string, cabeceras?: Record<string, string>) => ReturnType<typeof mlFetch<unknown>>;

/**
 * Lecturas para las pantallas "Mercado Libre hoy" y "Qué cambiaría en Mercado
 * Libre" del sistema de la óptica:
 *
 *   `?envios=1,2`                        estado y plazo de despacho de cada envío
 *   `?lista=salud|sin_stock`             los números de esas publicaciones
 *   `?publicaciones=MLA1,…[&ofertas=1]`  cómo está hoy cada una
 *
 * SÓLO LECTURA: todo sale por `pedir`, que no admite otro método que GET. No
 * toca publicaciones, stock ni tablas del catálogo. Lo único que puede escribir
 * es lo que ya hace `mlFetch` (renovar el token y anotar errores).
 *
 * CONTRATO CON LA ÓPTICA: un pedido mal armado se contesta 400
 * `pedido_invalido` sin salir a Mercado Libre. Sin publicar, contesta 404.
 */
export async function GET(request: Request) {
  const rechazo = autorizadoOptiSys(request);
  if (rechazo) return rechazo;

  const pedido = leerPedido(new URL(request.url).searchParams);
  if (!pedido) return falla('pedido_invalido', 400);

  // Un solo plazo para todo: la óptica espera 40 segundos.
  const corte = AbortSignal.timeout(30_000);
  const pedir: Pedir = (ruta, cabeceras) =>
    mlFetch<unknown>(ruta, {
      operation: 'optisys_lectura',
      cache: 'no-store',
      headers: cabeceras,
      signal: AbortSignal.any([corte, AbortSignal.timeout(10_000)]),
    });

  try {
    if (pedido.modo === 'lista') return await lista(pedido.lista, pedir);
    if (pedido.modo === 'envios') return await envios(pedido.ids, pedir, corte);
    return await publicaciones(pedido.ids, pedido.ofertas, pedir, corte);
  } catch (e) {
    console.error('lectura ML: falló', e instanceof Error ? e.message : e);
    return falla('ml_no_disponible', 502);
  }
}

/**
 * De a tandas. El primero va solo: `mlFetch` renueva el token sin candado.
 */
async function repartir(ids: string[], una: (id: string) => Promise<void>) {
  await una(ids[0]!);
  for (let i = 1; i < ids.length; i += A_LA_VEZ) {
    await Promise.all(ids.slice(i, i + A_LA_VEZ).map(una));
  }
}

async function envios(ids: string[], pedir: Pedir, corte: AbortSignal) {
  const leidos: EnvioLeido[] = [];
  const fallidos: string[] = [];
  let limitado = false;

  await repartir(ids, async (id) => {
    if (limitado || corte.aborted) return void fallidos.push(id);
    try {
      // Sin esta cabecera el envío viene en el formato viejo.
      const r = await pedir(`/shipments/${id}`, { 'x-format-new': 'true' });
      if (!r.ok && r.error === 'rate_limited') limitado = true;
      const envio = r.ok ? leerEnvio(r.data, id) : null;
      if (!envio) return void fallidos.push(id);
      if (ESPERAN_DESPACHO.includes(envio.estado)) {
        // Sin plazo, el envío sale igual: la óptica dice que no se sabe.
        const s = await pedir(`/shipments/${id}/sla`).catch(() => null);
        if (s?.ok) Object.assign(envio, leerPlazo(s.data));
        else if (s && s.error === 'rate_limited') limitado = true;
      }
      leidos.push(envio);
    } catch (e) {
      console.error('lectura ML: falló el envío', id, e instanceof Error ? e.message : e);
      fallidos.push(id);
    }
  });

  if (leidos.length === 0 && limitado) return falla('rate_limited', 429);
  return responder({ ok: true, envios: leidos, fallidos, limitado }, 200);
}

async function lista(cual: Lista, pedir: Pedir) {
  const vendedor = (await getActiveMLIntegration())?.externalUserId;
  if (!vendedor || !/^\d+$/.test(vendedor)) return falla('sin_conexion_ml', 502);

  const ids = new Set<string>();
  let total: number | null = null;
  let completa = false;
  for (let pagina = 0; pagina < MAX_PAGINAS_DE_LISTA; pagina++) {
    const desde = pagina * POR_PAGINA_DE_LISTA;
    const r = await pedir(
      `/users/${vendedor}/items/search?${LISTAS[cual]}&limit=${POR_PAGINA_DE_LISTA}&offset=${desde}`,
    ).catch(() => null);
    const leida = r?.ok ? leerResultados(r.data) : null;
    if (!leida) {
      // La primera sin respuesta es un error; más adelante, una lista a medias.
      if (pagina > 0) break;
      const error = !r ? 'ml_no_disponible' : r.ok ? 'respuesta_inesperada' : r.error;
      return falla(error, error === 'rate_limited' ? 429 : 502);
    }
    leida.ids.forEach((id) => ids.add(id));
    total = leida.total;
    if (leida.cuantos < POR_PAGINA_DE_LISTA || (total !== null && desde + leida.cuantos >= total)) {
      completa = true;
      break;
    }
  }
  return responder({ ok: true, ids: [...ids], total, completa }, 200);
}

async function publicaciones(ids: string[], ofertas: boolean, pedir: Pedir, corte: AbortSignal) {
  const leidas: PublicacionLeida[] = [];
  const fallidas: string[] = [];
  const inexistentes: string[] = [];
  let limitado = false;
  let sinCampanas = 0;

  await repartir(ids, async (id) => {
    if (limitado || corte.aborted) return void fallidas.push(id);
    try {
      const r = await pedir(`/items/${id}?include_attributes=all`);
      if (!r.ok) {
        if (r.error === 'rate_limited') limitado = true;
        return void (r.error === 'not_found' ? inexistentes : fallidas).push(id);
      }
      const p = leerEstadoDePublicacion(r.data, id);
      if (!p) return void fallidas.push(id);
      if (!ofertas) return void leidas.push(p);

      // A las de Full y a las cerradas no se las toca: no hace falta preguntar.
      let campanas: string[] | null = null;
      const seMira = p.full !== true && (p.estado === 'active' || p.estado === 'paused');
      if (seMira && sinCampanas < FALLAS_DE_CAMPANAS) {
        const c = await pedir(`/seller-promotions/items/${id}?app_version=v2`).catch(() => null);
        campanas = c?.ok ? leerCampanas(c.data) : null;
        if (c && !c.ok && c.error === 'rate_limited') limitado = true;
        sinCampanas = campanas ? 0 : sinCampanas + 1;
      }
      leidas.push(conOferta(p, r.data, campanas));
    } catch (e) {
      console.error('lectura ML: falló la publicación', id, e instanceof Error ? e.message : e);
      fallidas.push(id);
    }
  });

  if (leidas.length === 0 && inexistentes.length === 0 && limitado) {
    return falla('rate_limited', 429);
  }
  return responder({ ok: true, publicaciones: leidas, fallidas, inexistentes, limitado }, 200);
}

function responder(cuerpo: object, status: number) {
  return NextResponse.json(cuerpo, { status, headers: { 'Cache-Control': 'no-store' } });
}

function falla(error: string, status: number) {
  return responder({ ok: false, error }, status);
}
