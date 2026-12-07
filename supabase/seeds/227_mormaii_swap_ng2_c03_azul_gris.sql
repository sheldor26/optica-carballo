-- ============================================
-- Seed 227: Mormaii Swap NG2 MAG (receta), cuarto color: Col. 03 azul gris mate
-- Fecha: 2026-12-07
-- ============================================
-- PUBLICADO EN ML por el founder y verificado por API: MLA4288509400 (tradicional, `catalog_listing:false`),
--   ACTIVA, $154.990, stock 3, item SIMPLE (0 variaciones => `variation_code` NULL).
-- DATOS DEL FOUNDER: frente azul gris mate; 2 clips (1 amarillo, 1 gris oscuro). Medidas sin cambios
--   (53-18-139, ancho 128, alto 44).
-- SKU con la convención de la casa de este producto (seed 145).
-- OJO: NO re-aplicar el seed 145 después de éste: puede pisar la descripción.
-- ============================================

BEGIN;

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='mormaii-swap-ng2-mag-receta'), 'SWAP-NG2-MAG-AZUL-GRIS',
   '{"model_code":"Col. 03","frame_color":"azul-gris-mate","clip_dark_color":"gris-oscuro"}'::jsonb,
   15499000, 3, true, 4, 'MLA4288509400', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
SELECT p.id, v.id, x.path, x.alt, 2000, 1333, x.orden, false
FROM public.products p
JOIN public.product_variants v ON v.product_id = p.id AND v.sku = 'SWAP-NG2-MAG-AZUL-GRIS'
CROSS JOIN (VALUES
  ('mormaii-swap-ng2-mag-receta/perfil-azul-gris-mate.jpg', 'Armazón de receta Mormaii Swap NG2 MAG vista lateral, Azul Gris Mate', 10),
  ('mormaii-swap-ng2-mag-receta/frente-azul-gris-mate.jpg', 'Armazón de receta Mormaii Swap NG2 MAG vista frontal, Azul Gris Mate', 11),
  ('mormaii-swap-ng2-mag-receta/detalle-clips-azul-gris-mate.jpg', 'Clips solares intercambiables Mormaii Swap NG2 MAG, gris oscuro y amarillo', 12)
) AS x(path, alt, orden)
WHERE p.slug = 'mormaii-swap-ng2-mag-receta'
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

UPDATE public.products SET
  description = replace(description,
    'Disponible en 3 variantes, cada una con su clip oscuro a tono: Negro Mate/Detalles Gris (clip gris oscuro), Gris Mate/Detalles Rojos (clip gris oscuro degradé) y Negro Mate/Detalles Celestes (clip espejado azul). Las 3 incluyen el clip amarillo.',
    'Disponible en 4 variantes, cada una con su clip oscuro: Negro Mate/Detalles Gris (clip gris oscuro), Gris Mate/Detalles Rojos (clip gris oscuro degradé), Azul Gris Mate (clip gris oscuro) y Negro Mate/Detalles Celestes (clip espejado azul). Las 4 incluyen el clip amarillo.'),
  updated_at = now()
WHERE slug = 'mormaii-swap-ng2-mag-receta';

COMMIT;
