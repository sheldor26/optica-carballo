-- ============================================
-- Seed 230: Rusty Blion SOL (producto NUEVO). Cuadrado grande unisex, G-Flex, bisagras metálicas flex, polarizado UV400 cat 3.
-- Fecha: 2026-12-09
-- ============================================
-- ML verificado por API (publicaciones tradicionales, sin variations => variation_code NULL):
--   MLA1563835756 (128880, SBLK/DRT25, gris degradé, $92.765,40, stock 2)
--   MLA2105606736 (128881, SBLK/DRT20, rojo, $92.765,40, stock 1)
--   MLA4297827832 (128882, MBLK/DRWG15, negro mate, verde oscuro, $92.767, stock 3)
-- DATOS DEL FOUNDER: 51-19-145, alto 53, ancho total 141, unisex, cat 3, UV400, bisagras metálicas flex.
-- Material G-Flex y lente de policarbonato: de las publicaciones de ML. Peso: sin dato (no se carga).
-- Fotos: las que bajó el founder (900x442).
-- ============================================

BEGIN;

WITH
  rusty AS (SELECT id FROM public.brands WHERE slug = 'rusty'),
  sol   AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-sol' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM rusty), (SELECT id FROM sol), 'rusty-blion', 'Rusty Blion',
  'Anteojos de sol Rusty Blion unisex, cuadrados y grandes: G-Flex, bisagras metálicas flex, lentes polarizados UV400 y categoría 3.',
  E'Los **Rusty Blion** son **anteojos de sol cuadrados unisex**, de frente grande y líneas rectas, con tres detalles metálicos en cada extremo. El armazón es de **G-Flex**, con **bisagras metálicas con sistema flex**. Las lentes son de policarbonato, **polarizadas**, con **protección UV400** y **categoría 3**.\n\nEl polarizado reduce el encandilamiento de los reflejos en el asfalto, el agua y los parabrisas. La protección UV la da el UV400, no el polarizado. Mirá más [anteojos de sol Rusty](/anteojos-de-sol/rusty) y otros [anteojos de sol polarizados](/anteojos-de-sol/polarizados).\n\n**Categoría 3.** Es el filtro habitual para sol intenso y se puede usar para manejar de día. No es para usar de noche, al atardecer ni en túneles o lugares con poca luz.\n\nSe les pueden adaptar lentes graduadas.\n\nMedidas: lente 51 mm de ancho · puente 19 mm · varilla 145 mm · ancho total 141 mm · alto 53 mm. Es un modelo grande, para caras medianas y grandes.\n\nIncluye estuche, franela y garantía oficial de 1 año.',
  '{
  "frame_material": "g-flex",
  "temple_material": "g-flex",
  "frame_shape": "cuadrado",
  "lens_material": "policarbonato",
  "lens_treatment": ["uv400", "polarized"],
  "lens_category": 3,
  "gender": "unisex",
  "recommended_face_shapes": ["ovalado", "redondo"],
  "hinge_system": "flex",
  "hinge_material": "metal",
  "measurements": {"frame_width_mm": 141, "lens_width_mm": 51, "bridge_mm": 19, "temple_length_mm": 145, "lens_height_mm": 53},
  "includes": ["estuche", "franela"],
  "warranty_months": 12,
  "new_until": "2027-01-09",
  "callouts": [
    {"type": "info", "position": "top", "title": "G-Flex y bisagras flex", "body": "Armazón de G-Flex con bisagras metálicas con sistema flex."},
    {"type": "tip", "position": "middle", "title": "Polarizado y UV400", "body": "Lentes polarizadas de policarbonato, con UV400 y categoría 3."}
  ],
  "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA1563835756", "MLA2105606736", "MLA4297827832"], "imported_at": "2026-12-09"}
}'::jsonb,
  true, false,
  'Anteojos de Sol Rusty Blion Cuadrados | Óptica Carballo',
  'Anteojos de sol Rusty Blion unisex: cuadrados y grandes, polarizados, UV400 y categoría 3. Envío a todo el país, estuche, franela y garantía oficial.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='rusty-blion'), '128880',
   '{"frame_color": "negro-brillo", "lens_color": "gris-degrade", "polarized": true, "model_code": "SBLK/DRT25"}'::jsonb,
   9276540, 2, true, 1, 'MLA1563835756', NULL),
  ((SELECT id FROM public.products WHERE slug='rusty-blion'), '128881',
   '{"frame_color": "negro-brillo", "lens_color": "rojo", "polarized": true, "model_code": "SBLK/DRT20"}'::jsonb,
   9276540, 1, true, 2, 'MLA2105606736', NULL),
  ((SELECT id FROM public.products WHERE slug='rusty-blion'), '128882',
   '{"frame_color": "negro-mate", "lens_color": "verde-oscuro", "polarized": true, "model_code": "MBLK/DRWG15"}'::jsonb,
   9276700, 3, true, 3, 'MLA4297827832', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
SELECT p.id, v.id, x.path, x.alt, 2000, 1333, x.orden, x.prim
FROM public.products p
CROSS JOIN (VALUES
  ('128880','rusty-blion/perfil-sblk-drt25.jpg','Anteojos de sol Rusty Blion cuadrados, vista lateral, negro brillo con lente gris degradé polarizada',0,true),
  ('128880','rusty-blion/frente-sblk-drt25.jpg','Rusty Blion negro brillo de frente, con lentes gris degradé',1,false),
  ('128881','rusty-blion/perfil-sblk-drt20.jpg','Anteojos de sol Rusty Blion cuadrados, vista lateral, negro brillo con lente roja polarizada',2,false),
  ('128881','rusty-blion/frente-sblk-drt20.jpg','Rusty Blion negro brillo de frente, con lentes rojas',3,false),
  ('128882','rusty-blion/perfil-mblk-drwg15.jpg','Anteojos de sol Rusty Blion cuadrados, vista lateral, negro mate con lente verde polarizada',4,false),
  ('128882','rusty-blion/frente-mblk-drwg15.jpg','Rusty Blion negro mate de frente, con lentes verdes',5,false),
  (NULL,'rusty-blion/medidas.jpg','Esquema técnico de medidas Rusty Blion: ancho total 141mm, lente 51mm, alto 53mm, puente 19mm, varilla 145mm',99,false)
) AS x(sku, path, alt, orden, prim)
LEFT JOIN public.product_variants v ON v.sku = x.sku
WHERE p.slug = 'rusty-blion'
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

COMMIT;
