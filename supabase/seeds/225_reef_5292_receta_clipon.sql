-- ============================================================================
-- Seed 225: Reef 5292, armazón de receta de media montura con clip on (5 colores)
-- Medidas y datos constructivos: founder (alto 40 y ancho 141; la web de Reef dice 39).
-- Stock, precio y GTIN: publicaciones tradicionales de ML (una por color).
-- El polarizado y la categoría 3 son del clip: no van sueltos en attributes.
-- Sin peso (pendiente). Traba en el puente: no es imán.
-- ============================================================================

BEGIN;

WITH
  reef AS (SELECT id FROM public.brands WHERE slug = 'reef'),
  receta AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-receta' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM reef), (SELECT id FROM receta), 'reef-5292-receta', 'Reef 5292',
  'Armazón de receta Reef 5292 para hombre: rectangular, media montura de metal y clip de sol polarizado UV400 categoría 3, con imanes laterales y traba en el puente.',
  E'Los **anteojos Reef 5292** son un **armazón de receta de metal para hombre**, de media montura ranurada y líneas rectangulares, con **clip de sol polarizado** incluido. Si buscás armazones con clip polarizado, este suma imanes y traba.\n\n**Receta todos los días y sol cuando salís.** Usás el armazón con tu graduación y, cuando salís al sol, apoyás el clip sobre el frente: lo sostienen los **imanes de los laterales** y una **traba en el puente**.\n\n**Clip polarizado en todos los colores.** Es **polarizado**, con **protección UV400** y **categoría 3**: reduce los reflejos del asfalto y el agua. El polarizado y el filtro solar son del clip, no de los cristales de tu receta.\n\n**Armado.** Frente y patillas de metal, terminales de acetato, bisagras metálicas sin sistema flex y plaquetas para el apoyo en la nariz.\n\n**Tu graduación.** Se puede adaptar todo tipo de lentes (monofocales, bifocales y progresivos), salvo graduaciones positivas altas, por el clip.\n\nMedidas: lente 59 mm de ancho · puente 15 mm · varilla 140 mm · ancho total 141 mm · alto 40 mm.\n\nIncluye clip, estuche, franela y garantía oficial de 1 año.\n\nTambién podés mirar los [anteojos clip on hombre Reef 5280](/anteojos-de-receta/reef/reef-5280-receta), el [armazón clip on Reef 5273](/anteojos-de-receta/reef/reef-5273-receta) o el [Mormaii Hover](/anteojos-de-receta/mormaii/mormaii-hover), y todos los [anteojos de receta Reef](/anteojos-de-receta/reef) y [anteojos de sol Reef](/anteojos-de-sol/reef).',
  '{"frame_material": "metal", "temple_material": "metal", "frame_shape": "rectangular", "gender": "male", "line": "receta", "hinge_system": "metalica", "hinge_material": "metal", "lens_compatibility": ["monofocal", "bifocal", "progresivo"], "magnetic": true, "clip_on": {"included": true, "attachment": "magnetico", "magnet_position": "lateral", "count": 1, "lens_treatment": ["polarized", "uv400"], "lens_category": 3}, "measurements": {"frame_width_mm": 141, "lens_width_mm": 59, "lens_height_mm": 40, "bridge_mm": 15, "temple_length_mm": 140}, "includes": ["estuche", "franela"], "warranty_months": 12, "new_until": "2027-01-07", "imported_from": {"marketplace": "mercadolibre", "item_ids": ["MLA2360704711", "MLA4288377712", "MLA1750723821", "MLA3196726320", "MLA4288369082"], "imported_at": "2026-12-07"}, "callouts": [{"type": "info", "position": "top", "title": "Clip de sol polarizado incluido", "body": "Lentes polarizadas, UV400 y categoría 3. Lo sostienen los imanes de los laterales y una traba en el puente."}, {"type": "warning", "position": "middle", "title": "Si tu graduación es positiva alta", "body": "Este modelo no admite graduaciones positivas altas, por el clip. Mandanos tu receta antes de comprar y la revisamos."}, {"type": "recommendation", "position": "bottom", "title": "Cómo cotizar tu receta", "body": "Escribinos por WhatsApp con una foto de tu receta y te pasamos el costo de los cristales según tu graduación."}]}'::jsonb,
  true, false,
  'Lentes con Clip On Reef 5292 | Media Montura de Metal',
  'Reef 5292: armazón de receta de media montura para hombre, de metal, con clip de sol polarizado UV400 categoría 3. Envío a todo el país y garantía de 1 año.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), 'REEF5292-C01', '{"frame_color": "negro-mate-terminales-negro-blanco", "clip_color": "gris-oscuro", "model_code": "C01", "gtin": "7791394273936"}'::jsonb, 24399000, 2, true, 1, 'MLA2360704711', NULL),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), 'REEF5292-C02', '{"frame_color": "negro-mate-terminales-rojas", "clip_color": "gris-oscuro", "model_code": "C02", "gtin": "7791394273943"}'::jsonb, 24399000, 2, true, 2, 'MLA4288377712', NULL),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), 'REEF5292-C05', '{"frame_color": "gris-metalico-brillo-terminales-negro-marron", "clip_color": "marron", "model_code": "C05", "gtin": "7791394273974"}'::jsonb, 24399000, 2, true, 3, 'MLA4288369082', NULL),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), 'REEF5292-C03', '{"frame_color": "azul-metalico-mate-terminales-azul-claro", "clip_color": "azul", "model_code": "C03", "gtin": "7791394273950"}'::jsonb, 24399000, 1, true, 4, 'MLA1750723821', NULL),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), 'REEF5292-C04', '{"frame_color": "gris-metalico-brillo-terminales-verde-fluor", "clip_color": "verde", "model_code": "C04", "gtin": "7791394273967"}'::jsonb, 24399000, 1, true, 5, 'MLA3196726320', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C01'), 'reef-5292-receta/perfil-c01.jpg', 'Anteojos clip on Reef 5292 C01 para hombre, armazón de receta negro mate con terminales negras y blancas y clip de sol gris oscuro separado, vista de perfil', 2000, 1333, 0, true),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C01'), 'reef-5292-receta/frente-c01.jpg', 'Reef 5292 C01 negro mate con terminales negras y blancas, armazón de media montura visto de frente', 2000, 1333, 1, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C01'), 'reef-5292-receta/frente-clip-c01.jpg', 'Reef 5292 C01 con el clip de sol gris oscuro puesto, vista de frente', 2000, 1333, 2, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C02'), 'reef-5292-receta/perfil-c02.jpg', 'Anteojos clip on Reef 5292 C02 para hombre, armazón de receta negro mate con terminales rojas y clip de sol gris oscuro separado, vista de perfil', 2000, 1333, 3, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C02'), 'reef-5292-receta/frente-c02.jpg', 'Reef 5292 C02 negro mate con terminales rojas, armazón de media montura visto de frente', 2000, 1333, 4, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C02'), 'reef-5292-receta/frente-clip-c02.jpg', 'Reef 5292 C02 con el clip de sol gris oscuro puesto, vista de frente', 2000, 1333, 5, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C05'), 'reef-5292-receta/perfil-c05.jpg', 'Anteojos clip on Reef 5292 C05 para hombre, armazón de receta gris metálico brillante con terminales negras y marrones y clip de sol marrón separado, vista de perfil', 2000, 1333, 6, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C05'), 'reef-5292-receta/frente-c05.jpg', 'Reef 5292 C05 gris metálico brillante con terminales negras y marrones, armazón de media montura visto de frente', 2000, 1333, 7, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C05'), 'reef-5292-receta/frente-clip-c05.jpg', 'Reef 5292 C05 con el clip de sol marrón puesto, vista de frente', 2000, 1333, 8, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C03'), 'reef-5292-receta/perfil-c03.jpg', 'Anteojos clip on Reef 5292 C03 para hombre, armazón de receta azul metálico mate con terminales en azul más claro y clip de sol azul separado, vista de perfil', 2000, 1333, 9, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C03'), 'reef-5292-receta/frente-c03.jpg', 'Reef 5292 C03 azul metálico mate con terminales en azul más claro, armazón de media montura visto de frente', 2000, 1333, 10, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C03'), 'reef-5292-receta/frente-clip-c03.jpg', 'Reef 5292 C03 con el clip de sol azul puesto, vista de frente', 2000, 1333, 11, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C04'), 'reef-5292-receta/perfil-c04.jpg', 'Anteojos clip on Reef 5292 C04 para hombre, armazón de receta gris metálico brillante con terminales verde flúor y clip de sol verde separado, vista de perfil', 2000, 1333, 12, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C04'), 'reef-5292-receta/frente-c04.jpg', 'Reef 5292 C04 gris metálico brillante con terminales verde flúor, armazón de media montura visto de frente', 2000, 1333, 13, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), (SELECT id FROM public.product_variants WHERE sku='REEF5292-C04'), 'reef-5292-receta/frente-clip-c04.jpg', 'Reef 5292 C04 con el clip de sol verde puesto, vista de frente', 2000, 1333, 14, false),
  ((SELECT id FROM public.products WHERE slug='reef-5292-receta'), NULL, 'reef-5292-receta/medidas.jpg', 'Esquema técnico de medidas Reef 5292: ancho total 141mm, lente 59mm, alto 40mm, puente 15mm, varilla 140mm', 2000, 1333, 99, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

-- Frase de vuelta: UNA sola, en el Mormaii Hover.
UPDATE public.products
SET description = description || E'\n\nSi preferís un armazón de media montura con clip polarizado de imanes laterales, mirá los [Reef 5292](/anteojos-de-receta/reef/reef-5292-receta).', updated_at = now()
WHERE slug = 'mormaii-hover' AND description NOT LIKE '%reef-5292-receta%';

COMMIT;
