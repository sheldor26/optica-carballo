import 'server-only';
import { Preference } from 'mercadopago';
import { getMpClient } from './client';
import { maxInstallmentsForBrands } from '@/lib/site/installments';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export type CreatePreferenceResult =
  | {
      ok: true;
      preferenceId: string;
      initPoint: string; // URL para redirigir al user al checkout MP
      sandboxInitPoint: string; // URL del sandbox MP (cuando token=TEST)
    }
  | { ok: false; error: string };

/**
 * Crea una preferencia de pago en Mercado Pago Checkout Pro.
 *
 * Estructura del payload (Checkout Pro V1):
 *   - items: lista de productos con title/quantity/unit_price.
 *   - payer: email del cliente (auto-rellena en MP).
 *   - back_urls: a dónde redirige MP post-pago (success/pending/failure).
 *   - auto_return: 'approved' → redirige automáticamente si pago aprobado.
 *   - external_reference: nuestro order_number (formato OC-YYYY-NNNNN).
 *     Esto nos permite matchear el webhook con la orden en DB.
 *   - notification_url: a dónde MP postea eventos de payment (webhook).
 *     Sub-feature 3 implementa el handler en /api/mp/webhook.
 *   - statement_descriptor: texto que aparece en el resumen del cliente.
 *
 * Trick: el `shipping` se agrega como un item separado en la lista. MP no
 * tiene un campo dedicado de "envío" en Checkout Pro V1, así que va inline.
 *
 * IMPORTANTE: `external_reference` debe ser único por order. Usamos el
 * `order_number` (OC-YYYY-NNNNN), que ya es UNIQUE en DB.
 */
type MpItem = {
  id: string;
  title: string;
  description: string;
  quantity: number;
  unit_price: number; // MP usa decimales, no centavos
  currency_id: 'ARS';
};

/** Item de envío como línea extra (Checkout Pro V1 no tiene campo de envío).
 * ID convencional 'SHIPPING' para poder filtrarlo del cart real en el webhook. */
function shippingMpItem(shippingCents: number, label: string): MpItem | null {
  if (shippingCents <= 0) return null;
  return {
    id: 'SHIPPING',
    title: `Envío — ${label}`.slice(0, 256),
    description: 'Costo de envío',
    quantity: 1,
    unit_price: shippingCents / 100,
    currency_id: 'ARS',
  };
}

/**
 * Core: arma el body de la preferencia con items ya normalizados y la crea en
 * MP. Lo comparten el checkout (desde el cart) y "retomar pago" (desde la order).
 */
async function createPreferenceFromItems(args: {
  orderNumber: string;
  payerEmail: string;
  items: MpItem[];
  /** Tope de cuotas del pago (ver `maxInstallmentsForBrands`); `undefined` =
   * sin tope (valen las cuotas que MP ofrezca para la cuenta). */
  maxInstallments?: number;
}): Promise<CreatePreferenceResult> {
  if (args.items.length === 0) {
    return { ok: false, error: 'Sin items para cobrar.' };
  }

  // MP rechaza `auto_return` cuando back_urls apuntan a localhost. En dev local
  // lo omitimos (el user clickea "Volver al sitio"). En prod funciona normal.
  const isLocalhost =
    SITE_URL.includes('localhost') || SITE_URL.includes('127.0.0.1');

  const body = {
    items: args.items,
    payer: { email: args.payerEmail },
    external_reference: args.orderNumber,
    back_urls: {
      success: `${SITE_URL}/checkout/exito`,
      pending: `${SITE_URL}/checkout/pendiente`,
      failure: `${SITE_URL}/checkout/error`,
    },
    ...(isLocalhost ? {} : { auto_return: 'approved' as const }),
    ...(args.maxInstallments
      ? { payment_methods: { installments: args.maxInstallments } }
      : {}),
    statement_descriptor: 'OPTICA CARBALLO',
    notification_url: `${SITE_URL}/api/mp/webhook`,
    metadata: { order_number: args.orderNumber },
  };

  try {
    const client = getMpClient();
    const preference = new Preference(client);
    const result = await preference.create({ body });

    if (!result.id || !result.init_point) {
      return {
        ok: false,
        error: 'Mercado Pago no devolvió un init_point válido.',
      };
    }

    return {
      ok: true,
      preferenceId: result.id,
      initPoint: result.init_point,
      sandboxInitPoint: result.sandbox_init_point ?? result.init_point,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, error: `Error de Mercado Pago: ${message}` };
  }
}

/** Línea de un pedido ya creado (datos de `order_items`) para "retomar pago". */
export type OrderLineItem = {
  sku: string;
  title: string;
  quantity: number;
  unitPriceCents: number;
};

/**
 * Crea una preferencia para una orden YA existente (flujo "retomar pago" de un
 * pedido `pending`). Reconstruye los items desde `order_items` en vez del cart.
 * Mismo `external_reference` (order_number) → el webhook matchea igual.
 */
export async function createCheckoutPreferenceFromOrder(args: {
  orderNumber: string;
  payerEmail: string;
  items: OrderLineItem[];
  shippingCents: number;
  shippingLabel?: string;
  /** Descuento de cupón guardado en el pedido (`orders.discount_cents`). */
  discountCents: number;
  /** Total guardado en el pedido (`orders.total_cents`): es lo que se cobra. */
  totalCents: number;
  /** Marca de cada ítem del pedido (`order_items.brand_name`), para el tope
   * de cuotas. Obligatorio a propósito: que no se pueda olvidar. */
  brands: ReadonlyArray<string | null | undefined>;
}): Promise<CreatePreferenceResult> {
  const items: MpItem[] = args.items.map((it) => ({
    id: it.sku,
    title: it.title.slice(0, 256),
    description: `SKU ${it.sku}`.slice(0, 256),
    quantity: it.quantity,
    unit_price: it.unitPriceCents / 100,
    currency_id: 'ARS',
  }));

  // Con cupón de descuento, Checkout Pro no admite líneas en negativo: todo el
  // pedido (productos con descuento + envío) va en UNA línea por el total
  // guardado. El detalle por producto queda en nuestro pedido.
  let lines: MpItem[];
  if (args.discountCents > 0) {
    lines = [
      {
        id: 'ORDER',
        title: `Pedido ${args.orderNumber} (con descuento)`.slice(0, 256),
        description: 'Productos y envío con descuento',
        quantity: 1,
        unit_price: args.totalCents / 100,
        currency_id: 'ARS',
      },
    ];
  } else {
    lines = items;
    const ship = shippingMpItem(args.shippingCents, args.shippingLabel ?? 'Envío');
    if (ship) lines.push(ship);
  }

  // Control final: lo que cobra Mercado Pago tiene que ser EXACTAMENTE el total
  // del pedido. Si no cierra, no se cobra (mejor frenar que cobrar mal).
  const mpCents = lines.reduce(
    (n, it) => n + Math.round(it.unit_price * 100) * it.quantity,
    0,
  );
  if (args.totalCents <= 0 || mpCents !== args.totalCents) {
    return {
      ok: false,
      error: 'El importe a cobrar no coincide con el pedido.',
    };
  }

  return createPreferenceFromItems({
    orderNumber: args.orderNumber,
    payerEmail: args.payerEmail,
    items: lines,
    maxInstallments: maxInstallmentsForBrands(args.brands),
  });
}
