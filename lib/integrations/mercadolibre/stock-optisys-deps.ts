import 'server-only';
import { createAdminClient } from '@/lib/supabase/admin';
import { mlFetch } from '@/lib/integrations/mercadolibre/api-client';
import { syncStockFromMLItem } from '@/lib/integrations/mercadolibre/sync-stock';
import type {
  DependenciasDeStock,
  VarianteDeLaWeb,
} from '@/lib/integrations/mercadolibre/stock-optisys';

/**
 * Las dependencias de verdad de `sumarStock`: leer y escribir en Mercado Libre
 * con el token de la tienda, y mirar y copiar el stock de la web.
 *
 * La ÚNICA escritura a Mercado Libre de todo esto está en `escribir`, y sólo se
 * llega ahí si `escrituraEncendida` es verdadera, o sea si el servidor tiene
 * `ML_STOCK_ESCRITURA=1`. Es una variable propia, distinta de la de precios:
 * encender una no enciende la otra. Sin ella (que NO está puesta en ningún
 * entorno hasta que Juan lo decida) `sumarStock` corta antes de leer nada.
 *
 * Se escribe igual que cuando entra un pedido de la web (`sync-stock.ts`): el
 * número entero de `available_quantity`, en la publicación o en uno de sus
 * colores.
 */

/** Lo mismo que mira la copia Mercado Libre -> web antes de pisar un stock. */
const RECIEN_MS = 15_000;
const AVISOS_DESDE_MS = 24 * 60 * 60 * 1000;

type FilaDeVariante = {
  id: string;
  stock_qty: number;
  updated_at: string | null;
  mercadolibre_variation_code: string | null;
};

/**
 * Las variantes de la web atadas a una publicación, y si alguna tiene un aviso
 * de stock hacia Mercado Libre sin terminar (o se movió hace instantes: una
 * reserva cuyo aviso todavía no quedó anotado). Null: no se pudo consultar.
 */
async function variantesDeLaWeb(itemId: string): Promise<VarianteDeLaWeb[] | null> {
  const supabase = createAdminClient();
  const { data: variantes, error } = await supabase
    .from('product_variants')
    .select('id, stock_qty, updated_at, mercadolibre_variation_code')
    .eq('mercadolibre_item_id', itemId)
    .returns<FilaDeVariante[]>();
  if (error || !variantes) return null;
  if (variantes.length === 0) return [];

  const { data: avisos, error: errorDeAvisos } = await supabase
    .from('marketplace_sync_errors')
    .select('variant_id')
    .eq('operation', 'sync_stock_outbound')
    .is('resolved_at', null)
    .gte('created_at', new Date(Date.now() - AVISOS_DESDE_MS).toISOString())
    .in(
      'variant_id',
      variantes.map((v) => v.id),
    )
    .returns<{ variant_id: string }[]>();
  if (errorDeAvisos || !avisos) return null;

  const conAviso = new Set(avisos.map((a) => a.variant_id));
  return variantes.map((v) => ({
    codigo: v.mercadolibre_variation_code,
    stock: v.stock_qty,
    enCamino:
      conAviso.has(v.id) ||
      (!!v.updated_at && Date.now() - Date.parse(v.updated_at) < RECIEN_MS),
  }));
}

export function dependenciasDeStock(): DependenciasDeStock {
  return {
    escrituraEncendida: process.env.ML_STOCK_ESCRITURA === '1',
    esperar: (ms) => new Promise((listo) => setTimeout(listo, ms)),
    async leer(itemId) {
      const r = await mlFetch<unknown>(`/items/${itemId}?include_attributes=all`, {
        operation: 'stock_optisys_leer',
        cache: 'no-store',
        signal: AbortSignal.timeout(10_000),
      });
      return r.ok ? { ok: true, item: r.data } : { ok: false, motivo: r.error };
    },
    async escribir(itemId, variationId, cantidad) {
      const ruta = variationId
        ? `/items/${itemId}/variations/${variationId}`
        : `/items/${itemId}`;
      const r = await mlFetch<unknown>(ruta, {
        operation: 'stock_optisys_escribir',
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ available_quantity: cantidad }),
        signal: AbortSignal.timeout(15_000),
      });
      return r.ok ? { ok: true } : { ok: false, motivo: r.error };
    },
    variantesDeLaWeb,
    async copiarALaWeb(itemId) {
      // La misma copia que disparan el aviso de Mercado Libre y la tarea de cada hora.
      const copia = await syncStockFromMLItem(itemId);
      if (copia.reason === 'no_mapped_variants') return [];
      return variantesDeLaWeb(itemId);
    },
  };
}
