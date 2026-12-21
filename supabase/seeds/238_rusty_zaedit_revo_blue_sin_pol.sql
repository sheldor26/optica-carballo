-- ============================================
-- Seed 238: Rusty Zaedit SOL — 4ª variante: MBLK / REVO BLUE SIN polarizar, con antirreflejo en la cara interna (127064)
-- Fecha: 2026-12-21
-- ============================================
-- ML verificado por API (2026-12-21): MLA2421394951 (tradicional simple, variation_code NULL), $90.998 → 9099800c,
-- stock 3, catalog_listing=false, user_product MLAU6468029844 (no se guarda: no hay columna). SKU 127064,
-- "Con lente polarizada: No", tratamiento "Espejada / UV400 / Antirreflex", sin GTIN (ML: "Otra razón").
-- Publicada por Juan como publicación NUEVA, aparte de la REVO BLUE polarizada (MLA1564461732).
--
-- Armazón y medidas iguales al resto del modelo (59-19-135, alto 50, ancho 146, 23,2 g): no se tocan.
-- Antirreflejo en la cara interna = dato del founder, frase validada por optical-expert: "en la cara interna",
-- sin cifras ni "elimina reflejos".
--
-- 📸 Fotos del kit `pnpm placas` (sello POLARIZED borrado y logo "R" de Rusty repuesto, edición autorizada por
-- Juan), subidas con `pnpm fotos:subir --solo perfil,frente --sufijo "-revo-blue-sin-pol"`, 2000×1333, HTTP 200.
-- medidas.jpg ya existe y se comparte.
--
-- Producto MIXTO (3 polarizadas + 1 no): a nivel producto `lens_treatment` pasa a ["uv400"] (criterio del repo:
-- Guardian seed 102, And Now seed 69); la polarización vive en `polarized` de cada variante.
-- model_code SIN la palabra POL suelta: `isPolarizedVariant` matchea /\bPOL\b/i.
-- NO se vuelve a correr el seed 38 (tiene precios de junio): acá sólo variante, imágenes y UPDATE puntual.
-- ============================================

BEGIN;

INSERT INTO public.product_variants (product_id, sku, attributes, price_cents, stock_qty, is_active, sort_order, mercadolibre_item_id, mercadolibre_variation_code)
VALUES
  ((SELECT id FROM public.products WHERE slug='rusty-zaedit'), '127064',
   '{"frame_color":"negro-mate","lens_color":"azul-espejado","model_code":"MBLK / REVO BLUE sin polarizar","polarized":false}'::jsonb,
   9099800, 3, true, 4, 'MLA2421394951', NULL)
ON CONFLICT (sku) DO UPDATE SET
  product_id=EXCLUDED.product_id, attributes=EXCLUDED.attributes, price_cents=EXCLUDED.price_cents,
  stock_qty=EXCLUDED.stock_qty, mercadolibre_item_id=EXCLUDED.mercadolibre_item_id,
  mercadolibre_variation_code=EXCLUDED.mercadolibre_variation_code, updated_at=now();

INSERT INTO public.product_images (product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary)
VALUES
  ((SELECT id FROM public.products WHERE slug='rusty-zaedit'), (SELECT id FROM public.product_variants WHERE sku='127064'),
   'rusty-zaedit/perfil-revo-blue-sin-pol.jpg',
   'Rusty Zaedit wayfarer vista lateral 3/4, armazón negro mate G-Flex con detalles azules en las patillas y lente espejada azul sin polarizar', 2000, 1333, 6, false),
  ((SELECT id FROM public.products WHERE slug='rusty-zaedit'), (SELECT id FROM public.product_variants WHERE sku='127064'),
   'rusty-zaedit/frente-revo-blue-sin-pol.jpg',
   'Rusty Zaedit wayfarer vista frontal, armazón negro mate con lente espejada azul sin polarizar', 2000, 1333, 7, false)
ON CONFLICT (product_id, storage_path) DO UPDATE SET
  variant_id=EXCLUDED.variant_id, alt_text=EXCLUDED.alt_text, width=EXCLUDED.width, height=EXCLUDED.height,
  sort_order=EXCLUDED.sort_order, is_primary=EXCLUDED.is_primary, updated_at=now();

-- Producto: copy mixto (ya no "las 3 variantes son polarizadas"), meta, callout y lens_treatment sin "polarized".
UPDATE public.products SET
  short_description = 'Anteojos de sol wayfarer unisex con frente y patillas en G-Flex (23,2 g) y lentes de policarbonato UV400. Con lente polarizado (gris, degradé o azul espejado) o azul espejado sin polarizar.',
  description = E'Los Rusty Zaedit son anteojos de sol con la silueta wayfarer clásica, unisex y súper versátil: funcionan para manejar, la playa, la ciudad o cualquier salida al aire libre, y combinan tanto con un look casual como con uno más arreglado.\n\nEl frente y las patillas están hechos en G-Flex, el material que usa Rusty en sus armazones. Con solo 23,2 gramos son livianos y cómodos para usar todo el día.\n\nLas lentes son de policarbonato, un material liviano y resistente a impactos, con protección UV400 que filtra el 100% de los rayos UVA y UVB. Tres de las variantes tienen lente polarizado, que reduce los reflejos del asfalto, el agua, los capots y los vidrios: se nota mucho al manejar de día y en la playa. La cuarta, la REVO BLUE sin polarizar, lleva lente espejada azul con antirreflejo en la cara interna y no es polarizada.\n\nDisponible en 4 variantes (tres polarizadas y una sin polarizar):\n\n• MBLK / S10 POL (SKU 127063):\nNegro mate con lentes gris oscuro polarizadas. La opción más clásica y sobria.\n\n• SBLK / DRT03 (SKU 127060):\nNegro brillo con lentes gris oscuro degradé polarizadas. El degradé aclara la parte de abajo del lente, un look más relajado.\n\n• MBLK / REVO BLUE polarizada (SKU 127062):\nNegro mate con lentes azul espejado (revo) polarizadas. La más llamativa de las polarizadas.\n\n• MBLK / REVO BLUE sin polarizar (SKU 127064):\nNegro mate con detalles azules en las patillas y lente espejada azul, de policarbonato con filtro UV400 y antirreflejo en la cara interna. No es polarizada.\n\nIncluye estuche original Rusty y franela de microfibra. Garantía oficial 1 año del fabricante contra defectos.',
  meta_title = 'Anteojos de Sol Rusty Zaedit Wayfarer | Óptica Carballo',
  meta_description = 'Anteojos de sol Rusty Zaedit wayfarer unisex en G-Flex, 23,2 g. Con lente polarizado o espejado azul sin polarizar. Stock real y envíos a todo el país.',
  attributes = jsonb_set(
    jsonb_set(
      jsonb_set(attributes, '{lens_treatment}', '["uv400"]'::jsonb),
      '{callouts,1}',
      '{"type":"warning","position":"middle","title":"Hay dos azul espejado: una es polarizada y la otra no","body":"Las variantes S10 (gris), DRT03 (degradé) y REVO BLUE polarizada tienen lente polarizado. La MBLK / REVO BLUE sin polarizar (SKU 127064) tiene lente espejada azul con antirreflejo en la cara interna y no es polarizada. En el listado de variantes, las polarizadas aparecen marcadas."}'::jsonb
    ),
    '{imported_from,item_ids}',
    CASE WHEN (attributes->'imported_from'->'item_ids') ? 'MLA2421394951'
         THEN attributes->'imported_from'->'item_ids'
         ELSE (attributes->'imported_from'->'item_ids') || '["MLA2421394951"]'::jsonb END
  ),
  updated_at = now()
WHERE slug='rusty-zaedit';

-- Orden de la galería: perfil y frente de la variante nueva (6 y 7) antes del esquema de medidas, que pasa a 8
-- (con sort 7 y 8 la galería de esta variante arrancaba con las medidas, no con el perfil).
UPDATE public.product_images i SET sort_order = CASE i.storage_path
    WHEN 'rusty-zaedit/perfil-revo-blue-sin-pol.jpg' THEN 6
    WHEN 'rusty-zaedit/frente-revo-blue-sin-pol.jpg' THEN 7
    WHEN 'rusty-zaedit/medidas.jpg' THEN 8 END, updated_at = now()
FROM public.products p
WHERE p.id = i.product_id AND p.slug = 'rusty-zaedit'
  AND i.storage_path IN ('rusty-zaedit/perfil-revo-blue-sin-pol.jpg','rusty-zaedit/frente-revo-blue-sin-pol.jpg','rusty-zaedit/medidas.jpg');

COMMIT;
