import { dependenciasDePrecios } from '@/lib/integrations/mercadolibre/precios-deps';
import { atenderPrecios } from '@/lib/integrations/mercadolibre/precios-ruta';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
// Hasta 5 publicaciones, de a una: leer, escribir, esperar 4 segundos y volver a leer.
export const maxDuration = 60;

/**
 * Cambiar el precio de hasta 5 publicaciones de Mercado Libre, a pedido de la
 * óptica y SÓLO después de que Juan lo revisó y lo aprobó allá.
 *
 * ES UN SIMULACRO SALVO QUE SE DIGA LO CONTRARIO, Y APLICAR TIENE CANDADO
 *
 * `{ modo: 'simular' }` (el de por omisión) lee las publicaciones y contesta
 * qué mandaría, sin mandar nada. `{ modo: 'aplicar' }` escribe, pero sólo si
 * este servidor tiene `ML_PRECIOS_ESCRITURA=1`; si no, contesta 403
 * `escritura_apagada` sin siquiera leer. Las reglas y la comprobación de
 * después están en `lib/integrations/mercadolibre/precios.ts`.
 *
 * Entra por `OPTISYS_TOKEN`, la llave que la óptica ya tiene, y es POST por lo
 * mismo que las otras rutas que hacen algo: no se dispara con un link.
 */
export async function POST(request: Request) {
  return atenderPrecios(request, dependenciasDePrecios());
}
