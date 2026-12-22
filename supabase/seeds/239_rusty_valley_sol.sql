-- ============================================
-- Seed 239: Rusty Valley SOL (producto NUEVO). Rectangular hombre, G-Flex, banda deportiva. 2 polarizados + 1 fotocromático.
-- Fecha: 2026-12-22
-- ============================================
-- MLA4370556074 (110204, publicación simple creada por API a pedido del founder: $124.457, stock 3, variation_code NULL).
-- ML verificado por API: MLA1513210149 (pausada, stock 0, $101.831,10), var 184522882154 (MBLK) y 184522882156 (SBLK).
-- DATOS DEL FOUNDER: 53-18-135, alto 50, ancho 144, rectangular, G-Flex, bisagras plásticas de G-Flex, masculino,
--   cat 3 (fotocromático 1-3), UV400, SKU 110200 y 110201. En ML y en la web de Rusty figuran 968100/968101.
-- Peso 22 g y SKU 110204: web de Rusty. Lente de policarbonato: default de sol. Fotos: rustyoptical.com.
-- ============================================

BEGIN;

WITH
  rusty AS (SELECT id FROM public.brands WHERE slug = 'rusty'),
  sol   AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-sol' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM rusty), (SELECT id FROM sol), 'rusty-valley', 'Rusty Valley',
  'Anteojos de sol Rusty Valley para hombre: rectangulares, de G-Flex, 22 g, protección UV400 y banda deportiva elástica incluida.',
  E'Los **Rusty Valley** son **anteojos de sol rectangulares para hombre**, de estilo deportivo urbano. El armazón y las patillas son de **G-Flex**, con bisagras plásticas, y todo el anteojo pesa 22 g. Las patillas tienen un quiebre en zigzag bien característico y el logo Rusty metálico.\n\nVienen con una **banda deportiva elástica** que se engancha en los agujeros de las terminales: la ponés para hacer deporte y la sacás para el día a día.\n\nTodas las versiones tienen lentes de policarbonato con **protección UV400**. El tipo de lente cambia según la versión que elijas.\n\nMedidas: lente 53 mm · puente 18 mm · varilla 135 mm · alto total 50 mm · ancho total 144 mm. Por su ancho, van bien en caras medianas y grandes.\n\nIncluye estuche rígido, franela, banda deportiva y garantía oficial de 1 año. Mirá más [anteojos de sol Rusty](/anteojos-de-sol/rusty), [anteojos de sol para hombre](/anteojos-de-sol/hombre) o el [Rusty Rew](/anteojos-de-sol/rusty/rusty-rew), otro rectangular de la marca.',
  '{
  "frame_material": "g-flex",
  "temple_material": "g-flex",
  "frame_shape": "rectangular",
  "lens_material": "policarbonato",
  "lens_treatment": ["uv400"],
  "gender": "male",
  "hinge_system": "plastica",
  "weight_grams": 22,
  "measurements": {"frame_width_mm": 144, "lens_width_mm": 53, "bridge_mm": 18, "temple_length_mm": 135, "lens_height_mm": 50},
  "includes": ["estuche", "franela", "banda-deportiva"],
  "warranty_months": 12,
  "hide_prescription_faq": true,
  "new_until": "2027-01-21",
  "callouts": [
    {"type": "info", "position": "top", "title": "Banda deportiva incluida", "body": "Las terminales tienen agujeros donde se engancha la banda elástica que viene con el anteojo. Te sirve de sujeción para moverte y hacer deporte."},
    {"type": "tip", "position": "middle", "title": "Polarizado o fotocromático", "body": "Las versiones polarizadas reducen los reflejos del agua y el asfalto, en categoría 3. La fotocromática tiene lente amarilla con filtro de luz azul, pasa de categoría 1 a 3 con la radiación UV y no es polarizada."},
    {"type": "recommendation", "position": "bottom", "title": "Después del deporte o la playa", "body": "Enjuagalos con agua para sacar sal, arena o transpiración y secalos con la franela. Cuando no los uses, al estuche."}
  ],
  "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA1513210149", "MLA4370556074"], "imported_at": "2026-12-22"}
}'::jsonb,
  true, false,
  'Anteojos de Sol Rusty Valley Hombre | Óptica Carballo',
  'Anteojos de sol Rusty Valley para hombre: rectangulares, G-Flex, 22 g, UV400 y banda deportiva incluida. Polarizados o fotocromático. Envío a todo el país.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='rusty-valley'), '110200',
   '{"frame_color": "negro-mate", "lens_color": "gris-oscuro", "polarized": true, "model_code": "MBLK/S08 POL"}'::jsonb,
   10183110, 0, true, 2, 'MLA1513210149', '184522882154'),
  ((SELECT id FROM public.products WHERE slug='rusty-valley'), '110201',
   '{"frame_color": "negro-brillo", "lens_color": "verde-oscuro", "polarized": true, "model_code": "SBLK/G15 POL"}'::jsonb,
   10183110, 0, true, 3, 'MLA1513210149', '184522882156'),
  ((SELECT id FROM public.products WHERE slug='rusty-valley'), '110204',
   '{"frame_color": "negro-mate-y-gris-translucido", "lens_color": "amarillo-fotocromatico", "polarized": false, "model_code": "MBLK-GREY/PHOTOCHROMIC"}'::jsonb,
   12445700, 3, true, 1, 'MLA4370556074', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

-- Primaria = perfil del fotocromático (es el único con stock).
INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
SELECT p.id, v.id, x.path, x.alt, 2000, 1333, x.orden, x.prim
FROM public.products p
CROSS JOIN (VALUES
  ('110204','rusty-valley/perfil-fotocromatico.jpg','Anteojos de sol Rusty Valley fotocromáticos, vista lateral, frente negro mate, patillas gris transparente y lente amarilla',0,true),
  ('110204','rusty-valley/frente-fotocromatico.jpg','Rusty Valley fotocromático de frente, frente negro mate con lentes amarillas',1,false),
  ('110200','rusty-valley/perfil-mblk-s08-pol.jpg','Anteojos de sol Rusty Valley rectangulares para hombre, vista lateral, negro mate con lente gris oscuro polarizada',2,false),
  ('110200','rusty-valley/frente-mblk-s08-pol.jpg','Rusty Valley negro mate de frente, con lentes gris oscuro polarizadas',3,false),
  ('110201','rusty-valley/perfil-sblk-g15-pol.jpg','Anteojos de sol Rusty Valley rectangulares para hombre, vista lateral, negro brillo con lente verde oscuro polarizada',4,false),
  ('110201','rusty-valley/frente-sblk-g15-pol.jpg','Rusty Valley negro brillo de frente, con lentes verde oscuro polarizadas',5,false),
  (NULL,'rusty-valley/estuche.jpg','Estuche rígido, banda deportiva elástica, franela y garantía del Rusty Valley',98,false),
  (NULL,'rusty-valley/medidas.jpg','Esquema técnico de medidas Rusty Valley: ancho total 144mm, lente 53mm, alto 50mm, puente 18mm, varilla 135mm',99,false)
) AS x(sku, path, alt, orden, prim)
LEFT JOIN public.product_variants v ON v.sku = x.sku
WHERE p.slug = 'rusty-valley'
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

COMMIT;
