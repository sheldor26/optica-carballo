/**
 * De los pagos de una venta a lo que se guarda en marketplace_order_payouts.
 * Funciones puras, sin red ni base. Probadas en scripts/ml-cobros-selftest.ts.
 */

/** Los estados de un pago que cobró, aunque después se haya devuelto. */
const COBRADOS = ['approved', 'in_mediation', 'refunded', 'charged_back'];
/** Si una venta tiene varios pagos, manda el primero de esta lista que aparezca. */
const MANDA = ['charged_back', 'refunded', 'in_mediation', 'approved'];

/** Lo que se usa de GET https://api.mercadopago.com/v1/payments/{id}. */
export type PagoDeMP = {
  status?: unknown;
  transaction_amount_refunded?: unknown;
  transaction_details?: { net_received_amount?: unknown } | null;
  charges_details?: Array<{
    type?: unknown;
    name?: unknown;
    amounts?: { original?: unknown; refunded?: unknown } | null;
    accounts?: { from?: unknown } | null;
  }> | null;
};

export type Cobro = {
  net_cents: number;
  shipping_cents: number;
  tax_cents: number;
  financing_cents: number;
  refunded_cents: number;
  status: string;
};

/** Los números de los pagos cobrados, según `payload.payments` de la venta. */
export function idsDePagos(pagos: unknown): string[] {
  if (!Array.isArray(pagos)) return [];
  const ids = pagos.flatMap((p: { id?: unknown; status?: unknown }) => {
    const id = String(p?.id ?? '');
    return /^\d{1,25}$/.test(id) && COBRADOS.includes(String(p?.status))
      ? [id]
      : [];
  });
  return [...new Set(ids)];
}

const centavos = (v: unknown) => Math.round(Number(v ?? 0) * 100) || 0;

/**
 * Suma los pagos de una venta. Null si falta el dato principal en alguno: mejor
 * no guardar nada que guardar una cuenta incompleta.
 */
export function resumirCobro(pagos: PagoDeMP[]): Cobro | null {
  if (pagos.length === 0) return null;
  const total: Cobro = {
    net_cents: 0,
    shipping_cents: 0,
    tax_cents: 0,
    financing_cents: 0,
    refunded_cents: 0,
    status: '',
  };
  const estados: string[] = [];
  for (const p of pagos) {
    const neto = p.transaction_details?.net_received_amount;
    if (typeof neto !== 'number' || !Number.isFinite(neto)) return null;
    total.net_cents += centavos(neto);
    total.refunded_cents += centavos(p.transaction_amount_refunded);
    estados.push(String(p.status ?? ''));
    for (const c of p.charges_details ?? []) {
      // Sólo lo que sale del vendedor: los cupones los pone Mercado Libre.
      if (c.accounts?.from !== 'collector') continue;
      const monto =
        centavos(c.amounts?.original) - centavos(c.amounts?.refunded);
      if (c.type === 'shipping') total.shipping_cents += monto;
      else if (c.type === 'tax') total.tax_cents += monto;
      else if (c.type === 'fee' && c.name === 'financing_add_on_fee') {
        total.financing_cents += monto;
      }
    }
  }
  total.status = MANDA.find((e) => estados.includes(e)) ?? estados[0] ?? '';
  return total;
}
