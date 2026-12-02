'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { getCurrentProfile } from '@/lib/auth/server';
import { readCartCookie, deleteCartCookie } from '@/lib/cart/cookie';
import { resolveCart } from '@/lib/cart/queries';
import { fetchAddressById } from '@/lib/addresses/queries';
import { pickupQuote } from '@/lib/shipping';
import { resolveShippingQuotes } from '@/lib/shipping-server';
import { isCheckoutEnabled } from '@/lib/features';
import { getPrescriptionFromCookie } from '@/lib/prescription-cookie/actions';
import { cartRequiresPrescription } from './prescription';
import {
  createOrderFromCart,
  fetchOrderForPayment,
  orderExistsForKey,
  updateOrderMpPreference,
} from './orders';
import { createCheckoutPreferenceFromOrder } from '@/lib/mp/preferences';
import { isMpTestMode } from '@/lib/mp/client';
import { fetchOrderById } from '@/lib/orders/queries';
import { readAttributionCookie } from '@/lib/attribution';

export type CheckoutFormState = {
  ok: boolean;
  error?: string;
};

// Schema discriminated por shipping_method.
// - delivery: address_id obligatorio (UUID válido de address del user).
// - branch: address_id obligatorio + agency_code (sucursal del Correo elegida).
// - pickup: address_id opcional (no se valida); usa pickupQuote() en su lugar.
const inputSchema = z.discriminatedUnion('shipping_method', [
  z.object({
    shipping_method: z.literal('delivery'),
    address_id: z.uuid({ error: 'Elegí una dirección de envío.' }),
  }),
  z.object({
    shipping_method: z.literal('branch'),
    address_id: z.uuid({ error: 'Elegí una dirección de envío.' }),
    agency_code: z
      .string()
      .trim()
      .min(1, { error: 'Elegí una sucursal del Correo.' }),
    agency_name: z.string().trim().optional(),
  }),
  z.object({
    shipping_method: z.literal('pickup'),
    address_id: z.string().optional(),
  }),
]);

function normalizeMethod(raw: FormDataEntryValue | null): string {
  if (raw === 'pickup') return 'pickup';
  if (raw === 'branch') return 'branch';
  return 'delivery';
}

/** DNI (7-8 dígitos) o CUIT (11 dígitos, con o sin guiones: 20-12345678-9).
 * El Facturador de escritorio hace la búsqueda en el padrón AFIP con este
 * número — acá solo validamos forma, no distinguimos DNI de CUIT. */
const dniSchema = z
  .string()
  .trim()
  .transform((v) => v.replace(/[.\-\s]/g, ''))
  .pipe(
    z.string().regex(/^\d{7,11}$/, {
      error: 'DNI o CUIT inválido (solo números, 7 a 11 dígitos).',
    }),
  );

export async function submitCheckout(
  _prev: CheckoutFormState,
  formData: FormData,
): Promise<CheckoutFormState> {
  if (!isCheckoutEnabled()) {
    return { ok: false, error: 'El checkout no está habilitado.' };
  }

  const parsed = inputSchema.safeParse({
    shipping_method: normalizeMethod(formData.get('shipping_method')),
    address_id: formData.get('address_id') || undefined,
    agency_code: formData.get('agency_code') || undefined,
    agency_name: formData.get('agency_name') || undefined,
  });
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? 'Datos inválidos.',
    };
  }

  const dniParsed = dniSchema.safeParse(formData.get('customer_dni') ?? '');
  if (!dniParsed.success) {
    return {
      ok: false,
      error: dniParsed.error.issues[0]?.message ?? 'DNI o CUIT inválido.',
    };
  }
  const customerDni = dniParsed.data;

  // Idempotency key: UUID generado por el cliente al montar /checkout
  // (hidden field, estable entre reintentos del mismo submit — ver
  // `create_order_from_cart` en la migración 20260801143222, hallazgo #8).
  const idempotencyKeyParsed = z
    .uuid()
    .safeParse(formData.get('idempotency_key'));
  if (!idempotencyKeyParsed.success) {
    return { ok: false, error: 'Petición inválida. Recargá la página.' };
  }
  const idempotencyKey = idempotencyKeyParsed.data;

  // Auth — el form solo se muestra en /checkout que ya requiere auth, pero
  // defendemos en server action por si llegan acá vía otra ruta.
  const profileData = await getCurrentProfile();
  if (!profileData) {
    return { ok: false, error: 'Iniciá sesión para continuar.' };
  }
  const { user, profile } = profileData;
  if (!user.email) {
    return { ok: false, error: 'Tu cuenta no tiene email asociado.' };
  }

  // Address: requerido para delivery y branch, opcional para pickup.
  let address: Awaited<ReturnType<typeof fetchAddressById>> = null;
  if (
    parsed.data.shipping_method === 'delivery' ||
    parsed.data.shipping_method === 'branch'
  ) {
    address = await fetchAddressById(parsed.data.address_id);
    if (!address) {
      return { ok: false, error: 'La dirección elegida no existe.' };
    }
  }

  // Cart — leer + resolver contra DB.
  const cart = await readCartCookie();
  const resolved = await resolveCart(cart, { userId: user.id });
  if (resolved.items.length === 0) {
    return { ok: false, error: 'Tu carrito está vacío.' };
  }
  if (resolved.hasIssues) {
    return {
      ok: false,
      error: 'Hay items con problemas en el carrito.',
    };
  }

  // Si el carrito trae un cupón que ya no vale (venció, se agotó, ya lo usó),
  // se frena: nunca cobrar el precio completo en silencio. Excepción: un
  // reintento del mismo envío (el pedido ya existe y ya canjeó el cupón); ahí
  // el cobro sale de los importes guardados, no del carrito.
  if (
    cart.couponCode &&
    !resolved.coupon &&
    !(await orderExistsForKey(user.id, idempotencyKey))
  ) {
    return {
      ok: false,
      error:
        (resolved.couponError ?? 'El cupón ya no está disponible.') +
        ' Sacalo del carrito para continuar.',
    };
  }

  // Receta obligatoria ANTES de pagar si el carrito tiene algún producto de
  // la categoría receta (regla dura del negocio — hallazgo #6, audit
  // 2026-08-01, decisión founder). El checkout-page.tsx ya bloquea el botón
  // "Confirmar pedido" en este caso, pero se re-valida acá server-side por
  // defensa en profundidad (nunca confiar solo en el gate del cliente).
  const needsPrescription = cartRequiresPrescription(resolved);
  const prescription = needsPrescription
    ? await getPrescriptionFromCookie()
    : null;
  if (needsPrescription && !prescription) {
    return {
      ok: false,
      error:
        'Necesitás cargar tu receta antes de confirmar el pedido. Podés hacerlo en /cargar-receta o /lector-de-receta.',
    };
  }

  // Shipping (cotización FINAL que se persiste):
  // - pickup: gratis.
  // - delivery/branch: cotiza con la API MiCorreo (CP del cliente). Domicilio
  //   cae a tabla por zonas si la API falla; sucursal requiere la API (si no
  //   hay cotización de sucursal, error claro y el user usa domicilio).
  let shipping;
  let deliveryType: 'D' | 'S' | null = null;
  let agencyCode: string | null = null;
  let agencyName: string | null = null;

  if (parsed.data.shipping_method === 'pickup') {
    shipping = pickupQuote();
  } else {
    const quotes = await resolveShippingQuotes({
      subtotalCents: resolved.subtotalCents,
      provinceName: address!.province,
      postalCode: address!.postal_code,
      itemCount: resolved.items.reduce((n, it) => n + it.quantity, 0),
    });

    if (parsed.data.shipping_method === 'branch') {
      if (!quotes.branch) {
        return {
          ok: false,
          error:
            'No pudimos cotizar el envío a sucursal. Probá envío a domicilio.',
        };
      }
      shipping = quotes.branch;
      deliveryType = 'S';
      agencyCode = parsed.data.agency_code;
      agencyName = parsed.data.agency_name ?? null;
    } else {
      shipping = quotes.delivery;
      deliveryType = 'D';
    }
  }

  // Total que va a quedar en el pedido (misma cuenta que orders.ts). Un total
  // de $0 no se puede cobrar en Mercado Pago: se frena ANTES de reservar stock
  // y canjear el cupón.
  const expectedTotalCents =
    resolved.subtotalCents -
    (resolved.coupon?.discountCents ?? 0) +
    (resolved.coupon?.removeShipping ? 0 : shipping.cents);
  if (expectedTotalCents <= 0) {
    return {
      ok: false,
      error: 'El total del pedido no puede ser cero. Escribinos por WhatsApp y lo resolvemos.',
    };
  }

  const customerName =
    profile?.display_name?.trim() ||
    address?.recipient_name ||
    (user.email?.split('@')[0] ?? 'Cliente');

  const result = await createOrderFromCart({
    userId: user.id,
    userEmail: user.email,
    customerName,
    customerPhone: profile?.phone ?? null,
    customerDni,
    attribution: await readAttributionCookie(),
    cart: resolved,
    address,
    shipping,
    shippingMethod: parsed.data.shipping_method,
    deliveryType,
    agencyCode,
    agencyName,
    prescription,
    idempotencyKey,
  });

  if (!result.ok) {
    return { ok: false, error: result.error };
  }

  // Crear preferencia MP. Si falla, la order queda en DB con estado
  // `pending` y el founder puede coordinarlo manual por WhatsApp.
  // El cobro se arma SIEMPRE desde lo guardado en el pedido (ver
  // fetchOrderForPayment), no desde el carrito de esta petición.
  const persisted = await fetchOrderForPayment(result.orderId);
  const preferenceResult = persisted
    ? await createCheckoutPreferenceFromOrder({
        orderNumber: result.orderNumber,
        payerEmail: user.email,
        items: persisted.items,
        shippingCents: persisted.shippingCents,
        discountCents: persisted.discountCents,
        totalCents: persisted.totalCents,
        shippingLabel: shipping.zoneLabel,
        brands: persisted.items.map((it) => it.brandName),
      })
    : ({ ok: false, error: 'No se pudo leer el pedido.' } as const);

  if (!preferenceResult.ok) {
    // Limpiar cart (la order ya está creada) y avisar al user.
    await deleteCartCookie();
    revalidatePath('/carrito');
    revalidatePath('/mi-cuenta', 'layout');
    redirect(
      `/checkout/pendiente?order=${encodeURIComponent(result.orderNumber)}&mp_error=1`,
    );
  }

  // Guardar el preference_id en la order (best-effort; sin bloquear redirect).
  await updateOrderMpPreference({
    orderId: result.orderId,
    preferenceId: preferenceResult.preferenceId,
  });

  await deleteCartCookie();
  revalidatePath('/carrito');
  revalidatePath('/mi-cuenta', 'layout');

  // Redirect a MP. En modo test usamos sandbox_init_point; en prod, init_point.
  const checkoutUrl = isMpTestMode()
    ? preferenceResult.sandboxInitPoint
    : preferenceResult.initPoint;
  redirect(checkoutUrl);
}

/**
 * "Retomar pago" de un pedido `pending` (form action desde el detalle del
 * pedido). Recrea la preferencia MP a partir de la orden y redirige a Mercado
 * Pago. Ownership enforced por RLS (`fetchOrderById` solo devuelve órdenes del
 * user actual). Mismo `order_number` como external_reference → el webhook
 * matchea igual cuando el pago entra.
 */
export async function resumeOrderPaymentAction(
  formData: FormData,
): Promise<void> {
  if (!isCheckoutEnabled()) redirect('/mi-cuenta/pedidos');

  const orderId = String(formData.get('orderId') ?? '').trim();
  if (!orderId) redirect('/mi-cuenta/pedidos');

  const profileData = await getCurrentProfile();
  if (!profileData) redirect('/ingresar?redirect=/mi-cuenta/pedidos');

  // RLS: fetchOrderById solo devuelve la orden si es del user logueado.
  const order = await fetchOrderById(orderId);
  if (!order) redirect('/mi-cuenta/pedidos');

  // Solo se re-paga un pedido pendiente con email de pagador.
  if (order.status !== 'pending' || !order.customerEmail) {
    redirect(`/mi-cuenta/pedidos/${orderId}`);
  }

  const preferenceResult = await createCheckoutPreferenceFromOrder({
    orderNumber: order.orderNumber,
    payerEmail: order.customerEmail,
    items: order.items.map((it) => ({
      sku: it.variantSku,
      title: `${it.brandName ? `${it.brandName} ` : ''}${it.productName}`,
      quantity: it.quantity,
      unitPriceCents: it.unitPriceCents,
    })),
    shippingCents: order.shippingCents,
    discountCents: order.discountCents,
    totalCents: order.totalCents,
    brands: order.items.map((it) => it.brandName),
  });

  if (!preferenceResult.ok) {
    redirect(
      `/checkout/pendiente?order=${encodeURIComponent(order.orderNumber)}&mp_error=1`,
    );
  }

  await updateOrderMpPreference({
    orderId: order.id,
    preferenceId: preferenceResult.preferenceId,
  });

  const checkoutUrl = isMpTestMode()
    ? preferenceResult.sandboxInitPoint
    : preferenceResult.initPoint;
  redirect(checkoutUrl);
}
