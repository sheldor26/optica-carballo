import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { releaseOrderStock } from '@/lib/checkout/orders';
import { secretsMatch } from '@/lib/security/timing-safe-equal';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

/**
 * CRON — cancela pedidos abandonados sin pago y reintegra su stock.
 *
 * Problema que resuelve: el stock se descuenta al CREAR la orden (`reserve_stock`),
 * antes de pagar. Si el cliente nunca paga, la orden queda `pending` para siempre
 * y ese stock queda "reservado" sin venta real → stock fantasma.
 *
 * Algoritmo:
 *   1. Buscar orders `pending` creadas hace más de ABANDON_HOURS.
 *      (status='paid' lo setea el webhook MP al aprobar → `pending` = sin pagar.)
 *   2. Por cada una: status='cancelled' (el trigger registra el evento) +
 *      `releaseOrderStock` (devuelve stock a la base y a ML, idempotente).
 *
 * Schedule: cada hora (ver vercel.json) → precisión de ~1h sobre el corte de 24h.
 * Autorizado vía CRON_SECRET (mismo patrón que los otros crons).
 */
const ABANDON_HOURS = 24;

export async function GET(request: Request) {
  const auth = request.headers.get('authorization') ?? '';
  const expected = `Bearer ${process.env.CRON_SECRET}`;
  if (!process.env.CRON_SECRET || !secretsMatch(auth, expected)) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }

  const supabase = createAdminClient();

  const cutoff = new Date(Date.now() - ABANDON_HOURS * 60 * 60 * 1000).toISOString();

  const { data: abandoned, error } = await supabase
    .from('orders')
    .select('id, order_number, payment_status, created_at')
    .eq('status', 'pending')
    .lt('created_at', cutoff);

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }

  // Pedidos con plata de por medio no vencen a las 24 h:
  //  - `underpaid:*` (subpago): el cliente SÍ pagó, lo resuelve una persona.
  //  - `pending` / `in_process`: pago en efectivo o en revisión, que tarda
  //    días; se les da hasta 5 días antes de soltar el stock.
  const LONG_HOURS = 120;
  const longCutoff = new Date(Date.now() - LONG_HOURS * 60 * 60 * 1000).toISOString();
  const orders = (abandoned ?? []).filter((o) => {
    const ps = o.payment_status ?? '';
    if (ps.startsWith('underpaid')) return false;
    if (ps === 'pending' || ps === 'in_process') return Date.parse(o.created_at) < Date.parse(longCutoff);
    return true;
  });
  let cancelled = 0;
  let stockReleased = 0;
  let failed = 0;
  const errors: Array<{ order_number: string; reason: string }> = [];

  for (const order of orders) {
    try {
      // Guard: no pisar si el estado O el estado de pago cambiaron entre el
      // SELECT y ahora (p. ej. el webhook registró un subpago o un pago en proceso).
      let cancelQuery = supabase
        .from('orders')
        .update({ status: 'cancelled' })
        .eq('id', order.id)
        .eq('status', 'pending');
      cancelQuery = order.payment_status !== null
        ? cancelQuery.eq('payment_status', order.payment_status)
        : cancelQuery.is('payment_status', null);
      const { data: won, error: updErr } = await cancelQuery.select('id');

      if (updErr) {
        failed++;
        errors.push({ order_number: order.order_number, reason: updErr.message });
        continue;
      }
      // Si el webhook lo pasó a «pagado» entre el SELECT y ahora, no se tocó
      // nada: ni se cuenta como cancelado ni se devuelve stock.
      if (!won || won.length === 0) continue;

      cancelled++;

      // Nota en el evento que creó el trigger (para que se vea el motivo).
      const { data: lastEvent } = await supabase
        .from('order_status_events')
        .select('id')
        .eq('order_id', order.id)
        .eq('status', 'cancelled')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      if (lastEvent) {
        await supabase
          .from('order_status_events')
          .update({ note: `Cancelado automáticamente por falta de pago.` })
          .eq('id', lastEvent.id);
      }

      const result = await releaseOrderStock(order.id);
      if (result.released) stockReleased++;
    } catch (err) {
      failed++;
      errors.push({
        order_number: order.order_number,
        reason: err instanceof Error ? err.message : String(err),
      });
    }
  }

  // Red de seguridad: cualquier orden cancelled/refunded a la que no se le haya
  // liberado el stock (ej. un fallo puntual en otra ruta) → liberarla ahora.
  // Idempotente vía stock_released_at; no toca las que ya se liberaron.
  let safetyReleased = 0;
  const { data: leaked } = await supabase
    .from('orders')
    .select('id')
    .in('status', ['cancelled', 'refunded'])
    .is('stock_released_at', null);
  for (const order of leaked ?? []) {
    try {
      const result = await releaseOrderStock(order.id);
      if (result.released) safetyReleased++;
    } catch {
      // best-effort; el próximo run reintenta
    }
  }

  return NextResponse.json({
    ok: true,
    abandon_hours: ABANDON_HOURS,
    found: orders.length,
    cancelled,
    stock_released: stockReleased,
    safety_net_released: safetyReleased,
    failed,
    errors: errors.slice(0, 10),
  });
}
