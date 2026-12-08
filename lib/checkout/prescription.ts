import { CATEGORIES } from '@/lib/catalog/categories';
import type { ResolvedCart } from '@/lib/cart/types';
import type { PrescriptionCookie } from '@/lib/prescription-cookie/types';

/**
 * `true` si el carrito tiene al menos un armazón de la categoría receta.
 *
 * La receta es OPCIONAL (decisión del founder 2026-12-08, ADR-030): online se
 * vende el ARMAZÓN (viene con lentes demo, sin graduación; los cristales se
 * cotizan aparte), así que no hace falta receta para comprarlo. La regla dura
 * "no vender recetados sin receta" sigue valiendo para los cristales graduados:
 * la receta se pide y se valida antes de armar. Este helper solo decide si se
 * ofrece cargarla (y si se avisa del plazo de armado).
 *
 * Sin `'server-only'` a propósito — función pura sobre datos planos, se reusa
 * en server (checkout page/actions) y en componentes cliente.
 */
export function cartHasRxFrames(cart: ResolvedCart): boolean {
  return cart.items.some(
    (item) => item.categorySlug === CATEGORIES.rx.slug,
  );
}

/** Payload listo para el parámetro `p_prescription` de la RPC
 * `create_order_from_cart` (que hace el INSERT en `public.prescriptions`
 * server-side, con `p_user_id` aparte). Solo los campos que la cookie
 * efectivamente guarda — `patient_name`/`doctor_name`/`doctor_matricula`/
 * `image_path` quedan null (la cookie es del flow "monofocal sin
 * patología", ver `lib/prescription-cookie/types.ts`). */
export function prescriptionInsertFromCookie(cookie: PrescriptionCookie) {
  return {
    od_sphere: cookie.od.esf,
    od_cylinder: cookie.od.cil,
    od_axis: cookie.od.eje,
    od_addition: cookie.od.add,
    oi_sphere: cookie.oi.esf,
    oi_cylinder: cookie.oi.cil,
    oi_axis: cookie.oi.eje,
    oi_addition: cookie.oi.add,
    pupillary_distance: cookie.dnp,
    expires_at: cookie.expirationDate,
  };
}
