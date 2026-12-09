-- ============================================
-- Seed 229: Vulk Let Di SOL (producto NUEVO). Ovalado chico unisex, acetato, bisagras de acero sin flex, polarizado UV400 cat 3.
-- Fecha: 2026-12-09
-- ============================================
-- ML verificado por API: MLA4297874598 (tradicional, item simple => variation_code NULL), $130.920, stock 3, SKU 129205.
-- DATOS DEL FOUNDER: SBLK/S10 POL, negro brillo, lentes gris oscuro, 53-20-140, alto 32, ancho total 143.
-- Lente de policarbonato: default de sol. Peso: sin dato (no se carga). Antirreflex: sin dato (no se afirma).
-- Graduadas: confirmado por el founder al publicar la placa y la descripción de ML.
-- Fotos: las que bajó el founder (900x442).
-- ============================================

BEGIN;

WITH
  vulk AS (SELECT id FROM public.brands WHERE slug = 'vulk'),
  sol  AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-sol' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM vulk), (SELECT id FROM sol), 'vulk-let-di', 'Vulk Let Di',
  'Anteojos de sol Vulk Let Di unisex, ovalados y modernos: armazón de acetato, bisagras de acero, lentes polarizados UV400 y categoría 3.',
  E'Los **lentes de sol Vulk Let Di** son unos **anteojos ovalados unisex**, chicos y de estilo moderno. El armazón es de **acetato**, con **bisagras de acero** (sin flex). Las lentes son de policarbonato, **polarizadas**, con **protección UV400** y **categoría 3**.\n\nEl polarizado reduce el encandilamiento de los reflejos en el asfalto, el agua y los parabrisas. La protección UV la da el UV400, no el polarizado. Mirá más [lentes de sol Vulk](/anteojos-de-sol/vulk) y otros [anteojos de sol polarizados](/anteojos-de-sol/polarizados).\n\n**Categoría 3.** Es el filtro habitual para sol intenso y se puede usar para manejar de día. No es para usar de noche, al atardecer ni en túneles o lugares con poca luz.\n\nSe les pueden adaptar lentes graduadas.\n\nMedidas: lente 53 mm de ancho · puente 20 mm · varilla 140 mm · ancho total 143 mm · alto 32 mm.\n\nIncluye estuche, franela y garantía oficial de 1 año.',
  '{
  "frame_material": "acetate",
  "temple_material": "acetate",
  "frame_shape": "ovalado",
  "lens_material": "policarbonato",
  "lens_treatment": ["uv400", "polarized"],
  "lens_category": 3,
  "gender": "unisex",
  "recommended_face_shapes": ["cuadrado", "corazon"],
  "hinge_system": "metalica",
  "hinge_material": "metal",
  "measurements": {"frame_width_mm": 143, "lens_width_mm": 53, "bridge_mm": 20, "temple_length_mm": 140, "lens_height_mm": 32},
  "includes": ["estuche", "franela"],
  "warranty_months": 12,
  "new_until": "2027-01-09",
  "callouts": [
    {"type": "info", "position": "top", "title": "Acetato y bisagras de acero", "body": "Armazón de acetato con bisagras de acero, sin flex."},
    {"type": "tip", "position": "middle", "title": "Polarizado y UV400", "body": "Lentes polarizadas de policarbonato, con UV400 y categoría 3."}
  ],
  "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA4297874598"], "imported_at": "2026-12-09"}
}'::jsonb,
  true, false,
  'Lentes de Sol Vulk Let Di Ovalados | Óptica Carballo',
  'Lentes de sol Vulk Let Di unisex: ovalados de acetato, polarizados, UV400 y categoría 3. Envío a todo el país, estuche, franela y garantía oficial.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-let-di'), '129205',
   '{"frame_color": "negro-brillo", "lens_color": "gris-oscuro", "polarized": true, "model_code": "SBLK/S10"}'::jsonb,
   13092000, 3, true, 1, 'MLA4297874598', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
SELECT p.id, v.id, x.path, x.alt, 2000, 1333, x.orden, x.prim
FROM public.products p
CROSS JOIN (VALUES
  ('129205','vulk-let-di/perfil.jpg','Anteojos de sol Vulk Let Di ovalados, vista lateral, negro brillo con lente gris oscuro polarizada',0,true),
  ('129205','vulk-let-di/frente.jpg','Vulk Let Di negro brillo de frente, con lentes gris oscuro',1,false),
  (NULL,'vulk-let-di/medidas.jpg','Esquema técnico de medidas Vulk Let Di: ancho total 143mm, lente 53mm, alto 32mm, puente 20mm, varilla 140mm',99,false)
) AS x(sku, path, alt, orden, prim)
LEFT JOIN public.product_variants v ON v.sku = x.sku
WHERE p.slug = 'vulk-let-di'
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

COMMIT;
