-- ============================================
-- Seed 233: Vulk Cratur RECETA (armazón óptico) — cuadrado unisex, frente G-Flex, patillas de acero
-- Fecha: 2026-12-15
-- ============================================
-- Datos del founder (2026-11-28): cuadrado, unisex, frente de G-Flex, patillas de acero inoxidable con
-- terminal de goma ajustable, bisagras INTEGRADAS al frente (sin flex → hinge_system "integrada",
-- precedentes Kirt 83 / Clems 57 / Vesubio 155; NO se dice "flex" en ningún lado), monofocales/bifocales/
-- progresivos. 53-19-145, alto total 49, ancho total 144, 17 g. Convención receta: SOLO lens_compatibility.
-- Medidas SÓLO las del founder; el alto que pasó es el total del armazón → lens_height_mm tal cual.
--
-- ML (API 2026-12-15), publicaciones TRADICIONALES (las de catálogo se ignoran), $90.570 → 9057000c:
--   MLA1896503994 item simple (MBLK-GUN, SKU 113120, stock 3)            → variation_code NULL
--   MLA1896405660 item con 3 variaciones: 184573931225 MBLU-GUN (stock 3), 184573931229 L.BLUE-MATT GOLD
--   (stock 2), 184573931227 CRY (stock 1) → variation_code = id de la variación (texto), precedente 218.
-- GTIN: NO se carga (el de MBLK dice "00113120", no es un GTIN). Sin "liviano" ni "flexible"; se informa
-- el peso. Sin hide_prescription_faq (admite graduación). Categoría sólo anteojos-de-receta.
--
-- 📸 FOTOS: `pnpm fotos:subir` (2026-12-15), bucket products/vulk-cratur-receta/, todas 2000×1333,
-- HTTP 200: perfil-/frente-<variante>.jpg y medidas-mblk.jpg (sort 99). Origen: MBLK/MBLUE/LBLUE = oficiales
-- de Vulk; CRY = recreación (Gemini/AGY) a partir de fotos de un revendedor (las de Vulk no corresponden).
-- ============================================

BEGIN;

WITH
  vulk    AS (SELECT id FROM public.brands WHERE slug = 'vulk'),
  receta  AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-receta' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM vulk), (SELECT id FROM receta), 'vulk-cratur-receta', 'Vulk Cratur',
  'Armazón de receta Vulk Cratur, cuadrado y unisex, con frente de G-Flex y patillas de acero inoxidable con terminal de goma ajustable. Pesa 17 g. En negro mate, azul mate, cristal transparente o celeste transparente.',
  E'Los **anteojos recetados Vulk Cratur** son un **armazón de receta cuadrado y unisex**, para hombre o mujer. El **frente es de G-Flex** y las **patillas son de acero inoxidable con terminal de goma ajustable**. Las **bisagras están integradas** al frente. Pesa 17 g.\n\n**Tu graduación.** Se pueden adaptar lentes **monofocales, bifocales y progresivos**. Viene con lentes de demostración, sin graduar. El precio es del armazón: los cristales graduados se cotizan aparte. Mandanos una foto de tu receta por WhatsApp y te pasamos el costo. Si querés entender tu receta, mirá [cómo leer la receta de tus anteojos](/guias/como-leer-receta-anteojos).\n\nMedidas: lente 53 mm de ancho · puente 19 mm · varilla 145 mm · alto total 49 mm · ancho total 144 mm.\n\nDisponible en 4 colores:\n\n• **MBLK-GUN:** negro mate con patillas gris oscuro mate.\n• **MBLU-GUN:** azul mate con patillas gris oscuro mate.\n• **L.BLUE-MATT GOLD:** celeste claro transparente con patillas dorado mate.\n• **CRY:** cristal transparente con patillas dorado claro.\n\nIncluye estuche, franela y garantía de 1 año contra defectos de fabricación.\n\nSi buscás otros cuadrados, mirá los [Vulk Be Again](/anteojos-de-receta/vulk/vulk-be-again-receta), cuadrados unisex de G-Flex, o los [Rusty Zinz](/anteojos-de-receta/rusty/rusty-zinz-receta). Con patillas de acero y bisagra integrada, pero en forma ovalada, están los [Vulk Clems](/anteojos-de-receta/vulk/vulk-clems-receta). Si preferís un rectangular, mirá los [Vulk Banyin](/anteojos-de-receta/vulk/vulk-banyin-receta). Y todos los modelos de la marca están en [anteojos de receta Vulk](/anteojos-de-receta/vulk).',
  '{
    "frame_material": "g-flex",
    "temple_material": "metal",
    "frame_shape": "cuadrado",
    "gender": "unisex",
    "line": "urbana",
    "hinge_system": "integrada",
    "lens_compatibility": ["monofocal", "bifocal", "progresivo"],
    "measurements": {"frame_width_mm": 144, "lens_width_mm": 53, "lens_height_mm": 49, "bridge_mm": 19, "temple_length_mm": 145},
    "weight_grams": 17,
    "includes": ["estuche", "franela"],
    "warranty_months": 12,
    "new_until": "2027-01-14",
    "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA1896503994", "MLA1896405660"], "imported_at": "2026-12-15"},
    "callouts": [
      {"type": "info", "position": "top", "title": "Cuadrado unisex de 17 g", "body": "Frente de G-Flex, patillas de acero inoxidable con terminal de goma ajustable y bisagras integradas. En 4 colores."},
      {"type": "tip", "position": "middle", "title": "Monofocales, bifocales y progresivos", "body": "El armazón admite lentes monofocales, bifocales y progresivos."},
      {"type": "recommendation", "position": "bottom", "title": "Cómo cotizar tu receta", "body": "Escribinos por WhatsApp con una foto de tu receta y te pasamos el costo de los cristales según tu graduación."}
    ]
  }'::jsonb,
  true, false,
  'Vulk Cratur | Anteojos Recetados con Patillas de Acero',
  'Anteojos recetados Vulk Cratur: cuadrados, unisex, con frente de G-Flex y patillas de acero. Pesan 17 g. Envíos a todo el país y garantía de 1 año.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

-- Variantes. sort 1 = MBLK-GUN (primary); luego por stock descendente. Cada color lleva su item/variación.
INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-cratur-receta'), '113120',
   '{"frame_color":"negro-mate-patillas-gris-oscuro-mate","model_code":"MBLK-GUN OPTICAL"}'::jsonb,
   9057000, 3, true, 1, 'MLA1896503994', NULL),
  ((SELECT id FROM public.products WHERE slug='vulk-cratur-receta'), '113122',
   '{"frame_color":"azul-mate-patillas-gris-oscuro-mate","model_code":"MBLU-GUN OPTICAL"}'::jsonb,
   9057000, 3, true, 2, 'MLA1896405660', '184573931225'),
  ((SELECT id FROM public.products WHERE slug='vulk-cratur-receta'), '113123',
   '{"frame_color":"celeste-claro-transparente-patillas-dorado-mate","model_code":"L.BLUE-MATT GOLD OPTICAL"}'::jsonb,
   9057000, 2, true, 3, 'MLA1896405660', '184573931229'),
  ((SELECT id FROM public.products WHERE slug='vulk-cratur-receta'), '113121',
   '{"frame_color":"cristal-patillas-dorado-claro","model_code":"CRY OPTICAL"}'::jsonb,
   9057000, 1, true, 4, 'MLA1896405660', '184573931227')
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

-- Imágenes (MBLK 0-1, MBLUE 2-3, LBLUE 4-5, CRY 6-7, medidas 99).
INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-cratur-receta'), (SELECT id FROM public.product_variants WHERE sku='113120'),
   'vulk-cratur-receta/perfil-mblk.jpg', 'Anteojos recetados Vulk Cratur cuadrados unisex, vista lateral, negro mate con patillas gris oscuro mate y lentes de demostración', 2000, 1333, 0, true),
  ((SELECT id FROM public.products WHERE slug='vulk-cratur-receta'), (SELECT id FROM public.product_variants WHERE sku='113120'),
   'vulk-cratur-receta/frente-mblk.jpg', 'Armazón de receta Vulk Cratur cuadrado, vista frontal, negro mate con patillas gris oscuro mate y lentes de demostración', 2000, 1333, 1, false),
  ((SELECT id FROM public.products WHERE slug='vulk-cratur-receta'), (SELECT id FROM public.product_variants WHERE sku='113122'),
   'vulk-cratur-receta/perfil-mblue.jpg', 'Anteojos recetados Vulk Cratur cuadrados unisex, vista lateral, azul mate con patillas gris oscuro mate y lentes de demostración', 2000, 1333, 2, false),
  ((SELECT id FROM public.products WHERE slug='vulk-cratur-receta'), (SELECT id FROM public.product_variants WHERE sku='113122'),
   'vulk-cratur-receta/frente-mblue.jpg', 'Armazón de receta Vulk Cratur cuadrado, vista frontal, azul mate con patillas gris oscuro mate y lentes de demostración', 2000, 1333, 3, false),
  ((SELECT id FROM public.products WHERE slug='vulk-cratur-receta'), (SELECT id FROM public.product_variants WHERE sku='113123'),
   'vulk-cratur-receta/perfil-lblue.jpg', 'Anteojos recetados Vulk Cratur cuadrados unisex, vista lateral, celeste claro transparente con patillas dorado mate y lentes de demostración', 2000, 1333, 4, false),
  ((SELECT id FROM public.products WHERE slug='vulk-cratur-receta'), (SELECT id FROM public.product_variants WHERE sku='113123'),
   'vulk-cratur-receta/frente-lblue.jpg', 'Armazón de receta Vulk Cratur cuadrado, vista frontal, celeste claro transparente con patillas dorado mate y lentes de demostración', 2000, 1333, 5, false),
  ((SELECT id FROM public.products WHERE slug='vulk-cratur-receta'), (SELECT id FROM public.product_variants WHERE sku='113121'),
   'vulk-cratur-receta/perfil-cry.jpg', 'Anteojos recetados Vulk Cratur cuadrados unisex, vista lateral, cristal transparente con patillas dorado claro y lentes de demostración', 2000, 1333, 6, false),
  ((SELECT id FROM public.products WHERE slug='vulk-cratur-receta'), (SELECT id FROM public.product_variants WHERE sku='113121'),
   'vulk-cratur-receta/frente-cry.jpg', 'Armazón de receta Vulk Cratur cuadrado, vista frontal, cristal transparente con patillas dorado claro y lentes de demostración', 2000, 1333, 7, false),
  ((SELECT id FROM public.products WHERE slug='vulk-cratur-receta'), NULL,
   'vulk-cratur-receta/medidas-mblk.jpg', 'Esquema de medidas Vulk Cratur: lente 53mm, puente 19mm, varilla 145mm, alto total 49mm, ancho total 144mm', 2000, 1333, 99, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

-- Frase de vuelta: UNA sola, desde Tour 81 hacia Cratur (patrón Netaglio/Brocg). Idempotente.
UPDATE public.products SET
  description = description || E'\n\nSi buscás otro cuadrado en G-Flex, mirá también los [Vulk Cratur](/anteojos-de-receta/vulk/vulk-cratur-receta), con 4 colores.',
  updated_at = now()
WHERE slug = 'vulk-tour-81-receta' AND description NOT LIKE '%vulk-cratur%';

COMMIT;
