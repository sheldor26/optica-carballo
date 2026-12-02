-- ============================================
-- Seed 222: Reef 5273 C04 RECETA con clip-on magnético (producto NUEVO, 1 variante). Hermano del 5280 (seed 221).
-- Fecha: 2026-12-02
-- ============================================
-- ML (verificado por API el 2026-12-02): item tradicional SIMPLE `MLA4259453252` (user product MLAU6118676974), activo, $190.590 (19059000), stock 2, variation_code NULL. Catálogo ignorado: MLA4259453254.
-- DATOS DEL FOUNDER (2026-12-02): C04 frente rojo con gris oscuro mate, patillas gris oscuro mate, clip gris oscuro; metal, cuadrado, doble puente, hombre; clip polarizado UV400 cat 3 con imanes a los costados y en el puente; bisagras metálicas sin flex; plaquetas; cualquier lente salvo positivas muy altas; 52-17-144, ancho 141, alto 45. Sin peso (pendiente). Terminales de acetato (ficha de Reef).
-- SKU DE CASA `REEF5273-C04` (el founder no lo pasó y ML no lo tiene).
-- 🎯 SEO (seo-strategist): slug reef-5273-receta; toma `armazones clip on` (50/44) y marca+modelo; NO usa `anteojos clip on hombre` (5280), `clip on para anteojos recetados` (Hover) ni "cuadrado" en title/H1 (Swap). Frase de vuelta en el 5280.
-- 🔬 Frases ópticas ya validadas por optical-expert en el 5280. No afirma "rebatible" (el founder no lo confirmó), ni material del clip, ni peso.
-- ⚠️ Como el 5280: sin polarized / lens_treatment / lens_category arriba ni en variantes (van en `clip_on`; si no, entra a /polarizados); `frame_material` metal; sin lens_color; sin temple_material (no hay dato).
-- 📸 FOTOS: sólo perfil (3/4 con el clip levantado) y medidas; Reef no tiene foto de frente de este color.
-- ============================================

BEGIN;

WITH
  reef   AS (SELECT id FROM public.brands WHERE slug = 'reef'),
  receta AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-receta' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM reef), (SELECT id FROM receta), 'reef-5273-receta', 'Reef 5273',
  'Armazón de receta Reef 5273 de metal para hombre: doble puente y clip de sol polarizado UV400 categoría 3, sostenido con imanes en el puente y los laterales.',
  E'Los **Reef 5273** son un **armazón de receta de metal para hombre** con **clip de sol magnético** incluido. De forma cuadrada y con **doble puente**, se diferencian del 5280 en cómo se sostiene el clip: en **tres puntos**.\n\n**Armazón con clip on: receta todos los días y sol cuando salís.** Usás el armazón con tu graduación y, cuando salís al sol, apoyás el clip sobre el frente. Lo sostienen los **imanes de los dos costados y el del puente**.\n\n**Clip polarizado.** Tiene lentes gris oscuro **polarizadas**, con **protección UV400** y **categoría 3**: reduce los reflejos del asfalto y el agua. El polarizado y el filtro solar son del clip, no de los cristales de tu receta. Para manejar de noche o con poca luz, sacá el clip.\n\n**Armado.** Armazón de metal, bisagras metálicas sin sistema flex, plaquetas para el apoyo en la nariz y terminales de acetato.\n\n**Tu graduación.** Se puede adaptar cualquier tipo de lente (monofocales, bifocales, progresivos), salvo graduaciones positivas muy altas, que pueden traer problemas de montaje: mandanos tu receta antes de comprar y lo revisamos.\n\nMedidas: lente 52 mm de ancho · puente 17 mm · varilla 144 mm · alto total 45 mm · ancho total 141 mm.\n\nColor:\n\n• **C04:** frente rojo con gris oscuro mate y patillas gris oscuro mate, clip gris oscuro.\n\nIncluye estuche, franela y garantía de 1 año contra defectos de fabricación.\n\nSi preferís el clip sujeto sólo en los laterales y un armazón de aluminio, mirá los [anteojos clip on hombre Reef 5280](/anteojos-de-receta/reef/reef-5280-receta). Para comparar otros sistemas, están los [Mormaii Swap NG2 MAG](/anteojos-de-receta/mormaii/mormaii-swap-ng2-mag-receta), con dos clips solares magnéticos intercambiables, y los [Mormaii Hover](/anteojos-de-receta/mormaii/mormaii-hover), con clip-on abatible. Si buscás sol sin graduación, mirá los [anteojos de sol Reef](/anteojos-de-sol/reef).',
  '{
    "frame_material": "metal",
    "frame_shape": "cuadrado",
    "gender": "male",
    "line": "receta",
    "hinge_system": "metalica",
    "hinge_material": "metal",
    "lens_compatibility": ["monofocal", "bifocal", "progresivo"],
    "magnetic": true,
    "clip_on": {"included": true, "attachment": "magnetico", "magnet_position": "lateral_y_puente", "count": 1, "lens_treatment": ["polarized", "uv400"], "lens_category": 3},
    "measurements": {"frame_width_mm": 141, "lens_width_mm": 52, "lens_height_mm": 45, "bridge_mm": 17, "temple_length_mm": 144},
    "includes": ["estuche", "franela"],
    "warranty_months": 12,
    "new_until": "2027-01-01",
    "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA4259453252"], "imported_at": "2026-12-02"},
    "callouts": [
      {"type": "info", "position": "top", "title": "Clip de sol magnético incluido", "body": "Clip polarizado con lentes gris oscuro, UV400 y categoría 3. Lo sostienen imanes en los dos costados y en el puente."},
      {"type": "warning", "position": "middle", "title": "Ojo si tu graduación es positiva muy alta", "body": "Las graduaciones positivas muy altas pueden traer problemas de montaje. Mandanos tu receta antes de comprar y lo revisamos."},
      {"type": "recommendation", "position": "bottom", "title": "Cómo cotizar tu receta", "body": "Escribinos por WhatsApp con una foto de tu receta y te pasamos el costo de los cristales según tu graduación."}
    ]
  }'::jsonb,
  true, false,
  'Armazón Clip On Reef 5273 | Metal con Imán en el Puente',
  'Reef 5273: armazón de receta de metal con clip de sol polarizado UV400 cat. 3, sujeto con imanes en el puente y los laterales. Garantía de 1 año.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-5273-receta'), 'REEF5273-C04', '{"frame_color":"rojo-gris-oscuro-mate","clip_color":"gris-oscuro","model_code":"C04"}'::jsonb, 19059000, 2, true, 1, 'MLA4259453252', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-5273-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5273-C04'), 'reef-5273-receta/perfil-c04.jpg', 'Armazón clip on Reef 5273 C04 de metal para hombre, frente rojo con gris oscuro mate y patillas gris oscuro mate, con el clip de sol gris oscuro separado del frente, vista de tres cuartos', 2000, 1333, 0, true),
  ((SELECT id FROM public.products WHERE slug='reef-5273-receta'), NULL, 'reef-5273-receta/medidas-c04.jpg', 'Esquema técnico de medidas Reef 5273: ancho total 141mm, lente 52mm, alto 45mm, puente 17mm, varilla 144mm', 2000, 1333, 99, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

-- Frase de vuelta: UNA sola, en el 5280.
UPDATE public.products
SET description = description || E'\n\nSi querés el clip sostenido también en el puente, con armazón de metal, mirá los [Reef 5273](/anteojos-de-receta/reef/reef-5273-receta).', updated_at = now()
WHERE slug = 'reef-5280-receta' AND description NOT LIKE '%reef-5273-receta%';

COMMIT;
