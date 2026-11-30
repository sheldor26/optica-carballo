-- ============================================
-- Migration: cuánto acreditó Mercado Pago por cada venta de Mercado Libre
-- ============================================
-- Una fila por venta, con lo acreditado y lo descontado (envío, retenciones,
-- costo de las cuotas, devoluciones). La llena /api/cron/ml-cobros, que sólo LEE
-- Mercado Pago. El sistema de la óptica la lee con la service key para mostrar la
-- ganancia por venta.
--
-- VA APARTE DE marketplace_orders A PROPÓSITO
--
-- Esa tabla la puede leer el usuario del Facturador (política
-- facturador_lee_marketplace_orders). Estos números son sensibles: acá no hay
-- ninguna policy, sólo service_role.
--
-- Una lectura que falla anota `checked_at` y no pisa lo guardado.
-- Idempotente.
-- ============================================

BEGIN;

CREATE TABLE IF NOT EXISTS public.marketplace_order_payouts (
  order_id uuid PRIMARY KEY
    REFERENCES public.marketplace_orders (id) ON DELETE CASCADE,
  -- Lo acreditado (net_received_amount), ya con todo descontado.
  net_cents bigint,
  shipping_cents bigint,
  tax_cents bigint,
  -- El costo de ofrecer cuotas. Mercado Libre lo informa dentro de su comisión.
  financing_cents bigint,
  refunded_cents bigint,
  status text,
  -- La última lectura que salió bien, y el último intento.
  fetched_at timestamptz,
  checked_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS marketplace_order_payouts_revisado_idx
  ON public.marketplace_order_payouts (checked_at);

-- Qué ventas leer ahora: primero las que nunca se miraron (las nuevas antes),
-- después las que fallaron y las recientes que pueden haber cambiado.
CREATE OR REPLACE FUNCTION public.marketplace_cobros_pendientes(
  p_limite integer, p_desde timestamptz, p_releer_antes timestamptz)
RETURNS TABLE (order_id uuid, external_id text, pagos jsonb)
LANGUAGE sql
STABLE
SET search_path = ''
AS $$
  SELECT o.id, o.external_id, o.payload -> 'payments'
    FROM public.marketplace_orders o
    LEFT JOIN public.marketplace_order_payouts p ON p.order_id = o.id
   WHERE o.marketplace = 'mercadolibre'
     AND o.status = 'paid'
     AND (p.order_id IS NULL
          OR (p.checked_at < p_releer_antes
              AND (p.fetched_at IS NULL OR o.sold_at >= p_desde)))
   ORDER BY p.checked_at NULLS FIRST, o.sold_at DESC
   LIMIT p_limite;
$$;

ALTER TABLE public.marketplace_order_payouts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.marketplace_order_payouts FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.marketplace_order_payouts TO service_role;
REVOKE ALL ON FUNCTION
  public.marketplace_cobros_pendientes(integer, timestamptz, timestamptz)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION
  public.marketplace_cobros_pendientes(integer, timestamptz, timestamptz)
  TO service_role;

-- Si algo quedara abierto, la migración falla entera.
DO $$
DECLARE
  v_rol text;
BEGIN
  IF NOT (SELECT relrowsecurity FROM pg_class
           WHERE oid = 'public.marketplace_order_payouts'::regclass) THEN
    RAISE EXCEPTION 'marketplace_order_payouts quedó sin RLS';
  END IF;
  IF EXISTS (SELECT 1 FROM pg_policies
              WHERE schemaname = 'public' AND tablename = 'marketplace_order_payouts') THEN
    RAISE EXCEPTION 'marketplace_order_payouts tiene una policy';
  END IF;
  FOREACH v_rol IN ARRAY ARRAY['anon', 'authenticated'] LOOP
    IF has_table_privilege(v_rol, 'public.marketplace_order_payouts',
                           'SELECT, INSERT, UPDATE, DELETE') THEN
      RAISE EXCEPTION 'marketplace_order_payouts tiene permisos sobre %', v_rol;
    END IF;
    IF has_function_privilege(v_rol,
         'public.marketplace_cobros_pendientes(integer, timestamptz, timestamptz)',
         'EXECUTE') THEN
      RAISE EXCEPTION 'marketplace_cobros_pendientes se puede ejecutar como %', v_rol;
    END IF;
  END LOOP;
END $$;

COMMENT ON TABLE public.marketplace_order_payouts IS
  'Lo acreditado por Mercado Pago en cada venta de Mercado Libre. Sensible: sólo '
  'service_role (RLS sin policies). La llena /api/cron/ml-cobros.';

COMMIT;
