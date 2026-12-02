import 'server-only';
import { mlFetch } from '@/lib/integrations/mercadolibre/api-client';
import type { DependenciasDePrecios } from '@/lib/integrations/mercadolibre/precios';

/**
 * Las dependencias de verdad de `cambiarPrecios`: leer y escribir en Mercado
 * Libre con el token de la tienda.
 *
 * La ÚNICA escritura a Mercado Libre de todo el sistema de precios está en
 * `escribir`, y sólo se llega ahí si `escrituraEncendida` es verdadera, o sea
 * si el servidor tiene `ML_PRECIOS_ESCRITURA=1`. Sin esa variable (que NO está
 * puesta en ningún entorno hasta que Juan lo decida) `cambiarPrecios` corta
 * antes de leer nada.
 */
export function dependenciasDePrecios(): DependenciasDePrecios {
  return {
    escrituraEncendida: process.env.ML_PRECIOS_ESCRITURA === '1',
    esperar: (ms) => new Promise((listo) => setTimeout(listo, ms)),
    async leer(itemId) {
      const r = await mlFetch<unknown>(`/items/${itemId}?include_attributes=all`, {
        operation: 'precio_leer',
        cache: 'no-store',
        signal: AbortSignal.timeout(10_000),
      });
      return r.ok ? { ok: true, item: r.data } : { ok: false, motivo: r.error };
    },
    async escribir(itemId, cuerpo) {
      const r = await mlFetch<unknown>(`/items/${itemId}`, {
        operation: 'precio_escribir',
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cuerpo),
        signal: AbortSignal.timeout(15_000),
      });
      return r.ok ? { ok: true } : { ok: false, motivo: r.error };
    },
  };
}
