-- ============================================
-- Seed 223: Reef 5296 C005 RECETA común (producto NUEVO, 1 variante). Armazón de receta sin clip, doble puente, hombre.
-- Fecha: 2026-12-02
-- ============================================
-- ML (verificado por API el 2026-12-02): item tradicional SIMPLE `MLA4266657904` (user product MLAU6087482715), activo, $137.907 (13790700), stock 2, variation_code NULL, 6 fotos, descripción igual a la hoja. Ficha de ML: género Hombre, forma Cuadrada.
-- DATOS DEL FOUNDER (2026-12-02): C005 frente negro brillo, patillas gris oscuro, terminales negras; doble puente cuadrado grande; hombre; frente de plástico (ficha de Reef: inyección Grilamid TR90), patillas de metal, terminales de acetato; bisagras metálicas flex; mono/bi/progresivos; 55-15-147, alto 47, ancho 144. Sin peso (pendiente).
-- SKU DE CASA `REEF5296-C05` (el founder no lo pasó y ML no lo tiene).
-- GTIN: NO se carga. ML dice 7795394261169 y no pasa el dígito verificador EAN-13 (da 0, dice 9): probable typo; verificar en la caja.
-- 🎯 SEO (seo-strategist): slug reef-5296-receta; title `Armazón de Receta Reef 5296 Hombre | Óptica Carballo`; toma `reef 5296` + `armazón de receta`; no toca clip on (5280, 5273, Hover), "cuadrado" en title/H1 (Spell) ni "grandes" (Recife). Frase de vuelta en el 5273.
-- ⚠️ catalog-loader: `frame_material` grilamid (el frente es de plástico, si fuera metal caería en /metal); `hinge_system` flex; sin polarized / lens_* / clip_on / weight; `frame_shape` cuadrado (no entra en /rectangular).
-- 📸 FOTOS: oficiales de Reef (3/4 y frente), subidas con `pnpm fotos:subir` (`-c05`).
-- ============================================

BEGIN;

WITH
  reef   AS (SELECT id FROM public.brands WHERE slug = 'reef'),
  receta AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-receta' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM reef), (SELECT id FROM receta), 'reef-5296-receta', 'Reef 5296',
  'Armazón de receta Reef 5296 para hombre: cuadrado, de doble puente, con frente negro brillo, patillas de metal y bisagras metálicas con sistema flex.',
  E'Los **anteojos Reef 5296** son un **armazón de receta cuadrado para hombre**, de talle grande y con **doble puente**. Es un armazón común, **sin clip de sol**: se arma con los cristales de tu receta.\n\n**Frente negro brillo, patillas gris oscuro.** Si buscás unos anteojos recetados para hombre en negro, este modelo tiene el frente negro brillo, las patillas en gris oscuro y las terminales negras.\n\n**Cómo está armado.** El frente es de plástico inyectado (Grilamid TR90, según la ficha de Reef), las patillas son de metal y las terminales, de acetato. Las bisagras son metálicas con sistema flex.\n\n**Tu graduación.** Se pueden adaptar lentes **monofocales, bifocales y progresivos**. Mandanos una foto de tu receta por WhatsApp y te pasamos el costo de los cristales.\n\nMedidas: lente 55 mm de ancho · puente 15 mm · varilla 147 mm · alto total 47 mm · ancho total 144 mm.\n\nColor:\n\n• **C005:** frente negro brillo, patillas gris oscuro y terminales negras.\n\nIncluye estuche, franela y garantía de 1 año contra defectos de fabricación.\n\nSi querés el doble puente con clip de sol magnético incluido, mirá los [armazones clip on Reef 5273](/anteojos-de-receta/reef/reef-5273-receta) o los [anteojos clip on hombre Reef 5280](/anteojos-de-receta/reef/reef-5280-receta). Para otro cuadrado de receta para hombre, están los [Mormaii Recife](/anteojos-de-receta/mormaii/mormaii-recife-receta). Podés ver [todos los anteojos de receta Reef](/anteojos-de-receta/reef) y [más anteojos de receta para hombre](/anteojos-de-receta/hombre). Si buscás sol sin graduación, mirá los [anteojos de sol Reef](/anteojos-de-sol/reef).',
  '{
    "frame_material": "grilamid",
    "temple_material": "metal",
    "frame_shape": "cuadrado",
    "gender": "male",
    "line": "receta",
    "hinge_system": "flex",
    "hinge_material": "metal",
    "lens_compatibility": ["monofocal", "bifocal", "progresivo"],
    "measurements": {"frame_width_mm": 144, "lens_width_mm": 55, "lens_height_mm": 47, "bridge_mm": 15, "temple_length_mm": 147},
    "includes": ["estuche", "franela"],
    "warranty_months": 12,
    "new_until": "2027-01-01",
    "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA4266657904"], "imported_at": "2026-12-02"},
    "callouts": [
      {"type": "info", "position": "top", "title": "Cuadrado de doble puente para hombre", "body": "Frente negro brillo de plástico inyectado, patillas de metal y bisagras metálicas con sistema flex. Armazón común, sin clip de sol."},
      {"type": "tip", "position": "middle", "title": "Monofocales, bifocales y progresivos", "body": "El armazón admite lentes monofocales, bifocales y progresivos. Si tenés dudas con tu graduación, escribinos antes de comprar."},
      {"type": "recommendation", "position": "bottom", "title": "Cómo cotizar tu receta", "body": "Escribinos por WhatsApp con una foto de tu receta y te pasamos el costo de los cristales según tu graduación."}
    ]
  }'::jsonb,
  true, false,
  'Armazón de Receta Reef 5296 Hombre | Óptica Carballo',
  'Reef 5296: armazón de receta cuadrado para hombre, de frente negro brillo y doble puente. Para monofocales, bifocales y progresivos. Envío a todo el país.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-5296-receta'), 'REEF5296-C05', '{"frame_color":"negro-brillo-patillas-gris-oscuro","model_code":"C005"}'::jsonb, 13790700, 2, true, 1, 'MLA4266657904', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-5296-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5296-C05'), 'reef-5296-receta/perfil-c05.jpg', 'Anteojos Reef 5296 C005 para hombre, armazón de receta cuadrado de doble puente con frente negro brillo y patillas gris oscuro, vista de perfil', 2000, 1333, 0, true),
  ((SELECT id FROM public.products WHERE slug='reef-5296-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5296-C05'), 'reef-5296-receta/frente-c05.jpg', 'Reef 5296 C005 negro brillo, armazón de receta cuadrado de doble puente, vista de frente', 2000, 1333, 1, false),
  ((SELECT id FROM public.products WHERE slug='reef-5296-receta'), NULL, 'reef-5296-receta/medidas-c05.jpg', 'Esquema técnico de medidas Reef 5296: ancho total 144mm, lente 55mm, alto 47mm, puente 15mm, varilla 147mm', 2000, 1333, 99, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

-- Frase de vuelta: UNA sola, en el 5273.
UPDATE public.products
SET description = description || E'\n\nSi no querés clip de sol y buscás un doble puente con frente de plástico, mirá los [Reef 5296](/anteojos-de-receta/reef/reef-5296-receta).', updated_at = now()
WHERE slug = 'reef-5273-receta' AND description NOT LIKE '%reef-5296-receta%';

COMMIT;
