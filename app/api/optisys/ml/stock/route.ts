import { atenderStock } from '@/lib/integrations/mercadolibre/stock-optisys';
import { dependenciasDeStock } from '@/lib/integrations/mercadolibre/stock-optisys-deps';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
// Hasta 5 stocks: leer y escribir de a uno, esperar 4 segundos, volver a leer y copiar a la web.
export const maxDuration = 60;

/**
 * Sumarle a hasta 5 publicaciones de Mercado Libre las unidades que entraron
 * con una factura, a pedido de la óptica y SÓLO después de que Juan lo revisó y
 * lo confirmó allá.
 *
 * ES UN SIMULACRO SALVO QUE SE DIGA LO CONTRARIO, Y APLICAR TIENE CANDADO
 *
 * `{ modo: 'simular' }` (el de por omisión) lee las publicaciones y contesta
 * qué haría, sin escribir nada. `{ modo: 'aplicar' }` escribe, pero sólo si
 * este servidor tiene `ML_STOCK_ESCRITURA=1` (una variable propia, distinta de
 * la de precios); si no, contesta 403 `escritura_apagada` sin siquiera leer.
 * Las reglas y la comprobación de después están en
 * `lib/integrations/mercadolibre/stock-optisys.ts`.
 *
 * Entra por `OPTISYS_TOKEN`, la llave que la óptica ya tiene, y es POST por lo
 * mismo que las otras rutas que hacen algo: no se dispara con un link.
 */
export async function POST(request: Request) {
  return atenderStock(request, dependenciasDeStock());
}
