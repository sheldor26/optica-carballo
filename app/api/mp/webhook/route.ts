import { NextResponse, type NextRequest } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { releaseOrderStock } from '@/lib/checkout/orders';
import { sendAdminAlert } from '@/lib/emails/send-admin-alert';
import { TRACKER_STEPS } from '@/lib/orders/order-status';
import {
  fetchPaymentById,
  mpStatusToOrderStatus,
  validateMpSignature,
} from '@/lib/mp/webhook';
import {
  sendOrderConfirmationToCustomer,
  sendOrderNotificationToAdmin,
} from '@/lib/emails/send-order-emails';
import type {
  CustomerEmailData,
} from '@/lib/emails/templates/order-confirmation-customer';
import type {
  AdminEmailData,
} from '@/lib/emails/templates/order-notification-admin';

export const dynamic = 'force-dynamic';

/**
 * Webhook receiver para notificaciones de Mercado Pago.
 *
 * MP postea JSON con shape mínimo: { type, action, data: { id } }.
 * Para `type=payment` (lo que nos importa), `data.id` es el payment_id.
 *
 * Flow:
 *   1. Validar signature (opcional si MP_WEBHOOK_SECRET no está).
 *   2. Filtrar solo eventos de tipo `payment`.
 *   3. Fetch del payment completo vía MP API (el webhook no trae el status).
 *   4. Lookup order por `external_reference` (= order_number).
 *   5. Idempotencia: si la order ya está paid o más adelante (preparing/
 *      reviewed/shipped/delivered) y el pago mapea a "paid" → skip (MP puede
 *      reenviar la notificación de un pago ya confirmado días después; no
 *      debe regresar el status ni reenviar los emails de confirmación).
 *   6. Map MP status → order status.
 *   7. UPDATE orders + mp_payment_id + paid_at (sin regresar el status si el
 *      pedido ya progresó más allá de "paid").
 *   8. Si paso a `paid`, mandar emails (cliente + admin) — best-effort.
 *   9. Siempre responder 200 a MP (sino reintenta indefinidamente).
 *
 * Nota: en dev local MP no puede POSTear a localhost. Para testing local,
 * usar ngrok / tunnel o invocar manualmente con `curl -X POST` (skip
 * signature setting MP_WEBHOOK_SECRET vacío).
 */
export async function POST(request: NextRequest) {
  let body: { type?: string; action?: string; data?: { id?: string | number } };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid json' }, { status: 400 });
  }

  // Filtramos solo eventos de pago. MP también manda merchant_order, etc.
  if (body.type !== 'payment' || !body.data?.id) {
    return NextResponse.json({ ok: true, skipped: 'not a payment event' });
  }

  const paymentId = String(body.data.id);

  const xSignature = request.headers.get('x-signature');
  const xRequestId = request.headers.get('x-request-id');
  const sigCheck = validateMpSignature({
    xSignature,
    xRequestId,
    dataId: paymentId,
  });
  if (!sigCheck.ok) {
    console.warn('[mp-webhook] signature invalid:', sigCheck.error);
    return NextResponse.json(
      { ok: false, error: sigCheck.error },
      { status: 401 },
    );
  }

  // Obtener el payment completo de MP (el webhook no trae status).
  const payment = await fetchPaymentById(paymentId);
  if (!payment) {
    console.error('[mp-webhook] payment not found:', paymentId);
    // 503 (no 200): si Mercado Pago o la red fallan un instante, MP reintenta
    // el aviso. Con 200 el pago se perdía y el cliente quedaba sin pedido.
    return NextResponse.json(
      { ok: false, error: 'payment not found in MP api' },
      { status: 503 },
    );
  }

  if (!payment.external_reference) {
    console.error('[mp-webhook] no external_reference:', payment.id);
    return NextResponse.json({ ok: true, error: 'no external_reference' });
  }

  const orderNumber = payment.external_reference;
  const newOrderStatus = mpStatusToOrderStatus(payment.status);
  if (!newOrderStatus) {
    return NextResponse.json({
      ok: true,
      skipped: `MP status ${payment.status} → no order update`,
    });
  }

  const supabase = createAdminClient();

  // Lookup order completa para los emails + idempotencia.
  const { data: orderRow, error: orderErr } = await supabase
    .from('orders')
    .select(
      'id, order_number, status, customer_name, customer_email, customer_phone, total_cents, subtotal_cents, shipping_cents, discount_cents, mp_payment_id, payment_status, stock_released_at, paid_at, shipping_recipient_name, shipping_street, shipping_number, shipping_apartment, shipping_city, shipping_province, shipping_postal_code, shipping_phone, shipping_method, shipping_delivery_type, shipping_agency_name',
    )
    .eq('order_number', orderNumber)
    .maybeSingle();

  if (orderErr) {
    // Error de base (no «pedido inexistente»): 503 para que MP reintente.
    console.error('[mp-webhook] error leyendo pedido:', orderNumber, orderErr.message);
    return NextResponse.json({ ok: false, error: 'db error' }, { status: 503 });
  }
  if (!orderRow) {
    console.error('[mp-webhook] order not found:', orderNumber);
    // 200 igual — MP no debe reintentar por una order que no existe.
    return NextResponse.json({ ok: true, error: 'order not found' });
  }

  // El pedido ya avanzó a paid o más allá (preparing/reviewed/shipped/
  // delivered) — MP puede reenviar la notificación de un pago ya confirmado
  // días o semanas después (bug real 2026-08-14, pedido OC-2026-00014: un
  // pedido `shipped` el 4/8 recibió el mismo webhook de pago 10 días
  // después; el chequeo viejo comparaba `status === newOrderStatus`, y como
  // "shipped" ≠ "paid" no lo detectaba como ya-procesado — pisó el status a
  // "paid" de nuevo y reenvió los emails de confirmación).
  const alreadyConfirmedPaidOrLater = (
    TRACKER_STEPS as readonly string[]
  ).includes(orderRow.status);

  // Un intento rechazado/cancelado NO cancela el pedido: el cliente puede
  // reintentar con otra tarjeta sobre la misma preferencia. El pedido sigue
  // `pending` (y el stock reservado) hasta que pague o venza el plazo del cron.
  // Antes un rechazo cancelaba y devolvía el stock: si después pagaba, quedaba
  // «pagado» sin stock; y un rechazo tardío pisaba un pedido ya pagado.
  if (payment.status === 'rejected' || payment.status === 'cancelled') {
    // No pisar un estado que protege al pedido de que el cron lo cancele
    // (subpago, pago en proceso o pendiente de efectivo): otro intento fallido
    // no anula el que sigue vivo.
    const ps = orderRow.payment_status ?? '';
    const keepsFlag =
      ps.startsWith('underpaid') || ps === 'in_process' || ps === 'pending';
    if (orderRow.status === 'pending' && !keepsFlag) {
      // CAS también sobre el payment_status leído: si en el medio otro aviso
      // marcó subpago o pago en proceso, este rechazo no lo pisa.
      const rejectedQuery = supabase
        .from('orders')
        .update({ payment_status: payment.status })
        .eq('id', orderRow.id)
        .eq('status', 'pending');
      await (orderRow.payment_status
        ? rejectedQuery.eq('payment_status', orderRow.payment_status)
        : rejectedQuery.is('payment_status', null));
    }
    return NextResponse.json({
      ok: true,
      skipped: `intento ${payment.status}: el pedido no se cancela`,
    });
  }

  // Reembolso o contracargo de un pago que NO es el que sostiene el pedido
  // (p. ej. un segundo cobro duplicado ya devuelto): no deshace la venta.
  if (
    newOrderStatus === 'refunded' &&
    orderRow.mp_payment_id &&
    orderRow.mp_payment_id !== String(payment.id)
  ) {
    return NextResponse.json({
      ok: true,
      skipped: 'reembolso de un pago que no es el del pedido',
    });
  }

  // Un «pendiente / en proceso» que llega tarde no baja un pedido ya
  // confirmado ni revive uno cancelado.
  if (
    newOrderStatus === 'pending' &&
    (orderRow.status !== 'pending' ||
      (orderRow.payment_status ?? '').startsWith('underpaid'))
  ) {
    return NextResponse.json({
      ok: true,
      skipped: 'pago pendiente sobre un pedido que ya no está pendiente',
    });
  }

  // Idempotencia: mismo payment_id + el pedido ya está paid o más adelante
  // → no hay nada que hacer, no tocar status ni reenviar emails.
  if (
    orderRow.mp_payment_id === String(payment.id) &&
    newOrderStatus === 'paid' &&
    alreadyConfirmedPaidOrLater
  ) {
    return NextResponse.json({
      ok: true,
      skipped: 'already processed (order already at or past paid)',
    });
  }

  // Segundo pago aprobado sobre un pedido ya pagado (dos tarjetas, doble
  // clic): no se pisa el pago original; se avisa para devolver el duplicado.
  if (
    newOrderStatus === 'paid' &&
    alreadyConfirmedPaidOrLater &&
    orderRow.mp_payment_id &&
    orderRow.mp_payment_id !== String(payment.id)
  ) {
    await sendAdminAlert({
      subject: `Pago duplicado en el pedido ${orderNumber}`,
      lines: [
        `El pedido ${orderNumber} ya estaba pagado con el pago ${orderRow.mp_payment_id}.`,
        `Mercado Pago aprobó además el pago ${payment.id}. Hay que devolver uno de los dos desde Mercado Pago.`,
      ],
    });
    return NextResponse.json({
      ok: true,
      flagged: 'duplicate_payment',
      order_number: orderNumber,
    });
  }

  const wasUnpaid = !alreadyConfirmedPaidOrLater;
  const isNowPaid = newOrderStatus === 'paid';
  // Nunca regresar el status si el pedido ya progresó más allá de "paid" —
  // aunque llegue un payment_id distinto (pago duplicado, reintento, etc.),
  // el envío/entrega real no se deshace por una notificación de pago.
  const regressesProgress = isNowPaid && alreadyConfirmedPaidOrLater;

  // Anti-subpago: no marcar `paid` si el monto aprobado es menor al total de la
  // orden (bug de precio, preferencia manipulada, etc.). Dejamos rastro del pago
  // pero la orden queda sin pagar para revisión manual en el panel.
  if (isNowPaid && !alreadyConfirmedPaidOrLater && payment.transaction_amount != null) {
    const paidCents = Math.round(payment.transaction_amount * 100);
    const TOLERANCE_CENTS = 100; // 1 peso de margen por redondeos
    if (paidCents < orderRow.total_cents - TOLERANCE_CENTS) {
      console.error(
        `[mp-webhook] SUBPAGO order ${orderNumber}: pagó ${paidCents}c, total ${orderRow.total_cents}c — NO se marca paid`,
      );
      const { data: flaggedRows } = await supabase
        .from('orders')
        .update({
          mp_payment_id: String(payment.id),
          payment_status: `underpaid:${payment.status}`,
        })
        .eq('id', orderRow.id)
        .eq('status', orderRow.status) // sólo si nadie cambió el pedido en el medio
        .select('id');
      if (!flaggedRows || flaggedRows.length === 0) {
        return NextResponse.json(
          { ok: false, error: 'conflicto de estado, reintentar' },
          { status: 503 },
        );
      }
      await sendAdminAlert({
        subject: `Pago menor al total en el pedido ${orderNumber}`,
        lines: [
          `Mercado Pago aprobó ${paidCents / 100} pesos y el pedido ${orderNumber} vale ${orderRow.total_cents / 100}.`,
          'El pedido NO se marcó pagado ni se va a cancelar solo. Revisarlo en el panel y cobrar la diferencia o devolver el pago.',
        ],
      });
      return NextResponse.json({
        ok: true,
        flagged: 'amount_mismatch',
        order_number: orderNumber,
        paid_cents: paidCents,
        total_cents: orderRow.total_cents,
      });
    }
  }

  // Pago aprobado sobre un pedido CANCELADO (típico: el cron lo canceló a las
  // 24 h y el cliente pagó después, p. ej. con un medio en efectivo). El stock
  // ya se había devuelto: se vuelve a reservar. Si no alcanza, el pedido NO se
  // marca pagado (quedaría vendido sin mercadería): se deja rastro y se avisa
  // para devolver el dinero o resolverlo a mano.
  let reservedForLatePay: Array<{ variant_id: string; quantity: number }> = [];
  if (isNowPaid && orderRow.status === 'refunded') {
    // Un pedido REEMBOLSADO no se revive solo: se avisa para resolverlo a mano.
    await sendAdminAlert({
      subject: `Pago aprobado sobre pedido reembolsado ${orderNumber}`,
      lines: [
        `Mercado Pago aprobó el pago ${payment.id} del pedido ${orderNumber}, que figuraba reembolsado.`,
        'No se tocó el pedido. Revisar si hay que devolver este pago o rearmar el pedido.',
      ],
    });
    return NextResponse.json({
      ok: true,
      flagged: 'paid_on_refunded',
      order_number: orderNumber,
    });
  }
  if (isNowPaid && orderRow.status === 'cancelled') {
    // Caso A: cancelado pero el stock todavía NO se devolvió (el cron está a
    // mitad de camino): la reserva sigue viva, no hay nada que reservar. El
    // update de abajo lo pasa a pagado antes de que el cron libere (y
    // `releaseOrderStock` ya no libera un pedido pagado).
    // Caso B: cancelado y con el stock ya devuelto: se vuelve a reservar.
    if (orderRow.stock_released_at) {
      const { data: lateItems, error: lateItemsErr } = await supabase
        .from('order_items')
        .select('variant_id, quantity')
        .eq('order_id', orderRow.id);
      if (lateItemsErr) {
        console.error('[mp-webhook] no se pudieron leer los ítems:', lateItemsErr.message);
        return NextResponse.json(
          { ok: false, error: 'db error, reintentar' },
          { status: 503 },
        );
      }
      const toReserve = (lateItems ?? []).filter(
        (it): it is { variant_id: string; quantity: number } =>
          Boolean(it.variant_id) && it.quantity > 0,
      );
      let noStock = toReserve.length === 0;
      if (toReserve.length > 0) {
        const { error: reserveErr } = await supabase.rpc('reserve_stock', {
          p_items: toReserve.map((it) => ({
            variant_id: it.variant_id,
            quantity: it.quantity,
          })),
        });
        if (reserveErr) {
          // Sin stock (check_violation 23514) → se avisa. Cualquier otro error
          // (red, base) es transitorio: 503 y Mercado Pago reintenta.
          // 23514 = sin stock; P0002 = variante inactiva o inexistente: ambos
          // son permanentes (reintentar no cambia nada) → revisión manual.
          if (reserveErr.code !== '23514' && reserveErr.code !== 'P0002') {
            console.error('[mp-webhook] reserve_stock falló:', reserveErr.message);
            return NextResponse.json(
              { ok: false, error: 'no se pudo reservar stock, reintentar' },
              { status: 503 },
            );
          }
          noStock = true;
        }
      }
      if (noStock) {
        const { data: flaggedRows } = await supabase
          .from('orders')
          .update({
            mp_payment_id: String(payment.id),
            payment_status: `paid_on_cancelled:${payment.status}`,
          })
          .eq('id', orderRow.id)
          .eq('status', 'cancelled') // si ya lo pagó otro aviso, no se pisa
          .select('id');
        if (!flaggedRows || flaggedRows.length === 0) {
          return NextResponse.json(
            { ok: false, error: 'conflicto de estado, reintentar' },
            { status: 503 },
          );
        }
        await sendAdminAlert({
          subject: `Pago recibido sobre pedido cancelado ${orderNumber}`,
          lines: [
            `Mercado Pago aprobó el pago ${payment.id} del pedido ${orderNumber}, que estaba cancelado.`,
            'No alcanzó el stock para volver a reservarlo, así que NO se marcó pagado.',
            'Hay que devolver el dinero desde Mercado Pago o rearmar el pedido a mano.',
          ],
        });
        return NextResponse.json({
          ok: true,
          flagged: 'paid_on_cancelled',
          order_number: orderNumber,
        });
      }
      // Stock vuelto a reservar. «stock liberado» se limpia en el MISMO update
      // que lo marca pagado (abajo), para no dejar una ventana cancelado+sin
      // liberar que el cron de seguridad volvería a liberar.
      reservedForLatePay = toReserve;
    }
  }

  const update: Record<string, unknown> = {
    mp_payment_id: String(payment.id),
    payment_status: payment.status,
  };
  if (!regressesProgress) {
    update.status = newOrderStatus;
  }
  if (isNowPaid && !orderRow.paid_at) {
    update.paid_at = new Date().toISOString();
  }
  if (reservedForLatePay.length > 0) {
    update.stock_released_at = null;
  }

  // Compare-and-set sobre el estado leído: si dos avisos del mismo pago llegan
  // a la vez, sólo uno cambia el estado (y manda los mails); el otro corta.
  let updateQuery = supabase.from('orders').update(update).eq('id', orderRow.id);
  if (!regressesProgress) {
    updateQuery = updateQuery.eq('status', orderRow.status);
  }
  // Caso A (cancelado con la reserva todavía viva): sólo vale si el stock sigue
  // sin devolverse; si el cron lo liberó en el medio, 0 filas → 503 y el
  // reintento entra por la re-reserva.
  if (isNowPaid && orderRow.status === 'cancelled' && !orderRow.stock_released_at) {
    updateQuery = updateQuery.is('stock_released_at', null);
  }
  // Si el pedido sigue pendiente (aviso «pendiente»), tampoco se pisa un
  // payment_status que otro aviso haya marcado después de nuestra lectura.
  if (newOrderStatus === 'pending') {
    updateQuery = orderRow.payment_status
      ? updateQuery.eq('payment_status', orderRow.payment_status)
      : updateQuery.is('payment_status', null);
  }
  const { data: changedRows, error: updateErr } = await updateQuery.select('id');

  const devolverReserva = async () => {
    for (const it of reservedForLatePay) {
      const { error: incErr } = await supabase.rpc('increment_variant_stock', {
        p_variant_id: it.variant_id,
        p_amount: it.quantity,
      });
      if (incErr) {
        console.error('[mp-webhook] no se pudo devolver la reserva:', incErr.message);
        await sendAdminAlert({
          subject: `Revisar stock del pedido ${orderNumber}`,
          lines: [
            `Falló devolver ${it.quantity} unidad(es) de la variante ${it.variant_id} tras un cobro tardío del pedido ${orderNumber}.`,
            'Revisar y corregir el stock a mano.',
          ],
        });
      }
    }
  };

  if (updateErr) {
    console.error('[mp-webhook] update failed:', updateErr.message);
    await devolverReserva();
    return NextResponse.json(
      { ok: false, error: updateErr.message },
      { status: 500 },
    );
  }

  if (!regressesProgress && (changedRows ?? []).length === 0) {
    // Perdimos la carrera: el estado cambió entre la lectura y el update.
    // Si veníamos de una re-reserva de stock, se devuelve (si no, quedaría
    // descontado dos veces).
    await devolverReserva();
    const { data: nowRow } = await supabase
      .from('orders')
      .select('status, mp_payment_id')
      .eq('id', orderRow.id)
      .maybeSingle();
    const confirmedNow =
      !!nowRow && (TRACKER_STEPS as readonly string[]).includes(nowRow.status);
    if (isNowPaid && confirmedNow) {
      // Si el pedido quedó pagado con OTRO pago, éste es un cobro duplicado.
      if (nowRow?.mp_payment_id && nowRow.mp_payment_id !== String(payment.id)) {
        await sendAdminAlert({
          subject: `Pago duplicado en el pedido ${orderNumber}`,
          lines: [
            `El pedido ${orderNumber} quedó pagado con el pago ${nowRow.mp_payment_id}.`,
            `Mercado Pago aprobó además el pago ${payment.id}. Hay que devolver uno de los dos desde Mercado Pago.`,
          ],
        });
      }
      return NextResponse.json({
        ok: true,
        skipped: 'otro aviso del mismo pago ya procesó este pedido',
      });
    }
    // El estado cambió por otra vía (p. ej. el cron lo canceló justo ahora):
    // se responde error para que Mercado Pago reintente y se reevalúe.
    return NextResponse.json(
      { ok: false, error: 'conflicto de estado, reintentar' },
      { status: 503 },
    );
  }

  // Si el pago se reembolsó → devolver el stock (base + ML).
  // Idempotente (claim sobre stock_released_at); cubre la 3ra puerta de
  // cancelación además del panel admin y el cron de abandonados.
  if (newOrderStatus === 'refunded') {
    await releaseOrderStock(orderRow.id);
  }

  // Emails — solo en la transición a `paid` (no en re-procesamientos).
  if (isNowPaid && wasUnpaid) {
    const { data: items } = await supabase
      .from('order_items')
      .select(
        'product_name, brand_name, variant_sku, quantity, unit_price_cents, variant_attributes',
      )
      .eq('order_id', orderRow.id);

    const itemsForEmail = (items ?? []).map((it) => ({
      productName: it.product_name,
      brandName: it.brand_name ?? '',
      sku: it.variant_sku,
      quantity: it.quantity,
      unitPriceCents: it.unit_price_cents,
    }));

    const method: 'delivery' | 'branch' | 'pickup' =
      orderRow.shipping_method === 'pickup'
        ? 'pickup'
        : orderRow.shipping_method === 'branch'
          ? 'branch'
          : 'delivery';
    const isPickup = method === 'pickup';
    const isDelivery = method === 'delivery';
    const businessAddress = (() => {
      const parts = [
        process.env.NEXT_PUBLIC_BUSINESS_ADDRESS_STREET,
        process.env.NEXT_PUBLIC_BUSINESS_ADDRESS_LOCALITY,
        process.env.NEXT_PUBLIC_BUSINESS_ADDRESS_REGION,
      ].filter(Boolean);
      return parts.length > 0 ? parts.join(', ') : null;
    })();

    const customerData: CustomerEmailData = {
      orderNumber: orderRow.order_number,
      customerName: orderRow.customer_name,
      totalCents: orderRow.total_cents,
      subtotalCents: orderRow.subtotal_cents,
      shippingCents: orderRow.shipping_cents,
      discountCents: orderRow.discount_cents,
      items: itemsForEmail,
      shippingMethod: method,
      branchName: orderRow.shipping_agency_name,
      shippingAddress: isDelivery
        ? {
            recipientName: orderRow.shipping_recipient_name ?? orderRow.customer_name,
            street: orderRow.shipping_street ?? '',
            number: orderRow.shipping_number ?? '',
            apartment: orderRow.shipping_apartment,
            city: orderRow.shipping_city ?? '',
            province: orderRow.shipping_province ?? '',
            postalCode: orderRow.shipping_postal_code ?? '',
          }
        : null,
      pickupAddress: isPickup ? businessAddress : null,
      paymentId: String(payment.id),
    };

    const customerSend = await sendOrderConfirmationToCustomer({
      to: orderRow.customer_email,
      data: customerData,
    });
    if (!customerSend.ok) {
      console.error('[mp-webhook] customer email failed:', customerSend.error);
    }

    const adminData: AdminEmailData = {
      ...customerData,
      orderId: orderRow.id,
      customerEmail: orderRow.customer_email,
      customerPhone: orderRow.customer_phone,
      shippingAddress: customerData.shippingAddress
        ? {
            ...customerData.shippingAddress,
            phone: orderRow.shipping_phone,
          }
        : null,
    };

    const adminSend = await sendOrderNotificationToAdmin({ data: adminData });
    if (!adminSend.ok) {
      console.error('[mp-webhook] admin email failed:', adminSend.error);
    }
  }

  return NextResponse.json({
    ok: true,
    verified: sigCheck.verified,
    order_id: orderRow.id,
    order_number: orderRow.order_number,
    status: newOrderStatus,
  });
}

/**
 * GET para health-check del endpoint (útil para validar la URL desde el
 * panel de MP antes de configurar el webhook).
 */
export async function GET() {
  return NextResponse.json({ ok: true, endpoint: 'mp-webhook' });
}
