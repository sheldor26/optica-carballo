-- ============================================
-- Seed 241: Vulk PRETEND (sol, unisex, rectangular, G-Flex, patillas anchas), 2 variantes polarizadas
-- Fecha: 2026-12-24
-- ============================================
-- 2 publicaciones creadas por API el 2026-12-24 (items simples, variation_code NULL), stock 3 cada una, $89.572,50:
--   116220  SBLK/G15 POL     MLA2434257981
--   116222  BROWN/UB14 POL   MLA4377103634
-- Precio: sugerido de la lista CACIC vigente (33.175 x 2,7). Medidas del founder (133 y 44; el dibujo de Vulk dice 143 y 45).
-- Peso 31 g de la ficha de Vulk. lens_material por la regla de sol. No se afirma que admita lentes graduadas.
-- ============================================

BEGIN;

WITH
  vulk AS (SELECT id FROM public.brands WHERE slug = 'vulk'),
  sol  AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-sol' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM vulk), (SELECT id FROM sol), 'vulk-pretend', 'Vulk Pretend',
  'Lentes de sol Vulk Pretend unisex, rectangulares y de patillas anchas: armazón de G-Flex y lentes polarizadas UV400 categoría 3. En negro con lentes verdes y en marrón con lentes marrones.',
  E'Los **lentes de sol Vulk Pretend** son unos **anteojos rectangulares unisex**, con frente y patillas anchas de **G-Flex** y **bisagras plásticas reforzadas**. Pesan 31 g.\n\nLas lentes son **polarizadas**, con **protección UV400** y **categoría 3**. El polarizado reduce el encandilamiento de los reflejos en el asfalto, el agua y los parabrisas. La protección contra los rayos UV la da el UV400.\n\n**Elegí tu color.** Negro brillo con lentes verdes, o marrón brillo translúcido con lentes marrones.\n\n**Categoría 3.** Es el filtro para sol intenso y te sirve para manejar de día. No lo uses de noche, al atardecer, en túneles ni en lugares con poca luz.\n\nMedidas: lente 51 mm de ancho · puente 18 mm · patilla 145 mm · alto 44 mm · ancho total 133 mm.\n\nIncluye estuche, franela y garantía de 1 año contra defectos de fabricación.\n\nMirá más [lentes de sol Vulk](/anteojos-de-sol/vulk), otros [anteojos de sol polarizados](/anteojos-de-sol/polarizados) o los rectangulares [Vulk Day Light](/anteojos-de-sol/vulk/vulk-day-light) y [Vulk Platz](/anteojos-de-sol/vulk/vulk-platz).',
  '{
  "frame_material": "g-flex",
  "temple_material": "g-flex",
  "frame_shape": "rectangular",
  "gender": "unisex",
  "line": "urbana",
  "hinge_system": "plastica reforzada",
  "lens_material": "policarbonato",
  "lens_treatment": [
    "uv400",
    "polarized"
  ],
  "lens_category": 3,
  "measurements": {
    "frame_width_mm": 133,
    "lens_width_mm": 51,
    "lens_height_mm": 44,
    "bridge_mm": 18,
    "temple_length_mm": 145
  },
  "weight_grams": 31,
  "includes": [
    "estuche",
    "franela"
  ],
  "warranty_months": 12,
  "new_until": "2027-01-23",
  "callouts": [
    {
      "type": "info",
      "position": "top",
      "title": "Rectangular de patillas anchas",
      "body": "Frente y patillas de G-Flex, con bisagras plásticas reforzadas. Unisex."
    },
    {
      "type": "tip",
      "position": "middle",
      "title": "Las dos versiones son polarizadas",
      "body": "El polarizado reduce los reflejos del agua, el asfalto y las superficies brillantes (de día sí, de noche no) y puede dificultar ver algunas pantallas (celular, GPS, tablero digital)."
    },
    {
      "type": "recommendation",
      "position": "bottom",
      "title": "UV400 y categoría 3",
      "body": "Las lentes bloquean los rayos UVA y UVB (UV400). La categoría 3 es para sol intenso: no los uses de noche ni con poca luz."
    }
  ]
}'::jsonb,
  true, false,
  'Lentes de Sol Vulk Pretend Polarizados, UV400',
  'Lentes de sol Vulk Pretend unisex: rectangulares, de G-Flex, polarizados, UV400 y categoría 3. Negro o marrón. Envío a todo el país y garantía.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-pretend'), '116220',
   '{"frame_color":"negro-brillo","lens_color":"verde-g15","model_code":"SBLK/G15 POL","polarized":true,"lens_category":3}'::jsonb,
   8957250, 3, true, 1, 'MLA2434257981', NULL),
  ((SELECT id FROM public.products WHERE slug='vulk-pretend'), '116222',
   '{"frame_color":"marron-brillo","lens_color":"marron","model_code":"BROWN/UB14 POL","polarized":true,"lens_category":3}'::jsonb,
   8957250, 3, true, 2, 'MLA4377103634', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-pretend'), (SELECT id FROM public.product_variants WHERE sku='116220'),
   'vulk-pretend/perfil-sblk.jpg', 'Lentes de sol Vulk Pretend rectangulares unisex, vista lateral, armazón negro brillo con lente verde polarizada', 2000, 1333, 0, true),
  ((SELECT id FROM public.products WHERE slug='vulk-pretend'), (SELECT id FROM public.product_variants WHERE sku='116220'),
   'vulk-pretend/frente-sblk.jpg', 'Lentes de sol Vulk Pretend rectangulares unisex, vista frontal, armazón negro brillo con lente verde polarizada', 2000, 1333, 1, false),
  ((SELECT id FROM public.products WHERE slug='vulk-pretend'), (SELECT id FROM public.product_variants WHERE sku='116222'),
   'vulk-pretend/perfil-brown.jpg', 'Lentes de sol Vulk Pretend rectangulares unisex, vista lateral, armazón marrón brillo translúcido con lente marrón polarizada', 2000, 1333, 2, false),
  ((SELECT id FROM public.products WHERE slug='vulk-pretend'), (SELECT id FROM public.product_variants WHERE sku='116222'),
   'vulk-pretend/frente-brown.jpg', 'Lentes de sol Vulk Pretend rectangulares unisex, vista frontal, armazón marrón brillo translúcido con lente marrón polarizada', 2000, 1333, 3, false),
  ((SELECT id FROM public.products WHERE slug='vulk-pretend'), NULL,
   'vulk-pretend/medidas-sblk.jpg', 'Esquema técnico de medidas Vulk Pretend: lente 51mm, puente 18mm, patilla 145mm, alto total 44mm, ancho total 133mm', 2000, 1333, 99, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

COMMIT;
