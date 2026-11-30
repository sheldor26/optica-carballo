import 'server-only';
import { createAdminClient } from '@/lib/supabase/admin';
import { mlFetch } from '@/lib/integrations/mercadolibre/api-client';
import type { SyncResult } from '@/lib/integrations/mercadolibre/types';
import {
  idsDePagos,
  resumirCobro,
  type Cobro,
  type PagoDeMP,
} from './payouts-mapping';

/**
 * Traer cuánto acreditó Mercado Pago por cada venta de Mercado Libre.
 *
 * SÓLO LEE (GET /v1/payments/{id}). Va de a tandas: primero las ventas nunca
 * miradas y después las recientes, que pueden terminar en devolución.
 */

/** La ruta tiene maxDuration = 60. */
const PRESUPUESTO_MS = 42_000;
const POR_CORRIDA = 90;
/** Hasta cuándo se vuelve a mirar una venta ya leída, y cada cuánto. */
const DIAS_QUE_PUEDE_CAMBIAR = 60;
const HORAS_PARA_RELEER = 24;
const PAGOS_MAX = 5;

export type Pendiente = {
  order_id: string;
  external_id: string;
  pagos: unknown;
};

export type DependenciasCobros = {
  ahora(): number;
  pendientes(pedido: {
    limite: number;
    desde: string;
    releerAntes: string;
  }): Promise<Pendiente[]>;
  pedir(path: string): Promise<SyncResult<PagoDeMP>>;
  /** Con `cobro` en null sólo anota el intento: no pisa lo guardado. */
  guardar(orderId: string, cobro: Cobro | null, cuando: string): Promise<void>;
};

export type ResumenCobros = {
  revisadas: number;
  guardadas: number;
  corte: string | null;
  errores: string[];
};

function dependenciasReales(): DependenciasCobros {
  const supabase = createAdminClient();
  return {
    ahora: () => Date.now(),
    async pendientes({ limite, desde, releerAntes }) {
      const { data, error } = await supabase.rpc(
        'marketplace_cobros_pendientes',
        { p_limite: limite, p_desde: desde, p_releer_antes: releerAntes },
      );
      if (error) throw new Error(`leer pendientes: ${error.message}`);
      return (data ?? []) as Pendiente[];
    },
    pedir: (path) =>
      mlFetch<PagoDeMP>(path, {
        operation: 'cobro_de_venta',
        cache: 'no-store',
        signal: AbortSignal.timeout(10_000),
      }),
    async guardar(orderId, cobro, cuando) {
      const { error } = await supabase.from('marketplace_order_payouts').upsert(
        {
          order_id: orderId,
          checked_at: cuando,
          ...(cobro ? { ...cobro, fetched_at: cuando } : {}),
        },
        { onConflict: 'order_id' },
      );
      if (error) throw new Error(`guardar el cobro: ${error.message}`);
    },
  };
}

const CORTAN = ['rate_limited', 'token_expired', 'token_invalid'];

export async function traerCobros(
  deps: DependenciasCobros = dependenciasReales(),
): Promise<ResumenCobros> {
  const inicio = deps.ahora();
  const dia = 24 * 60 * 60 * 1000;
  const resumen: ResumenCobros = {
    revisadas: 0,
    guardadas: 0,
    corte: null,
    errores: [],
  };
  const filas = await deps.pendientes({
    limite: POR_CORRIDA,
    desde: new Date(inicio - DIAS_QUE_PUEDE_CAMBIAR * dia).toISOString(),
    releerAntes: new Date(
      inicio - HORAS_PARA_RELEER * 60 * 60 * 1000,
    ).toISOString(),
  });

  for (const fila of filas) {
    if (deps.ahora() - inicio > PRESUPUESTO_MS) {
      resumen.corte = 'tiempo';
      break;
    }
    const pagos: PagoDeMP[] = [];
    let falla: string | null = null;
    for (const id of idsDePagos(fila.pagos).slice(0, PAGOS_MAX)) {
      const r = await deps.pedir(
        `https://api.mercadopago.com/v1/payments/${id}`,
      );
      if (!r.ok) {
        falla = r.error;
        break;
      }
      pagos.push(r.data);
    }
    if (falla && CORTAN.includes(falla)) {
      resumen.corte = falla;
      break;
    }
    try {
      const cobro = falla ? null : resumirCobro(pagos);
      await deps.guardar(
        fila.order_id,
        cobro,
        new Date(deps.ahora()).toISOString(),
      );
      resumen.revisadas++;
      if (cobro) resumen.guardadas++;
      else resumen.errores.push(`venta ${fila.external_id}: ${falla ?? 'sin dato'}`);
    } catch (err) {
      resumen.errores.push(
        `venta ${fila.external_id}: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }
  resumen.errores = resumen.errores.slice(0, 20);
  return resumen;
}
