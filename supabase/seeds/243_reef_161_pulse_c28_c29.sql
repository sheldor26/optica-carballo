-- ============================================
-- Seed 243: Reef 161 Pulse, dos versiones nuevas (C28 plateado mate y C29 gris oscuro mate), lente gris oscuro, polarizadas y con AR interno
-- Fecha: 2026-12-29
-- ============================================
-- Datos del founder (2026-12-29): C28 plateado con puntas negras (GTIN 7791394274063), C29 peltre/gris oscuro mate con puntas azules (GTIN 7890394206873), 2 unidades de cada una, mismo precio que el resto de las polarizadas.
-- ML (publicadas por API, activas, 3 cuotas, Flex, variantes de una misma familia): C28 MLA4399865662 · C29 MLA4399840012.
-- SKU: REEF161-C28 / REEF161-C29, mismo patrón que las demás (el founder no pasó otro número).
-- Fotos: generadas a partir de colores hermanos y de las fotos del founder (la marca no publica estos colores); aprobadas por el founder.
-- Sólo suma variantes e imágenes: la ficha del producto no cambia.
-- ============================================

BEGIN;

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-161-pulse'), 'REEF161-C28',
   '{"frame_color":"plateado-terminales-negras","lens_color":"gris-oscuro","polarized":true,"lens_treatment":["antirreflejo-interno"],"model_code":"C28","gtin":"7791394274063"}'::jsonb,
   15437004, 2, true, 6, 'MLA4399865662', NULL),
  ((SELECT id FROM public.products WHERE slug='reef-161-pulse'), 'REEF161-C29',
   '{"frame_color":"peltre-terminales-azules","lens_color":"gris-oscuro","polarized":true,"lens_treatment":["antirreflejo-interno"],"model_code":"C29","gtin":"7890394206873"}'::jsonb,
   15437004, 2, true, 7, 'MLA4399840012', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-161-pulse'), (SELECT id FROM public.product_variants WHERE sku='REEF161-C28'),
   'reef-161-pulse/perfil-c28.jpg', 'Lentes de sol aviador Reef 161 Pulse C28, armazón plateado mate con terminales negras y lente gris oscuro polarizada, vista de perfil', 2000, 1333, 5, false),
  ((SELECT id FROM public.products WHERE slug='reef-161-pulse'), (SELECT id FROM public.product_variants WHERE sku='REEF161-C28'),
   'reef-161-pulse/frente-c28.jpg', 'Lentes de sol aviador Reef 161 Pulse C28 plateado, vista de frente', 2000, 1333, 6, false),
  ((SELECT id FROM public.products WHERE slug='reef-161-pulse'), (SELECT id FROM public.product_variants WHERE sku='REEF161-C29'),
   'reef-161-pulse/perfil-c29.jpg', 'Lentes de sol aviador Reef 161 Pulse C29, armazón gris oscuro mate con terminales azules y lente gris oscuro polarizada, vista de perfil', 2000, 1333, 7, false),
  ((SELECT id FROM public.products WHERE slug='reef-161-pulse'), (SELECT id FROM public.product_variants WHERE sku='REEF161-C29'),
   'reef-161-pulse/frente-c29.jpg', 'Lentes de sol aviador Reef 161 Pulse C29 gris oscuro, vista de frente', 2000, 1333, 8, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

COMMIT;
