-- ============================================
-- Seed 235: Vulk While RECETA (armazón óptico) — redondo de metal, talle chico
-- Fecha: 2026-12-16
-- ============================================
-- Datos del founder (2026-12-14): armazón metálico, bisagras metálicas SIN flex (hinge_system "metalica"),
-- talle chico (rostros pequeños), terminales de acetato transparentes y negras, plaquetas, ideal
-- especialmente para monofocales (lens_compatibility sólo "monofocal"), 15,2 g.
-- Medidas SÓLO las del founder: 47-20-140, alto total 41 (→ lens_height_mm), ancho total 127.
-- Convención receta: sólo lens_compatibility. En la web NO se menciona Blue Cut (sí en ML).
--
-- ML (API 2026-12-16), 3 publicaciones tradicionales simples (variation_code NULL), $81.990 → 8199000c,
-- stock 3 c/u: MLA4333912190 (840050 C1) · MLA2397760353 (840052 C3) · MLA2397760355 (840054 C5).
-- Sin GTIN en ML. Franela: default del proyecto, sin confirmar por el founder.
--
-- 📸 `pnpm fotos:subir` (2026-12-16), bucket products/vulk-while-receta/, 2000×1333, HTTP 200. Fotos oficiales de
-- Vulk (las mismas que el founder publicó en ML). ⚠️ C3 se ve grafito y C5 oro rosado: confirmar color.
-- ============================================

BEGIN;

WITH
  vulk    AS (SELECT id FROM public.brands WHERE slug = 'vulk'),
  receta  AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-receta' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM vulk), (SELECT id FROM receta), 'vulk-while-receta', 'Vulk While',
  'Armazón de receta Vulk While, redondo, de metal y talle chico, ideal para rostros pequeños. Liviano: pesa 15,2 g. En bordeaux mate, marrón mate o dorado.',
  E'Los **anteojos recetados Vulk While** son un **armazón de receta redondo, de metal y talle chico**, ideal para rostros pequeños. Es liviano: pesa 15,2 g. Tiene **plaquetas**, **bisagras metálicas** y **terminales de acetato** transparentes y negras.\n\n**Tu graduación.** Es ideal especialmente para **lentes monofocales**. Viene con lentes de demostración, sin graduar. El precio es del armazón: los cristales graduados se cotizan aparte. Mandanos una foto de tu receta por WhatsApp y te pasamos el costo. Si querés entender lo que dice, mirá [cómo leer la receta de tus anteojos](/guias/como-leer-receta-anteojos).\n\nMedidas: lente 47 mm de ancho · puente 20 mm · varilla 140 mm · alto total 41 mm · ancho total 127 mm. Para darte una idea del talle, compará esos 127 mm con el ancho de un armazón tuyo que te resulte cómodo.\n\nDisponible en 3 colores:\n\n• **C1:** bordeaux mate.\n• **C3:** marrón mate.\n• **C5:** dorado.\n\nIncluye estuche, franela y garantía de 1 año contra defectos de fabricación.\n\nEntre los anteojos redondos de metal también están los [Vulk Kirt](/anteojos-de-receta/vulk/vulk-kirt-receta) y los [Rusty Ther](/anteojos-de-receta/rusty/rusty-ther-receta), los dos de mayor ancho total. Si buscás otro redondo angosto, pero en G-Flex, mirá los [Rusty Blica](/anteojos-de-receta/rusty/rusty-blica-receta), de 130 mm. También podés ver los [anteojos de receta de metal](/anteojos-de-receta/metal) y todos los [anteojos de receta Vulk](/anteojos-de-receta/vulk).',
  '{
    "frame_material": "metal",
    "temple_material": "metal",
    "frame_shape": "redondo",
    "gender": "unisex",
    "line": "urbana",
    "hinge_system": "metalica",
    "hinge_material": "metal",
    "size_fit": "chico",
    "lens_compatibility": ["monofocal"],
    "measurements": {"frame_width_mm": 127, "lens_width_mm": 47, "lens_height_mm": 41, "bridge_mm": 20, "temple_length_mm": 140},
    "weight_grams": 15.2,
    "includes": ["estuche", "franela"],
    "warranty_months": 12,
    "new_until": "2027-01-15",
    "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA4333912190", "MLA2397760353", "MLA2397760355"], "imported_at": "2026-12-16"},
    "callouts": [
      {"type": "info", "position": "top", "title": "Redondo de metal, talle chico y 15,2 g", "body": "Armazón de metal con plaquetas, terminales de acetato transparentes y negras y bisagras metálicas. Ancho total 127 mm. En 3 colores."},
      {"type": "tip", "position": "middle", "title": "Ideal para monofocales", "body": "Por su tamaño chico, es especialmente indicado para lentes monofocales."},
      {"type": "recommendation", "position": "bottom", "title": "Cómo cotizar tu receta", "body": "Escribinos por WhatsApp con una foto de tu receta y te pasamos el costo de los cristales según tu graduación."}
    ]
  }'::jsonb,
  true, false,
  'Vulk While | Anteojos Recetados Redondos Talle Chico',
  'Anteojos recetados Vulk While: armazón redondo de metal, talle chico para rostros pequeños, 15,2 g. 3 colores, envíos a todo el país y 1 año de garantía.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-while-receta'), '840050',
   '{"frame_color":"bordeaux-mate","model_code":"C1 OPTICAL"}'::jsonb,
   8199000, 3, true, 1, 'MLA4333912190', NULL),
  ((SELECT id FROM public.products WHERE slug='vulk-while-receta'), '840052',
   '{"frame_color":"marron-mate","model_code":"C3 OPTICAL"}'::jsonb,
   8199000, 3, true, 2, 'MLA2397760353', NULL),
  ((SELECT id FROM public.products WHERE slug='vulk-while-receta'), '840054',
   '{"frame_color":"dorado","model_code":"C5 OPTICAL"}'::jsonb,
   8199000, 3, true, 3, 'MLA2397760355', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-while-receta'), (SELECT id FROM public.product_variants WHERE sku='840050'),
   'vulk-while-receta/perfil-c1.jpg', 'Anteojos recetados Vulk While redondos de metal, vista lateral, bordeaux mate con terminales transparentes y negras', 2000, 1333, 0, true),
  ((SELECT id FROM public.products WHERE slug='vulk-while-receta'), (SELECT id FROM public.product_variants WHERE sku='840050'),
   'vulk-while-receta/frente-c1.jpg', 'Armazón de receta Vulk While talle chico, vista frontal, bordeaux mate con lentes de demostración', 2000, 1333, 1, false),
  ((SELECT id FROM public.products WHERE slug='vulk-while-receta'), (SELECT id FROM public.product_variants WHERE sku='840052'),
   'vulk-while-receta/perfil-c3.jpg', 'Anteojos recetados Vulk While redondos de metal, vista lateral, marrón mate con terminales transparentes y negras', 2000, 1333, 2, false),
  ((SELECT id FROM public.products WHERE slug='vulk-while-receta'), (SELECT id FROM public.product_variants WHERE sku='840052'),
   'vulk-while-receta/frente-c3.jpg', 'Armazón de receta Vulk While talle chico, vista frontal, marrón mate con lentes de demostración', 2000, 1333, 3, false),
  ((SELECT id FROM public.products WHERE slug='vulk-while-receta'), (SELECT id FROM public.product_variants WHERE sku='840054'),
   'vulk-while-receta/perfil-c5.jpg', 'Anteojos recetados Vulk While redondos de metal, vista lateral, dorado con terminales transparentes y negras', 2000, 1333, 4, false),
  ((SELECT id FROM public.products WHERE slug='vulk-while-receta'), (SELECT id FROM public.product_variants WHERE sku='840054'),
   'vulk-while-receta/frente-c5.jpg', 'Armazón de receta Vulk While talle chico, vista frontal, dorado con lentes de demostración', 2000, 1333, 5, false),
  ((SELECT id FROM public.products WHERE slug='vulk-while-receta'), NULL,
   'vulk-while-receta/medidas-c1.jpg', 'Esquema de medidas Vulk While: lente 47mm, puente 20mm, varilla 140mm, alto total 41mm, ancho total 127mm', 2000, 1333, 99, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

-- Frase de vuelta: UNA sola, idempotente.
UPDATE public.products SET
  description = description || E'\n\nSi buscás un redondo de metal en talle más chico, mirá también los [Vulk While](/anteojos-de-receta/vulk/vulk-while-receta), de 127 mm de ancho total.',
  updated_at = now()
WHERE slug = 'vulk-kirt-receta' AND description NOT LIKE '%vulk-while-receta%';

COMMIT;
