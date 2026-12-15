-- ============================================
-- Seed 234: Vulk Banyin RECETA (armazón óptico) — rectangular unisex, G-Flex, bisagras metálicas con flex
-- Fecha: 2026-12-15
-- ============================================
-- Datos del founder (2026-12-15): G-Flex, rectangular, unisex, bisagras metálicas CON flex (hinge_system
-- "flex" + hinge_material "metal", igual que Netaglio 218 y Brocg 231), monofocales/bifocales/progresivos.
-- 52-19-150, alto total 42, ancho total 143, 17,6 g. Convención receta: SOLO lens_compatibility.
-- Medidas SÓLO las del founder; el alto que pasó es el total → lens_height_mm tal cual.
--
-- 4 publicaciones TRADICIONALES SIMPLES de ML (API 2026-12-15; las de catálogo se ignoran; el link que pasó
-- el founder para S.BLUE, MLA1730679507, es de catálogo/otro vendedor y da 403) → variation_code NULL.
--   113010 Light S.BLUE-SBLK  MLA2014741578 stock 6 (PRIMARY)   113014 MBLK  MLA1896312936 stock 3
--   113013 SBLK               MLA1896364418 stock 3             113011 MBLUE MLA2014678820 stock 2
--   Todas $91.854 → 9185400c.
-- ⚠️ GOLDENROD (113012, MLA2014898440, PAUSADA, stock 0, $84.932) NO está cargado todavía: falta una foto
-- utilizable (Vulk no lo lista y las de ML miden 500 px) y el color real (ML dice naranja translúcido; la
-- placa de Vulk, marrón verdoso translúcido con patillas marrón claro). Se suma en un seed aparte.
-- GTIN: NO se carga (7790394234664 está repetido en 3 publicaciones de ML y hay un 7894561230081).
-- Sin "liviano" ni "flexible" (el "flex" es sólo de la bisagra); se informa el peso. Categoría sólo receta.
--
-- 📸 FOTOS: `pnpm fotos:subir` (2026-12-15), bucket products/vulk-banyin-receta/, todas 2000×1333, HTTP 200:
-- perfil-/frente-<variante>.jpg y medidas-sblue-sblk.jpg (sort 99). MBLK/MBLUE/SBLK = oficiales de Vulk
-- (vulkeyewear.com/eyewear/optical/g-flex/banyin-*); S.BLUE-SBLK = versión aprobada por el founder (AGY).
-- ============================================

BEGIN;

WITH
  vulk    AS (SELECT id FROM public.brands WHERE slug = 'vulk'),
  receta  AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-receta' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM vulk), (SELECT id FROM receta), 'vulk-banyin-receta', 'Vulk Banyin',
  'Armazón de receta Vulk Banyin, rectangular y unisex, de G-Flex, con bisagras metálicas con flex. Pesa 17,6 g. En azul gris oscuro translúcido con patillas negro brillo, negro mate, negro brillo o azul mate.',
  E'Los **anteojos recetados Vulk Banyin** son un **armazón de receta rectangular y unisex**, para hombre o mujer, de **G-Flex** y con **bisagras metálicas con flex**. Pesa 17,6 g, la varilla mide 150 mm y el lente es más ancho que alto.\n\n**Tu graduación.** Se pueden adaptar lentes **monofocales, bifocales y progresivos**. Viene con lentes de demostración, sin graduar. El precio es del armazón: los cristales graduados se cotizan aparte. Mandanos una foto de tu receta por WhatsApp y te pasamos el costo. Si querés entender tu receta, mirá [cómo leer la receta de tus anteojos](/guias/como-leer-receta-anteojos).\n\nMedidas: lente 52 mm de ancho · puente 19 mm · varilla 150 mm · alto total 42 mm · ancho total 143 mm.\n\nDisponible en 4 colores:\n\n• **Light S.BLUE-SBLK:** azul gris oscuro translúcido con patillas negro brillo.\n• **MBLK:** negro mate.\n• **SBLK:** negro brillo.\n• **MBLUE:** azul mate.\n\nIncluye estuche, franela y garantía de 1 año contra defectos de fabricación.\n\nSi buscás otro rectangular unisex con bisagras con flex, mirá los [Vulk Netaglio](/anteojos-de-receta/vulk/vulk-netaglio-receta). Para bordes más anchos, están los [Vulk Dieven](/anteojos-de-receta/vulk/vulk-dieven-receta), y de otra marca, los [Rusty R-CY 02](/anteojos-de-receta/rusty/rusty-r-cy-02-receta). Más opciones en [anteojos de receta rectangulares](/anteojos-de-receta/rectangular) y en [anteojos de receta Vulk](/anteojos-de-receta/vulk).',
  '{
    "frame_material": "g-flex",
    "temple_material": "g-flex",
    "frame_shape": "rectangular",
    "gender": "unisex",
    "line": "urbana",
    "hinge_system": "flex",
    "hinge_material": "metal",
    "lens_compatibility": ["monofocal", "bifocal", "progresivo"],
    "measurements": {"frame_width_mm": 143, "lens_width_mm": 52, "lens_height_mm": 42, "bridge_mm": 19, "temple_length_mm": 150},
    "weight_grams": 17.6,
    "includes": ["estuche", "franela"],
    "warranty_months": 12,
    "new_until": "2027-01-14",
    "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA2014741578", "MLA1896312936", "MLA1896364418", "MLA2014678820"], "imported_at": "2026-12-15"},
    "callouts": [
      {"type": "info", "position": "top", "title": "Rectangular unisex de 17,6 g", "body": "De G-Flex, con bisagras metálicas con flex. Para hombre o mujer, en 4 colores."},
      {"type": "tip", "position": "middle", "title": "Monofocales, bifocales y progresivos", "body": "El armazón admite lentes monofocales, bifocales y progresivos."},
      {"type": "recommendation", "position": "bottom", "title": "Cómo cotizar tu receta", "body": "Escribinos por WhatsApp con una foto de tu receta y te pasamos el costo de los cristales según tu graduación."}
    ]
  }'::jsonb,
  true, false,
  'Vulk Banyin | Anteojos Recetados, Bisagras con Flex',
  'Anteojos recetados Vulk Banyin: armazón rectangular unisex de G-Flex, con varilla de 150 mm y bisagras con flex. Pesa 17,6 g. Envíos a todo el país.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

-- Variantes. sort 1 = Light S.BLUE-SBLK (primary, mayor stock). Items simples → variation_code = NULL.
INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-banyin-receta'), '113010',
   '{"frame_color":"azul-gris-oscuro-translucido-patillas-negro-brillo","model_code":"Light S.BLUE-SBLK OPTICAL"}'::jsonb,
   9185400, 6, true, 1, 'MLA2014741578', NULL),
  ((SELECT id FROM public.products WHERE slug='vulk-banyin-receta'), '113014',
   '{"frame_color":"negro-mate","model_code":"MBLK OPTICAL"}'::jsonb,
   9185400, 3, true, 2, 'MLA1896312936', NULL),
  ((SELECT id FROM public.products WHERE slug='vulk-banyin-receta'), '113013',
   '{"frame_color":"negro-brillo","model_code":"SBLK OPTICAL"}'::jsonb,
   9185400, 3, true, 3, 'MLA1896364418', NULL),
  ((SELECT id FROM public.products WHERE slug='vulk-banyin-receta'), '113011',
   '{"frame_color":"azul-mate","model_code":"MBLUE OPTICAL"}'::jsonb,
   9185400, 2, true, 4, 'MLA2014678820', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

-- Imágenes (S.BLUE 0-1, MBLK 2-3, SBLK 4-5, MBLUE 6-7, medidas 99).
INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-banyin-receta'), (SELECT id FROM public.product_variants WHERE sku='113010'),
   'vulk-banyin-receta/perfil-sblue-sblk.jpg', 'Anteojos recetados Vulk Banyin rectangulares unisex, vista lateral, azul gris oscuro translúcido con patillas negro brillo y lentes de demostración', 2000, 1333, 0, true),
  ((SELECT id FROM public.products WHERE slug='vulk-banyin-receta'), (SELECT id FROM public.product_variants WHERE sku='113010'),
   'vulk-banyin-receta/frente-sblue-sblk.jpg', 'Armazón de receta Vulk Banyin rectangular, vista frontal, azul gris oscuro translúcido con patillas negro brillo y lentes de demostración', 2000, 1333, 1, false),
  ((SELECT id FROM public.products WHERE slug='vulk-banyin-receta'), (SELECT id FROM public.product_variants WHERE sku='113014'),
   'vulk-banyin-receta/perfil-mblk.jpg', 'Anteojos recetados Vulk Banyin rectangulares unisex, vista lateral, negro mate y lentes de demostración', 2000, 1333, 2, false),
  ((SELECT id FROM public.products WHERE slug='vulk-banyin-receta'), (SELECT id FROM public.product_variants WHERE sku='113014'),
   'vulk-banyin-receta/frente-mblk.jpg', 'Armazón de receta Vulk Banyin rectangular, vista frontal, negro mate y lentes de demostración', 2000, 1333, 3, false),
  ((SELECT id FROM public.products WHERE slug='vulk-banyin-receta'), (SELECT id FROM public.product_variants WHERE sku='113013'),
   'vulk-banyin-receta/perfil-sblk.jpg', 'Anteojos recetados Vulk Banyin rectangulares unisex, vista lateral, negro brillo y lentes de demostración', 2000, 1333, 4, false),
  ((SELECT id FROM public.products WHERE slug='vulk-banyin-receta'), (SELECT id FROM public.product_variants WHERE sku='113013'),
   'vulk-banyin-receta/frente-sblk.jpg', 'Armazón de receta Vulk Banyin rectangular, vista frontal, negro brillo y lentes de demostración', 2000, 1333, 5, false),
  ((SELECT id FROM public.products WHERE slug='vulk-banyin-receta'), (SELECT id FROM public.product_variants WHERE sku='113011'),
   'vulk-banyin-receta/perfil-mblue.jpg', 'Anteojos recetados Vulk Banyin rectangulares unisex, vista lateral, azul mate y lentes de demostración', 2000, 1333, 6, false),
  ((SELECT id FROM public.products WHERE slug='vulk-banyin-receta'), (SELECT id FROM public.product_variants WHERE sku='113011'),
   'vulk-banyin-receta/frente-mblue.jpg', 'Armazón de receta Vulk Banyin rectangular, vista frontal, azul mate y lentes de demostración', 2000, 1333, 7, false),
  ((SELECT id FROM public.products WHERE slug='vulk-banyin-receta'), NULL,
   'vulk-banyin-receta/medidas-sblue-sblk.jpg', 'Esquema de medidas Vulk Banyin: lente 52mm, puente 19mm, varilla 150mm, alto total 42mm, ancho total 143mm', 2000, 1333, 99, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

-- Frase de vuelta: UNA sola, desde Netaglio hacia Banyin (patrón Brocg). Idempotente.
UPDATE public.products SET
  description = description || E'\n\nSi querés otro rectangular unisex de Vulk, con varilla de 150 mm, mirá también los [Vulk Banyin](/anteojos-de-receta/vulk/vulk-banyin-receta).',
  updated_at = now()
WHERE slug = 'vulk-netaglio-receta' AND description NOT LIKE '%vulk-banyin%';

COMMIT;
