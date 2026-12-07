-- ============================================
-- Seed 226: Rusty The Javo SOL, segundo color: negro brillo con lente gris oscuro (SBLK/S10)
-- Fecha: 2026-12-07
-- ============================================
-- PUBLICADO EN ML por el founder y verificado por API: MLA4288480824 (tradicional, `catalog_listing:false`),
--   ACTIVA, $95.377, stock 2, item SIMPLE (0 variaciones => `variation_code` NULL), SELLER_SKU 10022.
-- DATOS DEL FOUNDER: SBLK/S10, negro brillo, lente gris oscuro, NO polarizado, antirreflex en la cara interna.
--   Mismas medidas y material que el marrón (seed 185). Sin mención a graduación.
-- SEO (seo-strategist): title SIN cambios ("Marrones" sigue siendo el color primario); meta y copy suman el negro.
-- FOTOS: sin fotos del fabricante, recreadas en la app de Gemini desde las del marrón y aprobadas por el founder.
-- OJO: NO re-aplicar el seed 185 después de éste: su ON CONFLICT pisa copy, meta y attributes.
-- ============================================

BEGIN;

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='rusty-the-javo'), '10022',
   '{"frame_color":"negro-brillo","lens_color":"gris-oscuro","model_code":"SBLK/S10","polarized":false}'::jsonb,
   9537700, 2, true, 2, 'MLA4288480824', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='rusty-the-javo'), (SELECT id FROM public.product_variants WHERE sku='10022'),
   'rusty-the-javo/perfil-sblk.jpg', 'Anteojos de sol Rusty The Javo envolventes, vista lateral, armazón negro brillo con lente gris oscuro', 2000, 1333, 2, false),
  ((SELECT id FROM public.products WHERE slug='rusty-the-javo'), (SELECT id FROM public.product_variants WHERE sku='10022'),
   'rusty-the-javo/frente-sblk.jpg', 'Anteojos de sol Rusty The Javo envolventes, vista frontal, armazón negro brillo con lente gris oscuro', 2000, 1333, 3, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

UPDATE public.products SET
  meta_description = 'Lentes de sol Rusty The Javo envolventes unisex de G-Flex en marrón o negro brillo, con antirreflex, UV400 y categoría 3. Envío a todo el país y garantía.',
  short_description = 'Lentes de sol Rusty The Javo: envolventes unisex de G-Flex con bisagras de plástico reforzadas, en marrón brillo con lente marrón o negro brillo con lente gris oscuro. Policarbonato UV400, categoría 3, con antirreflex en la cara interna (no polarizado).',
  description = replace(replace(replace(replace(description,
    'Los **Rusty The Javo** son **lentes de sol marrones, envolventes y unisex**, con armazón **marrón brillo** de **G-Flex** y **bisagras de plástico reforzadas**.',
    'Los **Rusty The Javo** son **lentes de sol envolventes y unisex**, con armazón de **G-Flex** y **bisagras de plástico reforzadas**. Vienen como **lentes de sol marrones** (armazón marrón brillo con lente marrón) o con armazón **negro brillo** y lente gris oscuro.'),
    'Las lentes son de **policarbonato marrón pleno (sin degradé)**,',
    'Las lentes son de **policarbonato**, marrón o gris oscuro según el color y sin degradé,'),
    'y tiñe levemente los colores hacia lo cálido.',
    'y tiñe levemente los colores hacia lo cálido. El gris oscuro es la opción neutra, para ver los colores lo más fieles posible.'),
    'Disponible en **marrón brillo**.',
    'Disponible en **marrón brillo con lente marrón** y **negro brillo con lente gris oscuro**.'),
  attributes = jsonb_set(
    jsonb_set(
      jsonb_set(attributes, '{callouts,0,title}', '"Envolvente unisex, en marrón o negro brillo"'::jsonb),
      '{callouts,0,body}', '"Armazón de G-Flex con bisagras de plástico reforzadas. Diseño envolvente que cubre más del costado que un armazón plano. Lente de policarbonato sin degradé, marrón o gris oscuro según el color, con curva envolvente (base 8)."'::jsonb),
    '{imported_from,item_ids}', '["MLA2217343809","MLA4288480824"]'::jsonb),
  updated_at = now()
WHERE slug = 'rusty-the-javo' AND description NOT LIKE '%negro brillo%';

COMMIT;
