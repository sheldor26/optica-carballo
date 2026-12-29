-- ============================================
-- Seed 244: Reef 177 Aerial, versión nueva C17 (negro mate, lente marrón claro), polarizada y SIN antirreflejo
-- Fecha: 2026-12-29
-- ============================================
-- Datos del founder (2026-12-29): armazón igual al negro mate con detalles plateados, lente marrón claro, polarizada, sin capa antirreflejo,
-- GTIN 7890394207269, 3 unidades, mismo precio que las polarizadas del modelo.
-- ML (publicada por API, activa, 3 cuotas, Flex): MLA4399843670. SKU REEF177-C17.
-- Fotos: generadas a partir de la foto de la marca del negro mate (la marca no publica este color), con "REEF" grabado sólo en la de frente.
-- La ficha decía que todas las versiones tienen antirreflejo y que eran cuatro: se corrigen esas tres frases.
-- OJO: si se vuelve a correr el seed 158, pisa esta descripción y el stock de las 4 versiones originales; correr este después.
-- ============================================

BEGIN;

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-177-aerial'), 'REEF177-C17',
   '{"frame_color":"negro-mate","lens_color":"marron-claro","polarized":true,"model_code":"C17","gtin":"7890394207269"}'::jsonb,
   15636204, 3, true, 5, 'MLA4399843670', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-177-aerial'), (SELECT id FROM public.product_variants WHERE sku='REEF177-C17'),
   'reef-177-aerial/perfil-c17.jpg', 'Lentes de sol deportivos Reef 177 Aerial C17, armazón negro mate y lente marrón claro polarizada, vista de perfil', 2000, 1333, 4, false),
  ((SELECT id FROM public.products WHERE slug='reef-177-aerial'), (SELECT id FROM public.product_variants WHERE sku='REEF177-C17'),
   'reef-177-aerial/frente-c17.jpg', 'Lentes de sol deportivos Reef 177 Aerial C17 negro mate, vista de frente', 2000, 1333, 5, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

UPDATE public.products SET description =
  replace(replace(replace(description,
    'categoría 3** y antirreflejo en la cara interna.', 'categoría 3**. Tienen antirreflejo en la cara interna todas las versiones menos la C17.'),
    'Tres versiones tienen lente polarizada y la lente espejada azul no es polarizada', 'La lente espejada azul no es polarizada'),
    'las cuatro versiones son categoría 3', 'todas las versiones son categoría 3'),
  updated_at = now()
WHERE slug='reef-177-aerial';

UPDATE public.products SET description =
  replace(description, 'por ejemplo la que viene desde atrás tuyo.', 'por ejemplo la que viene desde atrás tuyo. La versión C17 no lo tiene.'),
  updated_at = now()
WHERE slug='reef-177-aerial' AND description NOT LIKE '%La versión C17 no lo tiene.%';

COMMIT;
