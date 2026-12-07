-- ============================================
-- Seed 224: Reef 269 Drift SOL. Envolvente deportivo unisex, TODAS POLARIZADAS, UV400 cat 3, bisagras plásticas reforzadas. C02 negro mate lente gris oscuro + AR interno; C08 negro mate con base azul, lente espejada azul "Raised".
-- Fecha: 2026-12-07
-- ============================================
-- ML verificado por API el 2026-12-07, publicaciones TRADICIONALES simples (variation_code NULL):
--   MLA2360611315 (C02, activa, stock 2, $152.961, GTIN 7790394242737).
--   MLA2245667928 (C08, pausada sin stock, $178.971,24, GTIN 7790394242799). La gemela de catálogo MLA2472126886 se ignora.
-- DATOS DEL FOUNDER: medidas 61-17-125, alto 44, ancho total 144; unisex; C02 con AR interno; C08 "Raised" = polarizada + filtro de luz azul.
-- AR interno del C08: sin verificar (sin unidades) => NO se afirma.
-- La ficha de ML del C02 trae 59/16/140 y género Hombre: no se usa (manda el founder).
-- Fotos: perfil de reefeyewear.com; frente C08 del visor 360 de Reef; frente C02 recreado con Gemini desde las fotos oficiales.
-- ============================================

BEGIN;

WITH
  reef AS (SELECT id FROM public.brands WHERE slug = 'reef'),
  sol  AS (SELECT id FROM public.categories WHERE slug = 'anteojos-de-sol' AND parent_id IS NULL)
INSERT INTO public.products (brand_id, category_id, slug, name, short_description, description, attributes, is_active, is_featured, meta_title, meta_description)
VALUES (
  (SELECT id FROM reef), (SELECT id FROM sol), 'reef-269-drift', 'Reef 269 Drift',
  'Anteojos de sol Reef 269 Drift unisex, envolventes y deportivos: lentes polarizados de policarbonato, UV400 y categoría 3, con armazón inyectado.',
  E'Los **Reef 269 Drift** son **anteojos de sol polarizados unisex**, de diseño envolvente y estilo deportivo. El armazón es inyectado, con bisagras plásticas reforzadas y el logo de Reef metálico en las patillas. Las lentes son de policarbonato, con **protección UV400**, que bloquea la radiación UVA y UVB hasta los 400 nm, y **categoría 3**.\n\n**Polarizadas.** Las dos versiones llevan [lentes polarizados](/anteojos-de-sol/polarizados): reducen el encandilamiento de los reflejos en el asfalto, el agua y los parabrisas. La protección UV la da el UV400, no el polarizado.\n\n**Versión C02.** Negro mate con lente gris oscuro, que respeta bastante bien los colores, y es la versión con lentes de sol polarizados y antireflejo: el antirreflejo de la cara interna disminuye los reflejos de la luz que entra por atrás y por los costados.\n\n**Versión C08.** Negro mate con azul en la base y lente espejada azul Raised, polarizada y con filtro de luz azul.\n\n**Categoría 3.** Es el filtro habitual para sol intenso y se puede usar para manejar de día. No es para usar de noche, al atardecer ni en túneles o lugares con poca luz.\n\nMedidas: lente 61 mm de ancho · puente 17 mm · varilla 125 mm · ancho total 144 mm · alto 44 mm.\n\nPara limpiarlos usá el paño y un líquido para lentes, nunca en seco ni con la remera.\n\nIncluye estuche, franela y garantía oficial de 1 año.\n\nSi querés un envolvente con el lente más ancho, mirá los [Reef 188 Octopus](/anteojos-de-sol/reef/reef-188-octopus). Si buscás otro deportivo, con lente más grande, mirá los [Reef 177 Aerial](/anteojos-de-sol/reef/reef-177-aerial), y si preferís un frente cuadrado semi-envolvente, los [Reef 299 Pier](/anteojos-de-sol/reef/reef-299-pier).',
  '{
  "frame_material": "injected",
  "frame_shape": "envolvente",
  "lens_material": "policarbonato",
  "lens_treatment": [
    "uv400",
    "polarized"
  ],
  "lens_category": 3,
  "gender": "unisex",
  "recommended_face_shapes": [
    "ovalado",
    "cuadrado"
  ],
  "hinge_system": "plastica reforzada",
  "measurements": {
    "frame_width_mm": 144,
    "lens_width_mm": 61,
    "bridge_mm": 17,
    "temple_length_mm": 125,
    "lens_height_mm": 44
  },
  "includes": [
    "estuche",
    "franela"
  ],
  "warranty_months": 12,
  "hide_prescription_faq": true,
  "new_until": "2027-01-07",
  "callouts": [
    {
      "type": "info",
      "position": "top",
      "title": "Armazón inyectado, bisagras plásticas reforzadas",
      "body": "Armazón envolvente de material inyectado, con bisagras plásticas reforzadas y logo Reef metálico en las patillas."
    },
    {
      "type": "tip",
      "position": "middle",
      "title": "Polarizadas y UV400",
      "body": "Las dos versiones son polarizadas, de policarbonato, con UV400 y categoría 3. La C02 suma antirreflejo interno."
    },
    {
      "type": "recommendation",
      "position": "bottom",
      "title": "¿Dudas con el color?",
      "body": "Escribinos por WhatsApp y te asesoramos antes de comprar."
    }
  ],
  "imported_from": {
    "marketplace": "mercadolibre",
    "item_ids": [
      "MLA2360611315",
      "MLA2245667928"
    ],
    "imported_at": "2026-12-07"
  }
}'::jsonb,
  true, false,
  'Reef 269 Drift | Anteojos de Sol Polarizados Unisex',
  'Anteojos de sol Reef 269 Drift unisex: envolventes deportivos, polarizados UV400 y categoría 3. Envío a todo el país, estuche, franela y garantía oficial.'
)
ON CONFLICT (slug) DO UPDATE SET
  name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description,
  attributes=EXCLUDED.attributes, meta_title=EXCLUDED.meta_title, meta_description=EXCLUDED.meta_description, updated_at=now();

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-269-drift'), 'REEF269-C02',
   '{"frame_color": "negro-mate", "lens_color": "gris-oscuro", "polarized": true, "lens_treatment": ["antirreflejo-interno"], "model_code": "C02", "gtin": "7790394242737"}'::jsonb,
   15296100, 2, true, 1, 'MLA2360611315', NULL),
  ((SELECT id FROM public.products WHERE slug='reef-269-drift'), 'REEF269-C08',
   '{"frame_color": "negro-mate-con-azul", "lens_color": "azul-espejado", "polarized": true, "model_code": "C08", "gtin": "7790394242799"}'::jsonb,
   17897124, 0, true, 2, 'MLA2245667928', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='reef-269-drift'), (SELECT id FROM public.product_variants WHERE sku='REEF269-C02'),
   'reef-269-drift/perfil-c02.jpg', 'Lentes de sol Reef 269 Drift C02 de perfil, armazón envolvente negro mate con lente gris oscuro polarizada', 2000, 1333, 0, true),
  ((SELECT id FROM public.products WHERE slug='reef-269-drift'), (SELECT id FROM public.product_variants WHERE sku='REEF269-C02'),
   'reef-269-drift/frente-c02.jpg', 'Reef 269 Drift C02 de frente, negro mate con lentes gris oscuro', 2000, 1333, 1, false),
  ((SELECT id FROM public.products WHERE slug='reef-269-drift'), (SELECT id FROM public.product_variants WHERE sku='REEF269-C08'),
   'reef-269-drift/perfil-c08.jpg', 'Lentes de sol Reef 269 Drift C08 de perfil, armazón negro mate con base azul y lente espejada azul polarizada', 2000, 1333, 2, false),
  ((SELECT id FROM public.products WHERE slug='reef-269-drift'), (SELECT id FROM public.product_variants WHERE sku='REEF269-C08'),
   'reef-269-drift/frente-c08.jpg', 'Reef 269 Drift C08 de frente, con lentes espejadas azules', 2000, 1333, 3, false),
  ((SELECT id FROM public.products WHERE slug='reef-269-drift'), NULL,
   'reef-269-drift/medidas.jpg', 'Esquema técnico de medidas Reef 269 Drift: ancho total 144mm, lente 61mm, alto 44mm, puente 17mm, varilla 125mm', 2000, 1333, 99, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

COMMIT;
