-- ============================================
-- Seed 242: Vulk The Trial (sol), 5ª variante MBLK-046/LBS59 (lente celeste, cat 2)
-- Fecha: 2026-12-24
-- ============================================
-- ML: publicación propia MLA4376665196 (creada por API, item simple), SKU 125724, stock 3, $87.323,40 (sugerido lista CACIC: 32.342 x 2,7).
-- La categoría de lente pasa a la VARIANTE: las 4 anteriores cat 3, la celeste cat 2. Se ajusta el copy que decía "cat 3" para todas y "4 versiones".
-- Medidas: las ya cargadas en el producto (50-15-150, alto 49, ancho 147).
-- ============================================

BEGIN;

UPDATE public.product_variants SET attributes = attributes || '{"lens_category":3}'::jsonb, updated_at = now()
WHERE product_id = (SELECT id FROM public.products WHERE slug = 'vulk-the-trial') AND sku IN ('125728','125725','125727','968279');

UPDATE public.products SET
  short_description = 'Lentes de sol Vulk The Trial: aviador doble puente unisex, ultraliviano (19,5g). Frente G-Flex y patillas de Monel con terminal de acetato hecho a mano. Lentes de policarbonato UV400. 2 de 5 versiones polarizadas.',
  description = E'Los **Vulk The Trial** son **lentes de sol aviador de doble puente, unisex**, con una construcción cuidada: **frente de G-Flex** y **patillas de Monel con terminal de acetato laminado hecho a mano** y bisagra integrada. Son **ultralivianos (19,5 g)**, talle large, con **lentes de policarbonato y 100% protección UV (UV400)**.\n\nMedidas: frente 147 mm · lente 50 mm de ancho × 49 mm de alto · puente 15 mm · varilla 150 mm.\n\nDisponible en 5 versiones:\n\n• SBLK/S10 — negro brillo, lente gris **polarizada**, categoría 3.\n• MBLK 053/S15 — negro mate, lente gris con tratamiento **antiempañante (antifog)**, categoría 3.\n• SBLK/Orange — negro brillo, lente naranja, categoría 3.\n• MDEMI/UPG15 — carey, lente verde G15 **polarizada**, categoría 3.\n• MBLK-046/LBS59 — negro mate con patillas peltre, lente celeste clara, **categoría 2**, para sol moderado.\n\nLas versiones polarizadas cortan el reflejo del agua, la nieve y el asfalto. Incluye estuche, franela de microfibra y garantía oficial de 1 año del fabricante.',
  attributes = jsonb_set(jsonb_set(attributes - 'lens_category',
    '{callouts,0,body}', '"Diseño aviador de doble puente unisex, solo 19,5 g. Frente de G-Flex y patillas de Monel con terminal de acetato laminado hecho a mano y bisagra integrada. Lentes de policarbonato con 100% protección UV (UV400)."'::jsonb),
    '{callouts,2,body}', '"Las 5 versiones bloquean el 100% de los rayos UV (UV400). Cuatro son categoría 3; la MBLK-046/LBS59, de lente celeste clara, es categoría 2, para sol moderado. Si dudás cuál te conviene, escribinos por WhatsApp y te asesoramos."'::jsonb),
  updated_at = now()
WHERE slug = 'vulk-the-trial';

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES ((SELECT id FROM public.products WHERE slug='vulk-the-trial'), '125724',
  '{"frame_color":"negro-mate","lens_color":"celeste","model_code":"MBLK-046/LBS59","polarized":false,"lens_category":2}'::jsonb,
  8732340, 3, true, 5, 'MLA4376665196', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, sort_order=EXCLUDED.sort_order, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

UPDATE public.product_images SET sort_order = 99, updated_at = now()
WHERE product_id = (SELECT id FROM public.products WHERE slug='vulk-the-trial') AND storage_path = 'vulk-the-trial/medidas.webp';

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='vulk-the-trial'), (SELECT id FROM public.product_variants WHERE sku='125724'),
   'vulk-the-trial/perfil-lbs59.jpg', 'Lentes de sol Vulk The Trial aviador doble puente unisex vista lateral, negro mate con patillas peltre y lente celeste', 2000, 1333, 8, false),
  ((SELECT id FROM public.products WHERE slug='vulk-the-trial'), (SELECT id FROM public.product_variants WHERE sku='125724'),
   'vulk-the-trial/frente-lbs59.jpg', 'Lentes de sol Vulk The Trial aviador doble puente unisex vista frontal, negro mate con patillas peltre y lente celeste', 2000, 1333, 9, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

COMMIT;
