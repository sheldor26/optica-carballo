-- ============================================
-- Seed 232: Vulk Activist SOL (BIO-40 POL y BIO-42) — wayfarer unisex de acetato, polarizado
-- Fecha: 2026-12-15
-- ============================================
-- Lentes de sol wayfarer unisex, línea Activist de Vulk: acetato de celulosa de algodón
-- (biodegradable, origen natural, materia prima FSC según vulkeyewear.com/tecnologia, sección
-- ACTIVIST). Frente y patillas de acetato (el founder lo confirmó el 2026-12-15: la ficha de ML
-- del BIO-40 dice "Grilamid" en el frente y hay que corregirla a mano). Bisagras metálicas sin
-- flex. Lente de policarbonato, polarizada, UV400.
--
-- 2 variantes en 2 publicaciones TRADICIONALES de ML (catalog_listing:false, verificadas por API
-- 2026-12-15), items simples → mercadolibre_variation_code NULL. Precio y stock de ML (stock = el de ML):
--   BIO-40 POL SKU 107107  MLA2297459093  $78.744  stock 1  GTIN 7791709050337
--     frente negro brillo, patillas negro brillo por fuera y transparentes por dentro,
--     lente gris oscuro polarizada, CATEGORÍA 3 (PRIMARY)
--   BIO-42     SKU 107108  MLA2297413763  $78.744  stock 3  GTIN 7791709050313
--     frente negro mate, patillas transparentes, lente celeste claro polarizada,
--     CATEGORÍA 1. El lens_category va SÓLO por variante (3 y 1), nunca a nivel producto, porque
--     es mixta (precedentes Merge 212, Glory Box 205, Fortaleza 141)
--   (Ignoradas las 2 publicaciones de catálogo MLA2297384303 y MLA2297426625.)
--
-- Medidas (SOLO las del founder, 2026-11-17 y reconfirmadas 2026-12-15): lente 49 · puente 23 ·
-- varilla 140 · alto total 46 (va en lens_height_mm tal cual) · ancho total 143. Las dos variantes
-- comparten medidas. La ficha de ML del BIO-42 dice alto 3,8 cm: no vale, queda para corregir.
-- Peso: no lo pasó (BACKLOG/DATOS_PENDIENTES).
--
-- "Hecho en Italia": respaldo = factura del founder (el sitio de Vulk dice "Hecho en Argentina"). Va en la web igual que en ML, una vez en el cuerpo y una en un callout; NO en title, meta, alt ni H1 (seo-strategist 2026-12-15). Guardar la foto de la factura.
-- "Biodegradable": sólo del acetato, nunca de bisagras ni lentes; sin "ecológico/sustentable".
-- El polarizado reduce reflejos; la protección UV la da el UV400 (son cosas distintas).
-- Cat 3 y cat 1 bien separadas por variante. Lente de policarbonato según la ficha de ML.
--
-- 📸 FOTOS: subidas con `pnpm fotos:subir` (2026-12-15), bucket products/vulk-activist/
-- (2000×1333, HTTP 200): perfil-/frente-<bio40|bio42>.jpg y medidas-bio40.jpg (sort 99).
-- Fotos oficiales de CACIC. Escala sin override hasta comparar con la grilla (regla 15).
-- ============================================

BEGIN;

WITH
  vulk AS (SELECT id FROM public.brands WHERE slug = 'vulk'),
  sol  AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-sol' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM vulk), (SELECT id FROM sol), 'vulk-activist', 'Vulk Activist',
  'Lentes de sol Vulk Activist unisex, estilo wayfarer: armazón de acetato, lentes polarizadas con UV400 y bisagras metálicas. En negro (cat. 3) y celeste (cat. 1).',
  E'Los **lentes de sol Vulk Activist** son un **wayfarer unisex** de **acetato**, hechos en Italia, de la línea Activist de Vulk. El frente y las patillas son de acetato y las bisagras son metálicas (sin flex). Las lentes son de policarbonato, **polarizadas**, con **protección UV400**.\n\nSegún Vulk, el acetato de esta línea es de celulosa de algodón, un material biodegradable de origen natural. Las bisagras y las lentes no lo son.\n\nEl polarizado reduce el encandilamiento de los reflejos en el agua, el asfalto y los parabrisas. La protección UV la da el UV400, no el polarizado. Mirá más [lentes de sol Vulk](/anteojos-de-sol/vulk) y otros [anteojos de sol polarizados](/anteojos-de-sol/polarizados).\n\n**Dos categorías de filtro.** Hay una versión de lente gris oscuro, **categoría 3**: el filtro habitual para sol intenso, que se puede usar para manejar de día. Y otra de lente celeste claro, **categoría 1**: más suave, pensada para días nublados, ciudad y sol tenue. Ninguna es para usar de noche, al atardecer ni en túneles o lugares con poca luz. El polarizado puede dificultar ver algunas pantallas (celular, GPS, tablero digital) según el ángulo.\n\nSe les pueden adaptar lentes graduadas.\n\nMedidas: lente 49 mm de ancho · puente 23 mm · varilla 140 mm · alto total 46 mm · ancho total 143 mm.\n\nIncluye estuche, franela y garantía de 1 año contra defectos de fabricación.\n\nSi buscás otros wayfarer de Vulk, mirá los [Vulk Raven](/anteojos-de-sol/vulk/vulk-raven) y los [Vulk Way Back](/anteojos-de-sol/vulk/vulk-way-back), en G-Flex; y para otro Vulk de acetato y polarizado, los [Vulk Let Di](/anteojos-de-sol/vulk/vulk-let-di), ovalados.',
  '{
    "frame_material": "acetate",
    "temple_material": "acetate",
    "frame_shape": "wayfarer",
    "lens_material": "policarbonato",
    "lens_treatment": ["uv400", "polarized"],
    "gender": "unisex",
    "hinge_system": "estandar",
    "hinge_material": "metal",
    "measurements": {"frame_width_mm": 143, "lens_width_mm": 49, "bridge_mm": 23, "temple_length_mm": 140, "lens_height_mm": 46},
    "includes": ["estuche", "franela"],
    "warranty_months": 12,
    "new_until": "2027-01-14",
    "callouts": [
      {"type": "info", "position": "top", "title": "Acetato, hechos en Italia", "body": "Wayfarer unisex de acetato con bisagras metálicas y lentes polarizadas con UV400."},
      {"type": "tip", "position": "middle", "title": "Categoría 3 o categoría 1", "body": "El BIO-40 es de lente gris oscuro, categoría 3. El BIO-42 es de lente celeste claro, categoría 1, más suave."}
    ],
    "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA2297459093", "MLA2297413763"], "imported_at": "2026-12-15"}
  }'::jsonb,
  true, false,
  'Lentes de Sol Vulk Activist Polarizados | Óptica Carballo',
  'Lentes de sol Vulk Activist wayfarer de acetato, polarizados y UV400. En negro (cat. 3) y celeste (cat. 1). Envío a todo el país, estuche y garantía.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

-- Variantes. sort 1 = BIO-40 (primary). Items simples → variation_code = NULL.
INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-activist'), '107107',
   '{"frame_color":"negro-brillo-patillas-interior-transparente","lens_color":"gris-oscuro","polarized":true,"lens_category":3,"model_code":"BIO-40 POL","gtin":"7791709050337"}'::jsonb,
   7874400, 1, true, 1, 'MLA2297459093', NULL),
  ((SELECT id FROM public.products WHERE slug='vulk-activist'), '107108',
   '{"frame_color":"negro-mate-patillas-transparentes","lens_color":"celeste","polarized":true,"lens_category":1,"model_code":"BIO-42","gtin":"7791709050313"}'::jsonb,
   7874400, 3, true, 2, 'MLA2297413763', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

-- Imágenes (BIO-40 0-1, BIO-42 2-3, medidas 99).
INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-activist'), (SELECT id FROM public.product_variants WHERE sku='107107'),
   'vulk-activist/perfil-bio40.jpg', 'Lentes de sol Vulk Activist BIO-40 POL wayfarer, vista lateral: acetato negro brillo, patilla transparente por dentro y lente gris oscuro polarizada', 2000, 1333, 0, true),
  ((SELECT id FROM public.products WHERE slug='vulk-activist'), (SELECT id FROM public.product_variants WHERE sku='107107'),
   'vulk-activist/frente-bio40.jpg', 'Vulk Activist BIO-40 POL negro brillo de frente, con lentes gris oscuro polarizadas', 2000, 1333, 1, false),
  ((SELECT id FROM public.products WHERE slug='vulk-activist'), (SELECT id FROM public.product_variants WHERE sku='107108'),
   'vulk-activist/perfil-bio42.jpg', 'Lentes de sol Vulk Activist BIO-42 wayfarer, vista lateral: acetato negro mate, patillas transparentes y lente celeste claro polarizada', 2000, 1333, 2, false),
  ((SELECT id FROM public.products WHERE slug='vulk-activist'), (SELECT id FROM public.product_variants WHERE sku='107108'),
   'vulk-activist/frente-bio42.jpg', 'Vulk Activist BIO-42 negro mate de frente, con lentes celeste claro polarizadas', 2000, 1333, 3, false),
  ((SELECT id FROM public.products WHERE slug='vulk-activist'), NULL,
   'vulk-activist/medidas-bio40.jpg', 'Esquema de medidas Vulk Activist: lente 49 mm, puente 23 mm, varilla 140 mm, alto 46 mm, ancho total 143 mm', 2000, 1333, 99, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

COMMIT;
