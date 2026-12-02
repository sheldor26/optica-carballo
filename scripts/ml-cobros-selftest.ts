/**
 * Autoprueba de la lectura de cobros. Sin red ni base.
 *
 *     tsx --conditions=react-server scripts/ml-cobros-selftest.ts
 */
import assert from 'node:assert/strict';
import {
  idsDePagos,
  resumirCobro,
  type PagoDeMP,
} from '../lib/integrations/mercadolibre/payouts-mapping';
import {
  traerCobros,
  type DependenciasCobros,
} from '../lib/integrations/mercadolibre/payouts';

let pasaron = 0;
async function caso(nombre: string, fn: () => void | Promise<void>) {
  try {
    await fn();
    pasaron++;
  } catch (err) {
    console.log('MAL  ' + nombre);
    throw err;
  }
}

const cargo = (type: string, name: string, original: number, from = 'collector', refunded = 0) => ({
  type,
  name,
  amounts: { original, refunded },
  accounts: { from },
});
// Los montos de una venta real, sin datos de nadie.
const pago = (cambios: Partial<PagoDeMP> = {}): PagoDeMP => ({
  status: 'approved',
  transaction_amount_refunded: 0,
  transaction_details: { net_received_amount: 54295.29 },
  charges_details: [
    cargo('tax', 'tax_withholding-corrientes', 1662.18),
    cargo('shipping', 'shp_dropoff', 6790),
    cargo('fee', 'meli_percentage_fee', 12000),
    cargo('fee', 'financing_add_on_fee', 8361.76),
    cargo('coupon', 'coupon_code', 500, 'ml'),
  ],
  ...cambios,
});

function mundo(pagos: Record<string, PagoDeMP | string>, ventas = [{ order_id: 'a', external_id: '1', pagos: [{ id: 11, status: 'approved' }] as unknown }]) {
  const guardado: Array<[string, unknown]> = [];
  const pedidos: string[] = [];
  let reloj = Date.parse('2026-11-30T12:00:00Z');
  const deps: DependenciasCobros = {
    ahora: () => reloj,
    pendientes: async () => ventas,
    pedir: async (path) => {
      pedidos.push(path);
      reloj += 500;
      const r = pagos[path.split('/').pop()!];
      return typeof r === 'string' || !r
        ? { ok: false, error: (r ?? 'not_found') as 'not_found', retryable: false }
        : { ok: true, data: r };
    },
    guardar: async (id, cobro) => void guardado.push([id, cobro]),
  };
  return { deps, guardado, pedidos, avanzar: (ms: number) => (reloj += ms) };
}

async function main() {
  await caso('sólo los pagos que cobraron, una vez cada uno', () => {
    assert.deepEqual(
      idsDePagos([
        { id: 1, status: 'approved' },
        { id: 1, status: 'approved' },
        { id: 2, status: 'rejected' },
        { id: 3, status: 'refunded' },
        { id: 'x/../y', status: 'approved' },
      ]),
      ['1', '3'],
    );
    assert.deepEqual(idsDePagos(null), []);
  });

  await caso('envío, retención y cuotas; el cupón de ML no cuenta', () => {
    assert.deepEqual(resumirCobro([pago()]), {
      net_cents: 5429529,
      shipping_cents: 679000,
      tax_cents: 166218,
      financing_cents: 836176,
      refunded_cents: 0,
      status: 'approved',
    });
  });

  await caso('dos pagos se suman y manda el peor estado', () => {
    const r = resumirCobro([pago(), pago({ status: 'refunded', transaction_amount_refunded: 100 })])!;
    assert.equal(r.net_cents, 10859058);
    assert.equal(r.refunded_cents, 10000);
    assert.equal(r.status, 'refunded');
  });

  await caso('sin lo acreditado no se arma una cuenta a medias', () => {
    assert.equal(resumirCobro([pago(), pago({ transaction_details: null })]), null);
    assert.equal(resumirCobro([]), null);
  });

  await caso('guarda el cobro de la venta', async () => {
    const m = mundo({ '11': pago() });
    const r = await traerCobros(m.deps);
    assert.deepEqual([r.revisadas, r.guardadas, r.corte], [1, 1, null]);
    assert.equal(m.pedidos[0], 'https://api.mercadopago.com/v1/payments/11');
  });

  await caso('una lectura que falla sólo anota el intento', async () => {
    const m = mundo({ '11': 'network_error' });
    const r = await traerCobros(m.deps);
    assert.deepEqual(m.guardado, [['a', null]]);
    assert.deepEqual([r.revisadas, r.guardadas, r.errores.length], [1, 0, 1]);
  });

  await caso('con límite de ML se corta sin escribir', async () => {
    const m = mundo({ '11': 'rate_limited' });
    const r = await traerCobros(m.deps);
    assert.equal(r.corte, 'rate_limited');
    assert.equal(m.guardado.length, 0);
  });

  await caso('sin tiempo corta y deja el resto para la próxima', async () => {
    const ventas = Array.from({ length: 90 }, (_, i) => ({ order_id: String(i), external_id: String(i), pagos: [{ id: 11, status: 'approved' }] as unknown }));
    const m = mundo({ '11': pago() }, ventas);
    const original = m.deps.pedir;
    m.deps.pedir = async (p) => { m.avanzar(1500); return original(p); };
    const r = await traerCobros(m.deps);
    assert.equal(r.corte, 'tiempo');
    assert.ok(r.guardadas > 10 && r.guardadas < 90);
  });

  console.log(`${pasaron} casos pasaron.`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
