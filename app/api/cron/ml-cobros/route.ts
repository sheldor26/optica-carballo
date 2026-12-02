import { NextResponse } from 'next/server';
import { traerCobros } from '@/lib/integrations/mercadolibre/payouts';
import { secretsMatch } from '@/lib/security/timing-safe-equal';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const maxDuration = 60;

/**
 * CRON: cuánto acreditó Mercado Pago por cada venta de Mercado Libre.
 *
 * Sólo lee de Mercado Pago y escribe en marketplace_order_payouts, de a tandas
 * (ver lib/integrations/mercadolibre/payouts.ts).
 */
export async function GET(request: Request) {
  const auth = request.headers.get('authorization') ?? '';
  const expected = `Bearer ${process.env.CRON_SECRET}`;
  if (!process.env.CRON_SECRET || !secretsMatch(auth, expected)) {
    return NextResponse.json(
      { ok: false, error: 'unauthorized' },
      { status: 401 },
    );
  }

  try {
    return NextResponse.json({ ok: true, ...(await traerCobros()) });
  } catch (err) {
    console.error('[ml-cobros] la corrida falló', err);
    return NextResponse.json({ ok: false, error: 'unknown' }, { status: 502 });
  }
}
