/**
 * La foto del producto de cada reclamo, para los correos. SÓLO LEE (GET).
 *
 * Es un adorno: si Mercado Libre no contesta, tarda o la publicación no está, el
 * correo sale igual, sin foto. Nunca tira.
 */
import type { PedirML } from '@/lib/integrations/mercadolibre/claims';
import type { ReclamoGuardado } from '@/lib/integrations/mercadolibre/claims-mapping';
import {
  ML_ITEM_ID,
  leerPublicacion,
  type Publicacion,
} from '@/lib/integrations/mercadolibre/publicacion';

/** Más que esto no se espera por las fotos de un correo. */
export const ESPERA_FOTOS_MS = 5_000;
/** El resumen muestra hasta 20 por sección. */
const PUBLICACIONES_MAX = 30;
const A_LA_VEZ = 5;

/** `claim_id` → dirección https de la foto. */
export type Fotos = Record<string, string>;

function fotoDe(p: Publicacion, variacion: string | null): string | null {
  const suya = p.variantes.find((v) => v.id === variacion)?.fotos[0];
  return suya ?? p.fotos[0] ?? null;
}

export async function fotosDeReclamos(
  filas: ReclamoGuardado[],
  pedir: PedirML,
  esperaMs = ESPERA_FOTOS_MS,
): Promise<Fotos> {
  const fotos: Fotos = {};
  const porPublicacion = new Map<string, Array<{ claim: string; variacion: string | null }>>();
  for (const f of filas) {
    const articulo = f.order_items?.find((a) => ML_ITEM_ID.test(a.item_id ?? ''));
    if (!articulo?.item_id) continue;
    if (!porPublicacion.has(articulo.item_id) && porPublicacion.size >= PUBLICACIONES_MAX) continue;
    const lista = porPublicacion.get(articulo.item_id) ?? [];
    lista.push({ claim: f.claim_id, variacion: articulo.variation_id });
    porPublicacion.set(articulo.item_id, lista);
  }

  let vencido = false;
  const cola = [...porPublicacion];
  const trabajar = async () => {
    for (let sig = cola.shift(); sig && !vencido; sig = cola.shift()) {
      const [id, quienes] = sig;
      try {
        const r = await pedir<unknown>(`/items/${id}?include_attributes=all`, {
          operation: 'reclamo_foto',
        });
        // Si ML pide frenar, no se insiste: primero están los reclamos.
        if (!r.ok && r.error === 'rate_limited') vencido = true;
        const p = r.ok ? leerPublicacion(r.data, id) : null;
        if (!p || vencido) continue;
        for (const q of quienes) {
          const url = fotoDe(p, q.variacion);
          if (url) fotos[q.claim] = url;
        }
      } catch {
        // Sin foto.
      }
    }
  };

  let reloj: ReturnType<typeof setTimeout> | undefined;
  await Promise.race([
    Promise.all(Array.from({ length: A_LA_VEZ }, trabajar)),
    new Promise<void>((listo) => {
      reloj = setTimeout(listo, esperaMs);
    }),
  ]);
  clearTimeout(reloj);
  vencido = true;
  return { ...fotos };
}
