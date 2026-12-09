-- ============================================
-- Seed 228: Rusty Darlin SOL (producto NUEVO). Clásico femenino cuadrado, G-Flex, bisagras metálicas con flex, UV400 cat 3.
-- Fecha: 2026-12-09
-- ============================================
-- ML verificado por API, publicaciones TRADICIONALES simples (variation_code NULL):
--   MLA2415984998 (960194, negro mate, gris degradé POLARIZADO, $101.039,40, stock 3).
--   MLA2425644716 (960192, rosa claro, lente degradé violeta a rosa, NO pol, SIN AR, $90.711,60, stock 2).
-- DATOS DEL FOUNDER: 52-13-145, alto total 55, ancho total 144, cat 3, UV400, G-Flex, bisagras metálicas con flex.
--   Sus placas viejas de ML dicen alto 47 / ancho 135: NO se usan.
-- Peso 17,3 g: ficha oficial de rustyoptical.com.
--   MLA4297809512 (960191, negro brillo con patillas marrones, marrón degradé, NO pol, SIN AR, $90.711, stock 2).
-- Fotos oficiales de rustyoptical.com (900x442).
-- ============================================

BEGIN;

WITH
  rusty AS (SELECT id FROM public.brands WHERE slug = 'rusty'),
  sol   AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-sol' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM rusty), (SELECT id FROM sol), 'rusty-darlin', 'Rusty Darlin',
  'Anteojos de sol Rusty Darlin para mujer: un cuadrado clásico y femenino, con armazón de G-Flex y bisagras metálicas con sistema flex. Lente de policarbonato UV400, categoría 3. 17,3 g.',
  E'Los **Rusty Darlin** son **anteojos de sol para mujer**, de frente cuadrado amplio y estilo clásico femenino. El armazón es de **G-Flex**, con **bisagras metálicas con flex** y el logo de Rusty metálico en las patillas. Pesan 17,3 gramos. Las lentes son de policarbonato, con **protección UV400** y **categoría 3**.\n\nLas lentes son degradé, más oscuras arriba y más claras abajo, y según el color vienen con o sin polarizado. El polarizado reduce el encandilamiento de los reflejos en el asfalto, el agua y los parabrisas: si es lo que buscás, mirá los [anteojos de sol polarizados](/anteojos-de-sol/polarizados).\n\n**Categoría 3.** Es el filtro habitual para sol intenso y se puede usar para manejar de día. No es para usar de noche, al atardecer ni en túneles o lugares con poca luz.\n\nSe les pueden adaptar lentes graduadas.\n\nMedidas: lente 52 mm de ancho · puente 13 mm · varilla 145 mm · ancho total 144 mm · alto 55 mm.\n\nIncluye estuche, franela y garantía oficial de 1 año.\n\nSi querés otro cuadrado femenino, mirá los [Rusty Vriviant](/anteojos-de-sol/rusty/rusty-vriviant) y los [Rusty Dearly](/anteojos-de-sol/rusty/rusty-dearly). Si preferís un cat eye, los [Rusty See Life](/anteojos-de-sol/rusty/rusty-see-life).',
  '{
  "frame_material": "g-flex",
  "frame_shape": "cuadrado",
  "lens_material": "policarbonato",
  "lens_treatment": ["uv400", "gradient"],
  "lens_category": 3,
  "gender": "female",
  "recommended_face_shapes": ["redondo", "ovalado"],
  "hinge_system": "flex",
  "hinge_material": "metal",
  "temple_material": "g-flex",
  "measurements": {"frame_width_mm": 144, "lens_width_mm": 52, "bridge_mm": 13, "temple_length_mm": 145, "lens_height_mm": 55},
  "weight_grams": 17.3,
  "includes": ["estuche", "franela"],
  "warranty_months": 12,
  "new_until": "2027-01-09",
  "callouts": [
    {"type": "info", "position": "top", "title": "G-Flex con bisagras metálicas", "body": "Armazón de G-Flex de 17,3 gramos, con bisagras metálicas con flex."},
    {"type": "tip", "position": "middle", "title": "UV400 y categoría 3", "body": "Policarbonato con UV400 y categoría 3. La versión de lente gris degradé es polarizada."}
  ],
  "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA2415984998", "MLA2425644716", "MLA4297809512"], "imported_at": "2026-12-09"}
}'::jsonb,
  true, false,
  'Anteojos de Sol Rusty Darlin Mujer | Óptica Carballo',
  'Anteojos de sol Rusty Darlin para mujer: cuadrado clásico de G-Flex, UV400 categoría 3, 17,3 g. Con opción polarizada. Envío a todo el país y garantía.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='rusty-darlin'), '960194',
   '{"frame_color": "negro-mate", "lens_color": "gris-oscuro-degrade", "polarized": true, "model_code": "MBLK/SG91"}'::jsonb,
   10103940, 3, true, 1, 'MLA2415984998', NULL),
  ((SELECT id FROM public.products WHERE slug='rusty-darlin'), '960192',
   '{"frame_color": "rosa-claro-transparente", "lens_color": "violeta-rosa-degrade", "polarized": false, "model_code": "L.ROSE-PINK/GVP15"}'::jsonb,
   9071160, 2, true, 2, 'MLA2425644716', NULL),
  ((SELECT id FROM public.products WHERE slug='rusty-darlin'), '960191',
   '{"frame_color": "negro-brillo-patillas-marrones", "lens_color": "marron-degrade", "polarized": false, "model_code": "SBLK-L.ORANGE/GB10"}'::jsonb,
   9071100, 2, true, 3, 'MLA4297809512', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='rusty-darlin'), (SELECT id FROM public.product_variants WHERE sku='960194'),
   'rusty-darlin/perfil-negro-mate.jpg', 'Anteojos de sol Rusty Darlin de mujer, vista lateral, negro mate con lente gris degradé polarizada', 2000, 1333, 0, true),
  ((SELECT id FROM public.products WHERE slug='rusty-darlin'), (SELECT id FROM public.product_variants WHERE sku='960194'),
   'rusty-darlin/frente-negro-mate.jpg', 'Rusty Darlin negro mate de frente, con lentes gris degradé polarizadas', 2000, 1333, 1, false),
  ((SELECT id FROM public.products WHERE slug='rusty-darlin'), (SELECT id FROM public.product_variants WHERE sku='960192'),
   'rusty-darlin/perfil-rose-pink.jpg', 'Anteojos de sol Rusty Darlin de mujer, vista lateral, rosa claro con patillas rosadas', 2000, 1333, 2, false),
  ((SELECT id FROM public.products WHERE slug='rusty-darlin'), (SELECT id FROM public.product_variants WHERE sku='960192'),
   'rusty-darlin/frente-rose-pink.jpg', 'Rusty Darlin rosa claro de frente, con lente degradé de violeta a rosa', 2000, 1333, 3, false),
  ((SELECT id FROM public.products WHERE slug='rusty-darlin'), (SELECT id FROM public.product_variants WHERE sku='960191'),
   'rusty-darlin/perfil-sblk-lorange.jpg', 'Anteojos de sol Rusty Darlin de mujer, vista lateral, negro brillo con patillas marrones', 2000, 1333, 4, false),
  ((SELECT id FROM public.products WHERE slug='rusty-darlin'), (SELECT id FROM public.product_variants WHERE sku='960191'),
   'rusty-darlin/frente-sblk-lorange.jpg', 'Rusty Darlin negro brillo de frente, con lentes marrón degradé', 2000, 1333, 5, false),
  ((SELECT id FROM public.products WHERE slug='rusty-darlin'), NULL,
   'rusty-darlin/medidas.jpg', 'Esquema técnico de medidas Rusty Darlin: ancho total 144mm, lente 52mm, alto 55mm, puente 13mm, varilla 145mm', 2000, 1333, 99, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

COMMIT;
