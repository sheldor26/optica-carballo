-- ============================================
-- Seed 237: Vulk Saints RECETA — cuadrado de hombre, frente G-Flex, patillas de acero engomadas
-- Fecha: 2026-12-16
-- ============================================
-- Founder: bisagras integradas al frente (hinge_system "integrada"), mono/bi/progresivos,
-- 55-18-145, alto total 48 (→ lens_height_mm), ancho total 144, 16,6 g. (Vulk publica 25 g: no se usa.)
-- ML por API: MLA2053277368 (123130, $104.331, stock 2) · MLA2014157690 (123134, pausada, $89.678,85,
-- stock 0). Items simples, variation_code NULL. Sin GTIN (dudosos). 123131 se suma cuando se publique.
-- 📸 Fotos oficiales de vulkeyewear.com vía `pnpm fotos:subir`, 2000×1333.
-- ============================================

BEGIN;
WITH
  vulk    AS (SELECT id FROM public.brands WHERE slug = 'vulk'),
  receta  AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-receta' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM vulk), (SELECT id FROM receta), 'vulk-saints-receta', 'Vulk Saints',
  'Armazón de receta Vulk Saints para hombre, cuadrado y de talle grande, con frente de G-Flex, patillas de acero inoxidable con inyección de goma y bisagra integrada. Pesa 16,6 g.',
  E'Los **anteojos recetados Vulk Saints** son un **armazón de receta cuadrado para hombre**, de talle grande. El **frente es de G-Flex** y las **patillas son de acero inoxidable con inyección de goma**. La **bisagra está integrada** al frente. Pesa 16,6 g. Si buscás un marco de anteojos para hombre de medidas amplias, este tiene lente de 55 mm y 144 mm de ancho total.\n\n**Tu graduación.** Se pueden adaptar lentes **monofocales, bifocales y progresivos**. Viene con lentes de demostración, sin graduar. El precio es del armazón: los cristales graduados se cotizan aparte. Mandanos una foto de tu receta por WhatsApp y te pasamos el costo. Si querés entender lo que dice, mirá [cómo leer la receta de tus anteojos](/guias/como-leer-receta-anteojos).\n\nMedidas: lente 55 mm de ancho · puente 18 mm · varilla 145 mm · alto total 48 mm · ancho total 144 mm. Para saber si te va, compará esos 144 mm con el ancho de un armazón tuyo que te quede cómodo.\n\nColores:\n\n• **MBLK:** negro mate.\n• **669K/BLK:** frente gris transparente con patillas oscuras.\n\nIncluye estuche, franela y garantía de 1 año contra defectos de fabricación.\n\nLos [Vulk Cratur](/anteojos-de-receta/vulk/vulk-cratur-receta) también tienen frente de G-Flex y patillas de acero, en versión unisex. De otra marca, los [Reef 5296](/anteojos-de-receta/reef/reef-5296-receta) también son cuadrados para hombre. Más opciones en [anteojos de receta para hombre](/anteojos-de-receta/hombre) y en [anteojos de receta Vulk](/anteojos-de-receta/vulk).',
  '{"frame_material":"g-flex","temple_material":"metal","frame_shape":"cuadrado","gender":"male","line":"urbana","hinge_system":"integrada","lens_compatibility":["monofocal","bifocal","progresivo"],"measurements":{"frame_width_mm":144,"lens_width_mm":55,"lens_height_mm":48,"bridge_mm":18,"temple_length_mm":145},"weight_grams":16.6,"includes":["estuche","franela"],"warranty_months":12,"new_until":"2027-01-15","imported_from":{"marketplace":"mercadolibre","item_ids":["MLA2053277368","MLA2014157690"],"imported_at":"2026-12-16"},"callouts":[{"type":"info","position":"top","title":"Cuadrado de hombre, 16,6 g","body":"Frente de G-Flex, patillas de acero inoxidable engomadas y bisagras integradas al frente."},{"type":"tip","position":"middle","title":"Monofocales, bifocales y progresivos","body":"El armazón admite lentes monofocales, bifocales y progresivos."},{"type":"recommendation","position":"bottom","title":"Cómo cotizar tu receta","body":"Escribinos por WhatsApp con una foto de tu receta y te pasamos el costo de los cristales según tu graduación."}]}'::jsonb,
  true, false,
  'Vulk Saints | Anteojos Recetados Hombre, Talle Grande',
  'Anteojos recetados Vulk Saints para hombre: armazón cuadrado de talle grande, frente de G-Flex y patillas de acero. Pesa 16,6 g. Envíos a todo el país.'
)
ON CONFLICT (slug) DO UPDATE SET name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description, attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-saints-receta'), '123130', '{"frame_color":"negro-mate","model_code":"MBLK-BLK OPTICAL"}'::jsonb, 10433100, 2, true, 1, 'MLA2053277368', NULL),
  ((SELECT id FROM public.products WHERE slug='vulk-saints-receta'), '123134', '{"frame_color":"gris-claro-transparente","model_code":"669K/BLK OPTICAL"}'::jsonb, 8967885, 0, true, 3, 'MLA2014157690', NULL)
ON CONFLICT (sku) DO UPDATE SET product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents, stock_qty=EXCLUDED.stock_qty, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id, mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-saints-receta'), (SELECT id FROM public.product_variants WHERE sku='123130'), 'vulk-saints-receta/perfil-mblk-blk.jpg', 'Anteojos recetados Vulk Saints cuadrados para hombre, vista lateral, negro mate y lentes de demostración', 2000, 1333, 0, true),
  ((SELECT id FROM public.products WHERE slug='vulk-saints-receta'), (SELECT id FROM public.product_variants WHERE sku='123130'), 'vulk-saints-receta/frente-mblk-blk.jpg', 'Armazón de receta Vulk Saints talle grande, vista frontal, negro mate y lentes de demostración', 2000, 1333, 1, false),
  ((SELECT id FROM public.products WHERE slug='vulk-saints-receta'), (SELECT id FROM public.product_variants WHERE sku='123134'), 'vulk-saints-receta/perfil-669k-blk.jpg', 'Anteojos recetados Vulk Saints cuadrados para hombre, vista lateral, gris transparente con patillas oscuras y lentes de demostración', 2000, 1333, 4, false),
  ((SELECT id FROM public.products WHERE slug='vulk-saints-receta'), (SELECT id FROM public.product_variants WHERE sku='123134'), 'vulk-saints-receta/frente-669k-blk.jpg', 'Armazón de receta Vulk Saints talle grande, vista frontal, gris transparente con patillas oscuras y lentes de demostración', 2000, 1333, 5, false),
  ((SELECT id FROM public.products WHERE slug='vulk-saints-receta'), NULL, 'vulk-saints-receta/medidas-mblk-blk.jpg', 'Esquema de medidas Vulk Saints: lente 55mm, puente 18mm, varilla 145mm, alto total 48mm, ancho total 144mm', 2000, 1333, 99, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

UPDATE public.products SET
  description = description || E'\n\nSi buscás un cuadrado para hombre con lente más ancho, de 55 mm, mirá también los [Vulk Saints](/anteojos-de-receta/vulk/vulk-saints-receta).',
  updated_at = now()
WHERE slug = 'vulk-cratur-receta' AND description NOT LIKE '%vulk-saints%';
COMMIT;
