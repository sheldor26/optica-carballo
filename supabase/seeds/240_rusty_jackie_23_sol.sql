-- ============================================
-- Seed 240: Rusty Jackie 23 SOL (producto NUEVO). Mujer, ovalado grande, G-Flex. 2 polarizados + 1 degradé.
-- Fecha: 2026-12-23
-- ============================================
-- ML verificado por API (3 publicaciones simples activas, variation_code NULL):
--   MLA1732594802 MBLK/S10 POL $94.133,55 stock 4 · MLA1530345384 SBLK/S10 POL $94.133,55 stock 2 ·
--   MLA1961718908 SBH/G.GREEN $82.108,95 stock 9.
-- SKUs 128914 / 128910 / 128913: lista CACIC Rusty sol al 20-10-26 (mismos precios que ML).
-- DATOS DEL FOUNDER: femenino clásico, G-Flex, bisagras plásticas, cat 3, UV400. Antirreflejo interno de la
--   SBH: figura en su publicación de ML. Semi envolvente. Medidas del founder:
--   59-12-130, altura total 55, ancho total 142. SIN peso.
-- Fotos: del founder (carpeta Descargas), encuadradas con `pnpm placas --solo 1,2`.
-- ============================================

BEGIN;

WITH
  rusty AS (SELECT id FROM public.brands WHERE slug = 'rusty'),
  sol   AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-sol' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM rusty), (SELECT id FROM sol), 'rusty-jackie-23', 'Rusty Jackie 23',
  'Anteojos de sol Rusty Jackie 23 para mujer: armazón clásico semi envolvente, grande y ovalado, de G-Flex, con lentes de policarbonato categoría 3 y protección UV400.',
  E'Los **Rusty Jackie 23** son **anteojos de sol para mujer** con ese aire clásico que no pasa de moda: lentes grandes, silueta ovalada **semi envolvente** y la placa Rusty metálica en las patillas.\n\nEl armazón y las patillas son de **G-Flex**, con bisagras plásticas. Las lentes son de policarbonato, **categoría 3**, con **protección UV400**: buenas para el sol fuerte de todos los días.\n\nElegí tu versión:\n\n- **Negro mate con lentes gris oscuro polarizadas**: la más discreta, combina con todo.\n- **Negro brillo con lentes gris oscuro polarizadas**: el negro de siempre, con más presencia.\n- **Marrón brillo con lentes verde degradé**: más cálida, con antirreflejo en la cara interna. Esta versión no es polarizada.\n\nMedidas: lente 59 mm · puente 12 mm · varilla 130 mm · alto total 55 mm · ancho total 142 mm. Es un modelo amplio, que va bien en caras medianas y grandes.\n\nIncluye estuche, franela y garantía oficial de 1 año. Mirá más [anteojos de sol Rusty para mujer](/anteojos-de-sol/rusty/mujer), el [Rusty Eysy](/anteojos-de-sol/rusty/rusty-eysy) o el [Rusty Darlin](/anteojos-de-sol/rusty/rusty-darlin).',
  '{
  "frame_material": "g-flex",
  "temple_material": "g-flex",
  "frame_shape": "ovalado",
  "semi_wraparound": true,
  "lens_material": "policarbonato",
  "lens_treatment": ["uv400"],
  "gender": "female",
  "hinge_system": "plastica",
  "measurements": {"frame_width_mm": 142, "lens_width_mm": 59, "bridge_mm": 12, "temple_length_mm": 130, "lens_height_mm": 55},
  "includes": ["estuche", "franela"],
  "warranty_months": 12,
  "hide_prescription_faq": true,
  "new_until": "2027-01-22",
  "callouts": [
    {"type": "info", "position": "top", "title": "Lentes grandes y ovaladas", "body": "Un formato femenino clásico y semi envolvente, con buena cobertura y una silueta que acompaña tanto un look de playa como uno de ciudad."},
    {"type": "tip", "position": "middle", "title": "Polarizado o degradé", "body": "Las dos versiones negras son polarizadas y reducen los reflejos del agua y el asfalto. La marrón tiene lente verde degradé con antirreflejo en la cara interna y no es polarizada."},
    {"type": "recommendation", "position": "bottom", "title": "Cuidalos", "body": "Limpialos con la franela y, si estuviste en la playa, enjuagalos antes con agua para sacar la sal y la arena. Cuando no los uses, al estuche."}
  ],
  "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA1732594802", "MLA1530345384", "MLA1961718908"], "imported_at": "2026-12-23"}
}'::jsonb,
  true, false,
  'Anteojos de Sol Rusty Jackie 23 Mujer | Óptica Carballo',
  'Anteojos de sol Rusty Jackie 23 para mujer: armazón grande ovalado de G-Flex, UV400 cat 3. Opciones polarizadas. Envío a todo el país, garantía 1 año.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='rusty-jackie-23'), '128914',
   '{"frame_color": "negro-mate", "lens_color": "gris-oscuro", "polarized": true, "model_code": "MBLK/S10 POL"}'::jsonb,
   9413355, 4, true, 1, 'MLA1732594802', NULL),
  ((SELECT id FROM public.products WHERE slug='rusty-jackie-23'), '128910',
   '{"frame_color": "negro-brillo", "lens_color": "gris-oscuro", "polarized": true, "model_code": "SBLK/S10 POL"}'::jsonb,
   9413355, 2, true, 2, 'MLA1530345384', NULL),
  ((SELECT id FROM public.products WHERE slug='rusty-jackie-23'), '128913',
   '{"frame_color": "marron-brillo", "lens_color": "verde-degrade", "polarized": false, "model_code": "SBH/G.GREEN", "lens_treatment": ["antirreflejo-interno"]}'::jsonb,
   8210895, 9, true, 3, 'MLA1961718908', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
SELECT p.id, v.id, x.path, x.alt, 2000, 1333, x.orden, x.prim
FROM public.products p
CROSS JOIN (VALUES
  ('128914','rusty-jackie-23/perfil-mblk-s10-pol.jpg','Anteojos de sol Rusty Jackie 23 para mujer, vista lateral, negro mate con lentes gris oscuro polarizadas',0,true),
  ('128914','rusty-jackie-23/frente-mblk-s10-pol.jpg','Rusty Jackie 23 negro mate de frente, ovalado grande',1,false),
  ('128910','rusty-jackie-23/perfil-sblk-s10-pol.jpg','Anteojos de sol Rusty Jackie 23 negro brillo con lentes gris oscuro polarizadas, vista lateral',2,false),
  ('128910','rusty-jackie-23/frente-sblk-s10-pol.jpg','Rusty Jackie 23 negro brillo de frente',3,false),
  ('128913','rusty-jackie-23/perfil-sbh-g-green.jpg','Anteojos de sol Rusty Jackie 23 marrón brillo con lentes verde degradé, vista lateral',4,false),
  ('128913','rusty-jackie-23/frente-sbh-g-green.jpg','Rusty Jackie 23 marrón de frente, lentes verde degradé',5,false)
) AS x(sku, path, alt, orden, prim)
JOIN public.product_variants v ON v.sku = x.sku
WHERE p.slug = 'rusty-jackie-23' AND v.product_id = p.id
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
SELECT p.id, NULL, 'rusty-jackie-23/medidas.jpg', 'Medidas del Rusty Jackie 23: lente 59 mm, puente 12 mm, varilla 130 mm, alto 55 mm y ancho 142 mm', 2000, 1333, 99, false
FROM public.products p WHERE p.slug = 'rusty-jackie-23'
ON CONFLICT (product_id, storage_path) DO UPDATE SET alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, updated_at=now();

COMMIT;
