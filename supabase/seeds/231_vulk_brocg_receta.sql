-- ============================================
-- Seed 231: Vulk Brocg RECETA (armazón óptico) — redondo unisex, G-Flex
-- Fecha: 2026-12-14
-- ============================================
-- Armazón de receta REDONDO unisex, 17,5 g. Frente y patillas de G-Flex (página de Vulk:
-- categoría G-Flex, "Frente G-Flex / Patillas G-Flex / Lente Demo"), bisagras metálicas con
-- flex (founder explícito → hinge_system "flex"). Convención receta: SOLO lens_compatibility
-- (sin lens_material/treatment/category/polarized/uv: viene con lente demo estándar).
--
-- Medidas (SOLO las del founder): calibre 48 · puente 20 · varilla 145 · alto total 45 ·
-- ancho total 140 · peso 17,5 g. El alto que pasó el founder es el total del armazón y va
-- tal cual en lens_height_mm.
--
-- 4 MLAs SEPARADOS (items simples → mercadolibre_variation_code = NULL), publicaciones
-- TRADICIONALES de la cuenta (ignoradas las de catálogo). Precio/stock de la API de ML
-- (2026-12-14), SKU pasados por el founder. Todos $104.698 → 10469800c.
--   MBLK         SKU 125800 negro mate                                   MLA2387251781 stock 3 (PRIMARY)
--   SDEMI-SBLK   SKU 125806 frente carey brillo con patillas negro brillo MLA2387203297 stock 2
--   PRUSSIAN BLUE SKU 125808 azul gris oscuro                            MLA2387203299 stock 2
--   LAKE GREEN   SKU 125807 gris claro                                   MLA2387192081 stock 2
--
-- NO mencionar Blue Cut / filtro de luz azul (lente demo estándar). NO "flexible" para el
-- material (G-Flex es nombre comercial). NO hide_prescription_faq (el modelo SÍ admite
-- graduación).
--
-- 📸 FOTOS: subidas con `pnpm fotos:subir` (2026-12-14), bucket products/vulk-brocg-receta/
-- (todas 2000×1333, HTTP 200): perfil-/frente-<variante>.jpg y medidas-mblk.jpg (sort 99).
-- Fotos = las oficiales de Vulk (vulkeyewear.com/eyewear/optical/g-flex/brocg-*).
-- Colores de PRUSSIAN BLUE / LAKE GREEN pendientes de confirmar contra la unidad real.
-- ============================================

BEGIN;

WITH
  vulk    AS (SELECT id FROM public.brands WHERE slug = 'vulk'),
  receta  AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-receta' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM vulk), (SELECT id FROM receta), 'vulk-brocg-receta', 'Vulk Brocg',
  'Armazón de receta Vulk Brocg, redondo y unisex, con frente y patillas de G-Flex y bisagras metálicas con flex. Pesa 17,5 g. En negro mate, carey brillo con patillas negro brillo, azul gris oscuro o gris claro.',
  E'Los **anteojos recetados Vulk Brocg** son un **armazón de receta redondo y unisex**, de estilo clásico y liviano (17,5 g). Frente y patillas de **G-Flex** y **bisagras metálicas con flex**, para usar todos los días.\n\n**Tu graduación.** Se pueden adaptar lentes **monofocales, bifocales y progresivos**. Mandanos una foto de tu receta por WhatsApp y te pasamos el costo de los cristales.\n\nMedidas: lente 48 mm de ancho · puente 20 mm · varilla 145 mm · alto total 45 mm · ancho total 140 mm.\n\nViene con lentes de demostración, sin graduar.\n\nDisponible en 4 colores:\n\n• **MBLK:** negro mate.\n• **SDEMI-SBLK:** frente carey brillo con patillas negro brillo.\n• **PRUSSIAN BLUE:** azul gris oscuro.\n• **LAKE GREEN:** gris claro.\n\nIncluye estuche, franela y garantía de 1 año contra defectos de fabricación.\n\nSi querés otro redondo unisex de Vulk en G-Flex, mirá los [Vulk My Crew](/anteojos-de-receta/vulk/vulk-my-crew-receta); si preferís uno de metal, los [Vulk Kirt](/anteojos-de-receta/vulk/vulk-kirt-receta); y de otra marca en G-Flex, los [Rusty Blica](/anteojos-de-receta/rusty/rusty-blica-receta). Podés ver [todos los anteojos de receta Vulk](/anteojos-de-receta/vulk) y la [guía para leer tu receta](/guias/como-leer-receta-anteojos).',
  '{
    "frame_material": "g-flex",
    "temple_material": "g-flex",
    "frame_shape": "redondo",
    "gender": "unisex",
    "line": "urbana",
    "hinge_system": "flex",
    "hinge_material": "metal",
    "lens_compatibility": ["monofocal", "bifocal", "progresivo"],
    "measurements": {"frame_width_mm": 140, "lens_width_mm": 48, "lens_height_mm": 45, "bridge_mm": 20, "temple_length_mm": 145},
    "weight_grams": 17.5,
    "includes": ["estuche", "franela"],
    "warranty_months": 12,
    "new_until": "2027-01-14",
    "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA2387251781", "MLA2387203297", "MLA2387203299", "MLA2387192081"], "imported_at": "2026-12-14"},
    "callouts": [
      {"type": "info", "position": "top", "title": "Redondo unisex de 17,5 g", "body": "Frente y patillas de G-Flex con bisagras metálicas con flex. Para hombre o mujer, en 4 colores."},
      {"type": "tip", "position": "middle", "title": "Monofocales, bifocales y progresivos", "body": "El armazón admite lentes monofocales, bifocales y progresivos. Si tenés dudas con tu graduación, escribinos antes de comprar."},
      {"type": "recommendation", "position": "bottom", "title": "Cómo cotizar tu receta", "body": "Escribinos por WhatsApp con una foto de tu receta y te pasamos el costo de los cristales según tu graduación."}
    ]
  }'::jsonb,
  true, false,
  'Vulk Brocg Redondo Unisex | Anteojos Recetados',
  'Anteojos recetados Vulk Brocg: armazón redondo unisex de G-Flex, con bisagras metálicas con flex y 4 colores. Envíos a todo el país y garantía de 1 año.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

-- Variantes. sort 1 = MBLK negro mate (primary). Items simples → variation_code = NULL.
INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-brocg-receta'), '125800',
   '{"frame_color":"negro-mate","model_code":"MBLK OPTICAL"}'::jsonb,
   10469800, 3, true, 1, 'MLA2387251781', NULL),
  ((SELECT id FROM public.products WHERE slug='vulk-brocg-receta'), '125806',
   '{"frame_color":"carey-brillo-patillas-negro-brillo","model_code":"SDEMI-SBLK OPTICAL"}'::jsonb,
   10469800, 2, true, 2, 'MLA2387203297', NULL),
  ((SELECT id FROM public.products WHERE slug='vulk-brocg-receta'), '125808',
   '{"frame_color":"azul-gris-oscuro","model_code":"PRUSSIAN BLUE OPTICAL"}'::jsonb,
   10469800, 2, true, 3, 'MLA2387203299', NULL),
  ((SELECT id FROM public.products WHERE slug='vulk-brocg-receta'), '125807',
   '{"frame_color":"gris-claro","model_code":"LAKE GREEN OPTICAL"}'::jsonb,
   10469800, 2, true, 4, 'MLA2387192081', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

-- Imágenes (sort: MBLK 0-1, SDEMI 2-3, PRUSSIAN 4-5, LAKE GREEN 6-7, medidas 99).
INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-brocg-receta'), (SELECT id FROM public.product_variants WHERE sku='125800'),
   'vulk-brocg-receta/perfil-mblk.jpg', 'Anteojos recetados Vulk Brocg redondos unisex, vista lateral, negro mate con lentes de demostración', 2000, 1333, 0, true),
  ((SELECT id FROM public.products WHERE slug='vulk-brocg-receta'), (SELECT id FROM public.product_variants WHERE sku='125800'),
   'vulk-brocg-receta/frente-mblk.jpg', 'Anteojos recetados Vulk Brocg redondos unisex, vista frontal, negro mate con lentes de demostración', 2000, 1333, 1, false),
  ((SELECT id FROM public.products WHERE slug='vulk-brocg-receta'), (SELECT id FROM public.product_variants WHERE sku='125806'),
   'vulk-brocg-receta/perfil-sdemi-sblk.jpg', 'Armazón de receta Vulk Brocg redondo, vista lateral, frente carey brillo con patillas negro brillo y lentes de demostración', 2000, 1333, 2, false),
  ((SELECT id FROM public.products WHERE slug='vulk-brocg-receta'), (SELECT id FROM public.product_variants WHERE sku='125806'),
   'vulk-brocg-receta/frente-sdemi-sblk.jpg', 'Armazón de receta Vulk Brocg redondo, vista frontal, frente carey brillo con patillas negro brillo y lentes de demostración', 2000, 1333, 3, false),
  ((SELECT id FROM public.products WHERE slug='vulk-brocg-receta'), (SELECT id FROM public.product_variants WHERE sku='125808'),
   'vulk-brocg-receta/perfil-prussian-blue.jpg', 'Anteojos de receta Vulk Brocg unisex, vista lateral, azul gris oscuro con lentes de demostración', 2000, 1333, 4, false),
  ((SELECT id FROM public.products WHERE slug='vulk-brocg-receta'), (SELECT id FROM public.product_variants WHERE sku='125808'),
   'vulk-brocg-receta/frente-prussian-blue.jpg', 'Anteojos de receta Vulk Brocg unisex, vista frontal, azul gris oscuro con lentes de demostración', 2000, 1333, 5, false),
  ((SELECT id FROM public.products WHERE slug='vulk-brocg-receta'), (SELECT id FROM public.product_variants WHERE sku='125807'),
   'vulk-brocg-receta/perfil-lake-green.jpg', 'Armazón de receta Vulk Brocg redondo, vista lateral, gris claro con lentes de demostración', 2000, 1333, 6, false),
  ((SELECT id FROM public.products WHERE slug='vulk-brocg-receta'), (SELECT id FROM public.product_variants WHERE sku='125807'),
   'vulk-brocg-receta/frente-lake-green.jpg', 'Armazón de receta Vulk Brocg redondo, vista frontal, gris claro con lentes de demostración', 2000, 1333, 7, false),
  ((SELECT id FROM public.products WHERE slug='vulk-brocg-receta'), NULL,
   'vulk-brocg-receta/medidas-mblk.jpg', 'Esquema de medidas Vulk Brocg: lente 48mm, puente 20mm, varilla 145mm, alto total 45mm, ancho total 140mm', 2000, 1333, 99, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

-- Frase de vuelta: UNA sola, desde My Crew hacia Brocg (patrón Netaglio). Guard para que sea idempotente.
UPDATE public.products SET
  description = description || E'\n\nSi buscás otro redondo en G-Flex, mirá también los [Vulk Brocg](/anteojos-de-receta/vulk/vulk-brocg-receta), con 4 colores.',
  updated_at = now()
WHERE slug = 'vulk-my-crew-receta' AND description NOT LIKE '%vulk-brocg%';

COMMIT;
