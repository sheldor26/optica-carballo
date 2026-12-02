-- ============================================
-- Seed 221: Reef 5280 RECETA con clip-on magnético (producto NUEVO, 4 variantes). Primer Reef de receta.
-- Fecha: 2026-11-30
-- ============================================
-- ML (verificado por API el 2026-11-30, publicaciones tradicionales, items simples, variation_code NULL):
--   C01 MLA1487264675 $240.790 stock 5 · C02 MLA1487277929 $193.690 stock 0 (pausada sin stock)
--   C03 MLA4259424182 $240.790 stock 2 (nueva) · C04 MLA2045057800 $240.790 stock 1
--   Catálogo ignorado: MLA1487149863, MLA1487264701, MLA2471620250, MLA4259448434.
-- DATOS DEL FOUNDER (2026-11-30): armazón y clip de aluminio, doble puente, rectangular/cuadrado, hombre; clip polarizado en las 4, UV400, cat 3, imanes laterales; bisagras metálicas sin flex; plaquetas; positivas altas pueden traer problemas de montaje; 52-17-148, alto 46, ancho 146. Sin peso (pendiente). Terminales de acetato (ficha de Reef).
-- SKU DE CASA: el founder no pasó SKU y ML no lo tiene; convención Reef `REEF<modelo>-C0n`.
-- 🎯 SEO (seo-strategist): slug reef-5280-receta; dueño de "anteojos clip on hombre"; links a Swap NG2 MAG, Hover y hub de sol Reef; una frase de vuelta en el Swap.
-- 🔬 optical-expert: sin "reflejos de los vidrios"; "clip de aluminio con lentes polarizadas"; cat 3 no apto para manejar de noche.
-- ⚠️ catalog-loader: sin polarized / lens_treatment / lens_category arriba ni en variantes (la protección es del clip, va en `clip_on`; si no, entra a /polarizados). `frame_material` = metal (aluminio no tiene etiqueta ni filtro); sin lens_color.
-- 📸 FOTOS: oficiales de Reef (perfil con el clip separado, frente con el clip puesto), subidas con `pnpm fotos:subir`.
-- ============================================

BEGIN;

WITH
  reef   AS (SELECT id FROM public.brands WHERE slug = 'reef'),
  receta AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-receta' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM reef), (SELECT id FROM receta), 'reef-5280-receta', 'Reef 5280',
  'Armazón de receta Reef 5280 para hombre: aluminio, doble puente y clip de sol magnético polarizado, UV400 y categoría 3.',
  E'Los **anteojos Reef 5280** son un **armazón de receta de aluminio para hombre** con **clip de sol magnético** incluido. Son de forma rectangular, de líneas cuadradas, con **doble puente**.\n\n**Lentes clip on: receta todos los días y sol cuando salís.** Usás el armazón con tu graduación y, cuando salís al sol, apoyás el clip sobre el frente: lo sostienen los **imanes de los laterales**.\n\n**Clip polarizado en todos los colores.** El clip es de aluminio, **polarizado**, con **protección UV400** y **categoría 3**: reduce los reflejos del asfalto y el agua. El polarizado y el filtro solar son del clip, no de los cristales de tu receta. Para manejar de noche o con poca luz, sacá el clip.\n\n**Armado.** Bisagras metálicas sin sistema flex, plaquetas para el apoyo en la nariz y terminales de acetato.\n\n**Tu graduación.** Se pueden adaptar lentes **monofocales, bifocales y progresivos**. Las graduaciones positivas altas pueden traer problemas de montaje: mandanos tu receta antes de comprar y lo revisamos.\n\nMedidas: lente 52 mm de ancho · puente 17 mm · varilla 148 mm · alto total 46 mm · ancho total 146 mm.\n\nColores:\n\n• **C01:** armazón negro mate con detalles grises en las patillas, clip gris oscuro.\n• **C02:** frente plateado mate y patillas negro mate con detalles rojos, clip gris oscuro.\n• **C03:** armazón azul oscuro con detalles turquesa, clip gris oscuro.\n• **C04:** armazón marrón oscuro mate, clip marrón oscuro.\n\nIncluye estuche, franela y garantía de 1 año contra defectos de fabricación.\n\nSi querés comparar sistemas, mirá los [Mormaii Swap NG2 MAG](/anteojos-de-receta/mormaii/mormaii-swap-ng2-mag-receta), con dos clips solares magnéticos intercambiables, o los [Mormaii Hover](/anteojos-de-receta/mormaii/mormaii-hover), con clip-on abatible. Si buscás sol sin graduación, mirá los [anteojos de sol Reef](/anteojos-de-sol/reef).',
  '{
    "frame_material": "metal",
    "temple_material": "aluminio",
    "frame_shape": "rectangular",
    "gender": "male",
    "line": "receta",
    "hinge_system": "metalica",
    "hinge_material": "metal",
    "lens_compatibility": ["monofocal", "bifocal", "progresivo"],
    "magnetic": true,
    "clip_on": {"included": true, "attachment": "magnetico", "magnet_position": "lateral", "count": 1, "material": "aluminio", "lens_treatment": ["polarized", "uv400"], "lens_category": 3},
    "measurements": {"frame_width_mm": 146, "lens_width_mm": 52, "lens_height_mm": 46, "bridge_mm": 17, "temple_length_mm": 148},
    "includes": ["estuche", "franela"],
    "warranty_months": 12,
    "new_until": "2026-12-30",
    "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA1487264675","MLA1487277929","MLA4259424182","MLA2045057800"], "imported_at": "2026-11-30"},
    "callouts": [
      {"type": "info", "position": "top", "title": "Clip de sol magnético incluido", "body": "Clip de aluminio con lentes polarizadas, UV400 y categoría 3. Se apoya sobre el frente y lo sostienen los imanes de los laterales."},
      {"type": "warning", "position": "middle", "title": "Ojo si tu graduación es positiva alta", "body": "Las graduaciones positivas altas pueden traer problemas de montaje. Mandanos tu receta antes de comprar y lo revisamos."},
      {"type": "recommendation", "position": "bottom", "title": "Cómo cotizar tu receta", "body": "Escribinos por WhatsApp con una foto de tu receta y te pasamos el costo de los cristales según tu graduación."}
    ]
  }'::jsonb,
  true, false,
  'Anteojos Clip On Hombre Reef 5280 | Óptica Carballo',
  'Reef 5280: armazón de receta para hombre, de aluminio, con clip de sol magnético polarizado UV400 categoría 3. Envío a todo el país y garantía de 1 año.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-5280-receta'), 'REEF5280-C01', '{"frame_color":"negro-mate-gris","clip_color":"gris-oscuro","model_code":"C01"}'::jsonb, 24079000, 5, true, 1, 'MLA1487264675', NULL),
  ((SELECT id FROM public.products WHERE slug='reef-5280-receta'), 'REEF5280-C03', '{"frame_color":"azul-oscuro-detalles-turquesa","clip_color":"gris-oscuro","model_code":"C03"}'::jsonb, 24079000, 2, true, 2, 'MLA4259424182', NULL),
  ((SELECT id FROM public.products WHERE slug='reef-5280-receta'), 'REEF5280-C04', '{"frame_color":"marron-oscuro-mate","clip_color":"marron-oscuro","model_code":"C04"}'::jsonb, 24079000, 1, true, 3, 'MLA2045057800', NULL),
  ((SELECT id FROM public.products WHERE slug='reef-5280-receta'), 'REEF5280-C02', '{"frame_color":"plateado-mate-patillas-negro-mate-detalles-rojos","clip_color":"gris-oscuro","model_code":"C02"}'::jsonb, 19369000, 0, true, 4, 'MLA1487277929', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-5280-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5280-C01'), 'reef-5280-receta/perfil-c01.jpg', 'Anteojos clip on Reef 5280 C01 para hombre, armazón de receta negro mate con detalles grises y clip de sol gris oscuro separado, vista de perfil', 2000, 1333, 0, true),
  ((SELECT id FROM public.products WHERE slug='reef-5280-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5280-C01'), 'reef-5280-receta/frente-c01.jpg', 'Reef 5280 C01 negro mate con el clip de sol gris oscuro puesto, vista de frente', 2000, 1333, 1, false),
  ((SELECT id FROM public.products WHERE slug='reef-5280-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5280-C03'), 'reef-5280-receta/perfil-c03.jpg', 'Anteojos clip on Reef 5280 C03 para hombre, armazón de receta azul oscuro con detalles turquesa y clip de sol gris oscuro separado, vista de perfil', 2000, 1333, 2, false),
  ((SELECT id FROM public.products WHERE slug='reef-5280-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5280-C03'), 'reef-5280-receta/frente-c03.jpg', 'Reef 5280 C03 azul oscuro con el clip de sol gris oscuro puesto, vista de frente', 2000, 1333, 3, false),
  ((SELECT id FROM public.products WHERE slug='reef-5280-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5280-C04'), 'reef-5280-receta/perfil-c04.jpg', 'Anteojos clip on Reef 5280 C04 para hombre, armazón de receta marrón oscuro mate y clip de sol marrón separado, vista de perfil', 2000, 1333, 4, false),
  ((SELECT id FROM public.products WHERE slug='reef-5280-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5280-C04'), 'reef-5280-receta/frente-c04.jpg', 'Reef 5280 C04 marrón oscuro mate con el clip de sol marrón puesto, vista de frente', 2000, 1333, 5, false),
  ((SELECT id FROM public.products WHERE slug='reef-5280-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5280-C02'), 'reef-5280-receta/perfil-c02.jpg', 'Anteojos clip on Reef 5280 C02 para hombre, armazón de receta plateado mate con patillas negras y detalles rojos y clip de sol gris oscuro separado, vista de perfil', 2000, 1333, 6, false),
  ((SELECT id FROM public.products WHERE slug='reef-5280-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5280-C02'), 'reef-5280-receta/frente-c02.jpg', 'Reef 5280 C02 plateado mate con el clip de sol gris oscuro puesto, vista de frente', 2000, 1333, 7, false),
  ((SELECT id FROM public.products WHERE slug='reef-5280-receta'), NULL, 'reef-5280-receta/medidas-c01.jpg', 'Esquema técnico de medidas Reef 5280: ancho total 146mm, lente 52mm, alto 46mm, puente 17mm, varilla 148mm', 2000, 1333, 99, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

-- Frase de vuelta: UNA sola, en el Swap NG2 MAG.
UPDATE public.products
SET description = description || E'\n\nSi buscás un clip magnético en un armazón de aluminio con doble puente, mirá los [Reef 5280](/anteojos-de-receta/reef/reef-5280-receta).', updated_at = now()
WHERE slug = 'mormaii-swap-ng2-mag-receta' AND description NOT LIKE '%reef-5280-receta%';

COMMIT;
