-- ============================================
-- Seed 236: Rusty Darlin SOL — 4º color: negro brillo con lente gris oscuro degradé POLARIZADA (960190)
-- Fecha: 2026-12-16
-- ============================================
-- ML verificado por API: MLA2397750231 (tradicional simple, variation_code NULL), $101.039 → 10103900c,
-- stock 2. Publicado por Juan como familia propia (no agrupado con MLA2415984998).
-- UV400 cat 3, G-Flex, medidas del producto sin cambios (seed 228).
-- 📸 Fotos oficiales de rustyoptical.com vía `pnpm fotos:subir`, 2000×1333, HTTP 200.
-- ============================================

BEGIN;

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='rusty-darlin'), '960190',
   '{"frame_color":"negro-brillo","lens_color":"gris-oscuro-degrade","model_code":"SBLK/DRT25","polarized":true}'::jsonb,
   10103900, 2, true, 4, 'MLA2397750231', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='rusty-darlin'), (SELECT id FROM public.product_variants WHERE sku='960190'),
   'rusty-darlin/perfil-sblk-drt25.jpg', 'Anteojos de sol Rusty Darlin de mujer, vista lateral, negro brillo con lente gris degradé polarizada', 2000, 1333, 6, false),
  ((SELECT id FROM public.products WHERE slug='rusty-darlin'), (SELECT id FROM public.product_variants WHERE sku='960190'),
   'rusty-darlin/frente-sblk-drt25.jpg', 'Rusty Darlin negro brillo de frente, con lentes gris degradé polarizadas', 2000, 1333, 7, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

UPDATE public.products SET
  attributes = jsonb_set(attributes, '{imported_from,item_ids}', (attributes->'imported_from'->'item_ids') || '["MLA2397750231"]'::jsonb),
  updated_at = now()
WHERE slug='rusty-darlin' AND NOT (attributes->'imported_from'->'item_ids') ? 'MLA2397750231';

-- Ahora hay dos colores con gris degradé polarizado: la frase del callout pasa a plural.
UPDATE public.products SET
  attributes = jsonb_set(attributes, '{callouts,1,body}', to_jsonb('Policarbonato con UV400 y categoría 3. Las versiones con lente gris degradé son polarizadas.'::text)),
  updated_at = now()
WHERE slug='rusty-darlin';

COMMIT;
