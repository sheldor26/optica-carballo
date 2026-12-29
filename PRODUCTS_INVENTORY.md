# Óptica Carballo — Products Inventory

## Qué es este archivo

Tracker en tiempo real de **qué productos están cargados en el sitio, qué falta cargar, y el progreso por marca y categoría**. Permite a cualquier sesión de trabajo saber el estado del catálogo sin necesidad de querir la DB.

## Estructura

Por cada marca/categoría, trackeamos:
- Cantidad de productos cargados
- Cantidad con stock activo
- Cantidad con imágenes completas
- Cantidad con SEO completo (meta tags + structured data)
- Estado general

## Estados

- ✅ **Completo**: cargado con imágenes + SEO + stock confirmado
- 🟡 **Parcial**: cargado pero falta info (imágenes / SEO / stock)
- 🔴 **No cargado**: marca planificada pero sin productos
- ⏸️ **En pausa**: postergado hasta nueva decisión

---

# Resumen general

**Estado**: 🔴 Catálogo vacío — pre-launch.

**Totales actuales**:
- Marcas activas: 0
- Productos cargados: 0
- Productos con stock: 0
- Imágenes subidas: 0

**Targets pre-launch**:
- 8 marcas argentinas con al menos 5 productos cada una (40 productos mínimo)
- 4-6 marcas internacionales con productos top (20-30 productos)
- 4 marcas de lentes de contacto con líneas principales (16-20 SKUs base, expandido por receta)
- Total target: 80-100 productos visibles al lanzamiento

---

# Por categoría

## Anteojos de Sol

### Marcas Argentinas

| Marca | Productos cargados | Con stock | Con imágenes | Con SEO | Estado |
|-------|-------------------|-----------|--------------|---------|--------|
| Rusty: Bruice RECETA (aviador doble puente unisex, 3 var) | 1 | 3 (stock 8) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 94, 2026-08-25). **RECETA** aviador doble puente UNISEX, G-Flex frente y patillas, bisagras metálicas, 23 g. MBLK 957000 (negro mate, stock 4, primary) y CRY 957001 (transparente cristal, stock 0), $84.932 c/u, item multi-variación MLA1476793113 con `variation_code` real. **⚠️ La publicación de ML dice "bluecut" y es FALSO**: el founder lo desmintió, los cristales son de demostración. Va como callout `warning` arriba de todo, junto con que un armazón de receta no lleva UV400 ni polarizado. Verificado en producción: 0 apariciones de UV400/bluecut/categoría 3. **NO** se cargan `lens_material`, `lens_treatment` ni `lens_category` (convención receta, seed 84); sí `lens_compatibility` y `hinge_system`. **Slug `rusty-bruice-receta` obligatorio y exacto**: el cross-link sol↔receta lo arma `fetchCompanionModality()` por convención de nombre — verificado en las dos direcciones. **SEO**: branded, NO `anteojos aviador` (590) que ya es de Rusty The Take receta, el otro aviador del cluster. La placa MEDIDAS fw23 del fabricante dice 56-18-140, confirmación independiente del puente 18. 4 fotos en 92% con scale 1.00, sin overrides. |
| Rusty: Bruice SOL (aviador doble puente unisex, 4 var, 2 polarizadas) | 1 | 4 (stock 5) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 93, 2026-08-25). Aviador doble puente UNISEX, G-Flex, policarbonato UV400 cat 3, **23 g — el más liviano del cluster**. **2 colorways**: MBLK/ORANGE SKU 957006 (negro mate / naranja, primary, MLA1904009956, stock 2) y MDEMI HD-GG47 SKU 968190 (carey mate con patillas negras / verde degradé, stock 3, **publicación propia MLA2035140957**, creada el mismo día — separada de la de la naranja porque la cuenta está en el modelo User Products, donde el título lo arma ML y el de la naranja está congelado por sus 60 ventas nombrando un solo color). $84.354 las dos. **⚠️ NINGUNA POLARIZA** pese al meta genérico del fabricante: las colorways polarizadas del Bruice llevan POL en el código (957005, 957004) y tienen SKU aparte → excluido de `/anteojos-de-sol/polarizados`, verificado en producción. **⚠️ El puente es 18, no 16**: se cargó 16 y se corrigió el mismo día — el grabado del armazón estaba gastado y el 8 parecía un 6; lo destapó mirar la placa vieja de ML antes de reemplazarla. Placa regenerada como `medidas-18mm.jpg` (nombre nuevo por el cache de 31 días). **⚠️ Sin claim de "terapia del sueño"** (lente cat 3, la evidencia de blue-blocking habla de lente clara). `gender=unisex` del `GENDER` de la publicación de ML. **SEO+catalog-loader** (norma; primaria branded `anteojos de sol rusty bruice`; el valor real es que `/anteojos-de-sol/aviador` pasa a 4 productos). Fotos de `pnpm placas` (2000×1333) subidas con `pnpm fotos:subir`, una placa de medidas compartida (mismas medidas). **Sin scale override**: las 4 fotos en 92% con 1.00. Las 6 fotos de MLA1904009956 se reemplazaron por el set azul con `pnpm ml:fotos` (item sigue active, 60 ventas). La MDEMI se publicó aparte (MLA2035140957, activa, 3 unidades, 6 placas): pozos de stock verificados independientes (3 y 2) y la de 60 ventas intacta. **2026-08-25, 2ª tanda**: entraron las 2 POLARIZADAS en stock 0 — MBLK/SG91 POL 957005 (negro mate / gris degradé) y STEELBLUE/S10 POL 957004 (azul acero translúcido / gris oscuro), **$96.251** (el polarizado vale más), las dos colgadas del item multi-variación MLA1897188728 con `variation_code` real (184579332651 / 184579332649). Con esto el Bruice entra a `/anteojos-de-sol/polarizados`, donde la card muestra sólo el subconjunto polarizado: "Polarizado · Sin stock · 2 colores". Copy reescrito a 4 colorways. 8 fotos en 92% con scale 1.00, sin overrides. |
| Rusty: Yeah SOL (aviador doble puente unisex, 4 var, 3 polarizadas) | 1 | 4 (stock 7) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 92, 2026-08-04). Fila agregada 2026-08-25 — el seed estaba aplicado pero el producto no figuraba acá. Aviador doble puente UNISEX, full ACETATO BIO-BASED (diferenciador vs el resto del cluster, que es G-Flex), policarbonato cat 3, 32,9 g. **Estructura MIXTA de variantes, primer precedente del catálogo**: C1 1194370 + C2 1194371 comparten MLA2819011214 con `variation_code` distinto; C3 1194372 tiene MLA2819024290 con `variation_code` NULL. $133.965 c/u. **2/3 polarizadas → NO se afirma "Polarizado" en title/H1.** ⚠️ Los 2 links de ML del founder tenían las etiquetas de color cruzadas; se desambiguó con `attribute_combinations` de la API. Scale 1.2/1.0 provisional. |
| Rusty: PRO 30 RECETA (cuadrado hombre, 4 var) | 1 | 4 (stock 8) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 90, 2026-08-01). **RECETA** cuadrado HOMBRE, G-Flex + alma de metal en patilla + terminales de goma, 22,9g, garantía 1 año. Variante única LIGHT GREY (gris transparente/terminales azules) SKU 126411 MLA1939580597, $95.399, stock 3. ⚠️ Duplicado en ML (MLA3709808184) NO usado. **NO bluecut**. **SEO+catalog-loader** (norma; primaria `anteojos transparentes hombre` 260 — carril libre vs Spell/Invig; cross-link ↔Spell/Zinz/Peating). Fotos en `Rusty-PRO30-receta/` (bucket con mayúsculas). Scale 1.1/1.0. |
| Rusty: Peating Optics RECETA (cuadrado unisex carey, 2 var) | 1 | 2 (stock 4) | 5 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 84, 2026-07-14). Cuadrado unisex carey, G-Flex, 18,9g, bisagras metálicas. SDEMI brillo 129251 (primary) / MDEMI mate 129254, $79.790 c/u. NO bluecut. SEO primaria `anteojos carey` (carril libre). Cross-link → rusty-peating (sol) visible. |
| Rusty: Peating SOL (cuadrado unisex, 2 var polarizadas) | 1 | 2 (stock 3) | 5 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 85, 2026-07-14). Cuadrado unisex negro, G-Flex, 18,9g, AMBAS polarizadas. MBLK/S10 960100 (primary) / SBLK/DRT03 960103, $82.127/$81.798. name "Rusty Peating" (sin forma, carril de Zinz). Cross-link → rusty-peating-receta visible. |
| Vulk: Dieven Unisex RECETA (rectangular unisex, 3 var) | 1 | 3 (stock 6) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 86, 2026-07-14). Rectangular bordes anchos unisex, G-Flex, 28,5g, bisagras plásticas reforzadas. MBLK 116080 (primary) / SBLK 116083 / L.ROSE 116090, $75.590 c/u. Primer rectangular Vulk receta. NO bluecut. Cross-link → vulk-dieven (sol) visible. |
| Vulk: Dieven SOL (rectangular unisex, 3 var, 2 polarizadas) | 1 | 3 (stock 17) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 87, 2026-07-14). Rectangular unisex, mismo armazón que receta (forma resuelta vs "Cuadrado" del título ML). MBLK/S10 GREY POL 116085 (primary, pol) / SBLK/SG91 POL 116089 (pol) / ROSE/BROWN-GREEN 116087 (polarización no confirmada, sin afirmar). name "Vulk Dieven". Cross-link → vulk-dieven-receta visible. |
| Vulk: Kirt RECETA (redondo unisex metal, 2 var) | 1 | 2 (stock 4) | 5 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 83, 2026-07-07). **RECETA** redondo UNISEX metal, liviano 17,5g, medium, patillas Monel + bisagras integradas. **2 MLAs separados** (var_code NULL): LG dorado 128870 MLA3572693800 (primary); MDB cobre 128871 MLA3572693798. $74.990 c/u, stock 2. SKUs del founder. `frame_shape="redondo"`. Medidas 138/42×45/22/140. **NO bluecut**. **SEO+catalog-loader** (norma; primaria `anteojos de metal` 210 — diferencia de My Crew G-Flex; cross-link ↔Ther). Fotos 900×442, scale 1.1/1.0. ⬜ Founder reverifica scale en grid. |
| Rusty: Invig RECETA (rectangular hombre metal, 3 var) | 1 | 3 (stock 6) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 82, 2026-07-07). **RECETA** rectangular HOMBRE metal, ultra liviano 14,7g, bisagra acero inox. **3 MLAs separados** (var_code NULL): C2 negro mate 840071 MLA1878532277 (primary); C1 marrón 840070 MLA1878532279; C3 gris oscuro 840072 MLA1878519921. $72.999 c/u, stock 2. SKUs del founder. `frame_shape="rectangular"`. Medidas 144/54×41/19/140. **NO bluecut**. **SEO+catalog-loader** (norma; primaria `anteojos rusty hombre` 390, único rectangular masculino; cross-link ↔Ther/R-CY02/Woxi). ⬜ Founder: subir 7 fotos a `rusty-invig-receta/` (vacío) + confirmar colores C1 BLUE/C3 PLATEADO vs ML marrón/gris + hero C2. Scale 1.1/1.0 provisional al subir. |
| Vulk: Strewn RECETA (cuadrado femenino transparente, 3 var) | 1 | 3 (stock 6) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 81, 2026-07-07). **RECETA** cuadrado FEMENINO small, G-Flex + bisagras flexo, lentes demo, 17,8g. **3 MLAs separados** (var_code NULL): MBLK negro mate MLA1878507183 (primary); CRY transparente MLA1878518671; M.ROSE rosa transp. MLA1878507185. $80.190 c/u, stock 2. **SKU reales** (founder 2026-07-07): MBLK 113140 / CRY 113145 / M.ROSE 113143 (UPDATE por item_id). `frame_shape="cuadrado"`. Medidas 134/50×45/18/145. **SEO+catalog-loader** (norma; primaria `anteojos transparentes mujer` 390, NO forma → anti-canib. vs Katleen que es el carril cuadrados-mujer; cross-link Strewn↔Katleen). Fotos bucket `vulk-strewn-receta/` (founder renombró la carpeta mid-carga). Scale **2 familias**: MBLK/MROSE 1.1/1.0 (900×442); CRY 1.2/1.05 (5365×3577). ⬜ Founder: 3 SKUs reales + reverificar scale CRY en grid. |
| Vulk: Nova (ovalado sol mujer, 3 var) | 1 | 3 (stock 15) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 80, 2026-07-07). **SOL OVALADO MUJER** talle large, metal dorado + patillas metal/terminal acetato, policarbonato **POLARIZADA** UV400 cat 3, 35,8g. **1 MLA multivariante** (MLA2197866182, var_id poblado). **3/3 POL** → afirma "Polarizados" + /polarizados. C1 POL 968320 var 189163990683 (primary, dorado/carey lente marrón); C2 POL 968321 var 189163990685 (dorado verde); C3 POL 968322 var 204932326043 (dorado marrón degradé). **$128.299 igual las 3, stock 5 c/u**. SKU del founder (no en ML). `frame_shape="ovalado"` — **1er ovalado del grid SOL**; fix `frameShapeToSpanish` (faltaba key `ovalado`, arregla también Clems). Medidas 144/55×41/19/145 (medidas.png). **SEO+catalog-loader** (norma; primaria marca `lentes de sol vulk` 1.300 + mujer/polarizados/metal; NO hay faceta ovalados). Fotos nombres CRUDOS verbatim (HTTP 200). Scale **1.1/1.0 PROVISIONAL** (900×442, punto medio Raven/Terdey). ⬜ Founder reverifica scale en grid tras deploy (regla 15). |
| Rusty | 3 | 3 | 1 | 3 | 🟡 |
| Rusty: Yau (deportivo 2-en-1) | 1 | 1 | 1 | 1 | ✅ Live (seed 10/13/15) |
| Rusty: Feeled MBLK TENNIS | 1 | 1 | pendiente founder | 1 | 🟡 Seed 23 listo, esperando fotos en bucket |
| Rusty: Dearly (cuadrado femenino, 3 variantes) | 1 | 3 variantes | pendiente founder | 1 | 🟡 Seed 24 listo, esperando 9 TODOs (precio/stock/var_code) + 7 fotos en bucket |
| Rusty: Jackie 23 (ovalado mujer semi envolvente, 3 variantes) | 1 | 3 (stock 4/2/9) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 240, 2026-12-23). 2 negras polarizadas + 1 marrón degradé. G-Flex, 59-12-130, alto 55, ancho 142. Falta peso. |
| Vulk: Pretend (rectangular unisex, 2 variantes) | 1 | 2 (stock 3/3) | 5 | 1 | ✅ Aplicado MCP (seed 241, 2026-12-24). 2 polarizadas, cat 3, G-Flex, 51-18-145, alto 44, ancho 133. Publicadas en ML por API con Flex. |
| Vulk: The Trial celeste (5ª variante de sol) | 0 | 1 (stock 3) | 2 | 1 | ✅ Seed 242, 2026-12-24. MBLK-046/LBS59, SKU 125724, cat 2, sin polarizar. ML `MLA4376665196` por API con Flex, título 60/60. ⏳ En revisión de marca en ML. |
| Rusty: Valley (rectangular hombre deportivo, 3 variantes) | 1 | 3 (stock 3; las 2 polarizadas en 0) | 8 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 239, 2026-12-22). 2 pol (110200, 110201) + fotocromático 110204 (MLA4370556074, publicado por API, $124.457). G-Flex, banda deportiva, 22 g. |
| Rusty: Zaedit (wayfarer unisex, 4 variantes) | 1 | 4 (stock 15; 127062 en 0) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 38 + 238, 2026-12-21). 3 pol (S10, DRT03, REVO BLUE) + **REVO BLUE sin polarizar 127064** (MLA2421394951, $90.998, stock 3, antirreflejo en la cara interna, fotos con sello borrado y logo R). Producto mixto → `lens_treatment ["uv400"]`. Founder: chequear grid/scale de la 4ª. |
| Vulk: 53&3 Marky Ramone (aviador, edición especial, 5 variantes) | 1 | 5 (stock 12; 2 con stock) | 12 (pendiente bucket) | 1 | ✅ Aplicado MCP (seed 39). Las 5 polarizadas → /vulk/polarizados. Estuche tributo custom. Founder: subir fotos + chequear grid. |
| Rusty: Beason (cat eye femenino, 4 variantes) | 1 | 4 (stock 19) | 10 (HTTP 200, todas las variantes con foto) | 1 | ✅ Aplicado MCP (seed 44). Ninguna pol → `lens_treatment ["uv400"]`. gender=female, cat_eye, 26,2g. Primary=L.PINK perfil. Completo. Founder: chequear grid. |
| Rusty: Vorez (cuadrado femenino, 2 variantes) | 1 | 2 (stock 5; 1 con stock) | 5 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 45). 1 pol (SBLK) → `lens_treatment ["uv400"]`. gender=female, cuadrado, 25,5g. Primary=M.ROSE perfil. Founder: chequear grid. |
| Rusty: Gresent (aviador doble puente, unisex, 4 variantes) | 1 | 4 (stock 15) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 49). Multi-variante, ninguna pol → `lens_treatment ["uv400"]`. Apto receta, aviador doble puente, 38,4g. Primary=SDEMI carey. Medidas confirmadas (imagen 138/60/14). Founder: chequear grid. |
| Vulk: Way Back (wayfarer, unisex, 4 variantes) | 1 | 4 (stock 9; 3 con stock) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 50). 3 de 4 pol → entra a /polarizados. G-Flex + bisagras metálicas Flex. Primary=SBLK. Shape wayfarer (confirmado founder). Peso 26g (2026-06-04). Founder: chequear grid. |
| Rusty: Opposit RECETA (wayfarer femenino, 3 var) | 1 | 3 (stock 4; 2 con stock) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 60, 2026-06-11). **Categoría receta**. Wayfarer femenino, frente G-Flex + patillas de metal con terminales de acetato hechas a mano, 24,3g, 147/53×47/17/140 (medidas de la foto). **SEO por seo-strategist** (slug/meta/keywords; Ubersuggest quedó pendiente). 3 colores SKU distintos: MDEMI-068 carey mate (primary), SBLK-068 negro brillo, 385-202 violeta transparente. model_code OPTICAL. Precio/stock/var_id de ML. Scale 1.15/1.0 (pendiente visual). |
| Rusty: R-CY 02 RECETA (rectangular eco, 5 var) | 1 | 5 (stock 5; 3 con stock) | 11 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 59, 2026-06-11). **Categoría receta**. Rectangular, ECOLÓGICO/reciclado, ultra liviano 11,3g, bisagras metálicas, unisex. 140/54×38/18/135. Precio/stock/var_id traídos de la API ML (`scripts/ml-item.ts`). 5 colores: MBLK (primary), SBLK (reusa fotos MBLK), STEEL BLUE, SBLUE, LGREY. SKU `960186-COLOR` (el 960186 venía repetido; sku es UNIQUE). frame_material omitido (eco en descripción+callout). Scale 1.15/1.0 (pendiente chequeo visual founder). |
| Rusty: Clevel Optics RECETA (rectangular bordes gruesos acetato unisex, 2 var) | 1 | 2 (stock 5) | 5 (bucket) | 1 | ✅ Aplicado MCP (seed 172, 2026-10-14). **Categoría receta**. Acetato, bisagras acero inoxidable sin flex, 24,7 g, 53-18-145, alto total 46. 2 items simples de ML (C1 MLA2190217439, C2 MLA2190227885). Lente demo "según el fabricante" con Blue Cut. Pendiente founder: hueco del cristal, Blue Cut real, estuche y franela. |
| Rusty: Blica Optics RECETA (redondo G-Flex unisex talle chico, 2 var) | 1 | 2 (stock 6) | 5 (bucket) | 1 | ✅ Aplicado MCP (seed 174, 2026-10-14). **Categoría receta**. G-Flex, bisagras metálicas con sistema flex, 23,2 g, 48-20-135 (founder). 2 items simples de ML (SBLK MLA2191886987, SAND MLA4075804040). Sin Blue Cut en el sitio. Pendiente founder: probar patilla flex, medir hueco del cristal. |
| Rusty: Arms Optics RECETA (rectangular G-Flex unisex, 4 var) | 1 | 4 (stock 10) | 8 (bucket) | 1 | ✅ Aplicado MCP (seed 175, 2026-10-14). **Categoría receta**. G-Flex, bisagras metálicas con sistema flex, 23,2 g, 51-20-145 (founder), sólo monofocal/bifocal. 1 publicación multivariante de ML (MLA2015405558, 4 var_id reales). MBLUE sólo perfil. Pendiente founder: descripción vieja en ML, foto de frente MBLUE, hueco del cristal, patilla flex. |
| Rusty: Burrout Optics RECETA (rectangular TR90 unisex, 2 var) | 1 | 2 (stock 7) | 6 (bucket) | 1 | ✅ Aplicado MCP (seed 177, 2026-10-14). C2 negro mate/detalles rojos SKU 958241 `MLA1675670339` y C4 azul mate/detalles negros SKU 958242 `MLA4075825140` (items simples), poliamida TR90 (Grilamid), 16,8 g, 142/55/39/16/143, sólo monofocal y bifocal, sin Blue Cut. PDP: verificar tras el deploy del commit. |
| Rusty: Midwest Optics RECETA (rectangular TR90 unisex, 3 var) | 1 | 3 (stock 8) | 8 (bucket) | 1 | ✅ Aplicado MCP (seed 178, 2026-10-14). C1 negro mate/azul oscuro SKU 958220 `MLA1675773841`, C2 negro mate/rojo SKU 958221 `MLA4075876622`, C3 transparente/negro SKU 958222 `MLA4075876624` (items simples), poliamida TR90 (Grilamid), 18,2 g, 142/55/42/16/143, monofocal + bifocal + progresivo (decisión del founder, texto prudente), lentes demo estándar sin filtro. PDP: verificar tras el deploy del commit. |
| Rusty: Penc Optics RECETA (cuadrado redondeado G-Flex unisex, 3 var) | 1 | 3 (stock 8) | 6 (bucket) | 1 | ✅ Aplicado MCP (seed 179, 2026-10-15). MBLK negro mate SKU 957010, MBLUE azul mate 957011, SBLK negro brillo 957012, multivariante `MLA1388505877` (3 var_id reales), G-Flex, 20,8 g, 140/47/47/17/134 (las del founder, no las de Rusty 48-23-135), monofocal + bifocal + progresivo (texto prudente), lentes demo estándar sin filtro. SBLK sin foto de perfil (pendiente). PDP: verificar tras el deploy del commit. |
| Rusty: Tuniti Optics RECETA (cat eye acetato femenino, 3 var) | 1 | 3 (stock 3) | 7 (bucket) | 1 | ✅ Aplicado MCP (seed 180, 2026-10-15). C1 violeta/turquesa SKU 960690, C2 azul tonos rosa y salmón 960691, C3 transparente rojo y verde 960692 (stock 0), multivariante `MLA2819287108` (3 var_id reales), acetato, bisagras de acero inoxidable sin flex, 24,4 g (peso medio: no se dice "liviano"), 137/53/49/16/145, monofocal + bifocal + progresivo (texto prudente). Lentes demo con Blue Cut (sólo ML; el sitio no lo menciona). PDP: verificar tras el deploy del commit y noindex de `/anteojos-de-receta/rusty/cat-eye`. |
| Rusty: See Life SOL (cat eye redondeado femenino G-Flex polarizado, 4 var) | 1 | 4 (stock 31) | 9 (bucket) | 1 | ✅ Aplicado MCP (seed 181, 2026-10-19). SBLK/S10 958200, BROWN/DRT04 958201, SDEMI/G15 958202, L.ROSE/DRT25 958203 (SKU de la web de Rusty, a confirmar), multivariante `MLA2564403416` (4 var_id reales), polarizado 4/4, UV400, cat 3, policarbonato, 58-18-135/141/54 (las del founder), 25,4 g (peso medio: no se dice "liviano"). Scale sin override: verificar con `auditar:encuadre`. PDP: verificar tras el deploy del commit. |
| Rusty: Exile SOL (envolvente deportivo unisex G-Flex, 4 var: 2 pol + 2 no pol con antirreflex) | 1 | 4 (stock 8) | 9 (bucket) | 1 | ✅ Aplicado MCP (seed 184, 2026-10-19). POL: SKU 100045 MBLK / 100044 SBLK en `MLA1584762450`; NO POL: SKU provisorios `EXILE-MBLK-S10`/`EXILE-SBLK-S10` en `MLA1584506290` (el founder no los tiene). UV400, cat 3, policarbonato (default), 137/67 sobre la curva/44/22/145, **no admite lentes graduadas**, sin peso. Fotos: las originales de Rusty sacadas de las publicaciones de ML (el modelo ya no está en la web de Rusty). PDP: verificar tras el deploy del commit + encuadre (grid de deportivos). |
| Rusty: The Javo SOL (envolvente unisex marrón brillo, G-Flex, 1 var, NO pol, antirreflex cara interna) | 1 | 1 (stock 3) | 3 (bucket, recreadas con agy) | 1 | ✅ Aplicado MCP (seed 185, 2026-10-20). SKU 10025 (SBH/CH74) en `MLA2217343809` ($90.890, item simple). Fotos = recreaciones, no del producto real. **2026-12-07 (seed 226):** segundo color SKU 10022 negro brillo / gris oscuro (`MLA4288480824`, stock 2): quedan 2 variantes (stock 5) y 5 fotos; las negras son recreaciones aprobadas por el founder. |
| Mormaii: Swap NG2 MAG receta (2 clips magnéticos, poliamida) | 1 | 4 | Col. 03 sumado | 1 | ✅ 2026-12-07 (seed 227): azul gris mate `MLA4288509400` ($154.990, stock 3). |
| Rusty: Blion SOL (cuadrado grande unisex, G-Flex, polarizado, UV400 cat 3) | 1 | 3 (stock 6) | 7 | 1 | ✅ 2026-12-09 (seed 230). 128880 `MLA1563835756`, 128881 `MLA2105606736`, 128882 `MLA4297827832`. |
| Vulk: Brocg RECETA (redondo unisex, G-Flex, bisagras metálicas con flex, 17,5 g, 4 colores) | 1 | 4 (stock 9) | 9 (HTTP 200) | 1 | ✅ 2026-12-14 (seed 231). 125800 MBLK `MLA2387251781` (primary), 125806 SDEMI-SBLK `MLA2387203297`, 125808 PRUSSIAN BLUE `MLA2387203299`, 125807 LAKE GREEN `MLA2387192081`; $104.698. Medidas 48-20-145, alto total 45, ancho 140 (founder). Fotos oficiales de Vulk; colores de Prussian Blue y Lake Green sin confirmar contra la unidad real. Sin GTIN. Escala sin override. |
| Vulk: Activist SOL (wayfarer unisex de acetato, polarizado, UV400; BIO-40 cat 3 y BIO-42 cat 1) | 1 | 2 (stock 4) | 5 (HTTP 200) | 1 | ✅ 2026-12-15 (seed 232). 107107 BIO-40 POL `MLA2297459093` (primary, stock 1, GTIN 7791709050337), 107108 BIO-42 `MLA2297413763` (stock 3, GTIN 7791709050313); $78.744. 49-23-140, alto total 46, ancho 143 (founder). `lens_category` sólo por variante (3 y 1). Escala perfil 1.15 / frente 1.1 (provisional). Sin peso. Ficha de ML del BIO-40 dice Grilamid y la del BIO-42 alto 3,8 cm: para corregir a mano. |
| Vulk: Cratur RECETA (cuadrado unisex, frente G-Flex, patillas de acero con terminal de goma, bisagra integrada; 17 g; 53-19-145, alto 49, ancho 144) | 1 | 4 (stock 9) | 9 (HTTP 200) | 1 | ✅ 2026-12-15 (seed 233). 113120 MBLK-GUN `MLA1896503994` (simple, NULL); 113122 MBLU-GUN / 113123 L.BLUE-MATT GOLD / 113121 CRY comparten `MLA1896405660` con variation_code `184573931225` / `184573931229` / `184573931227`. $90.570. Sin GTIN (el de ML no es válido). |
| Vulk: Banyin RECETA (rectangular unisex, G-Flex, bisagras metálicas con flex; 17,6 g; 52-19-150, alto 42, ancho 143) | 1 | 4 (stock 14) | 9 (HTTP 200) | 1 | ✅ 2026-12-15 (seed 234). 113010 Light S.BLUE-SBLK `MLA2014741578`, 113014 MBLK `MLA1896312936`, 113013 SBLK `MLA1896364418`, 113011 MBLUE `MLA2014678820` (todas items simples, NULL). $91.854. ⚠️ Falta el 5º color, GOLDENROD (113012, `MLA2014898440`, pausada, stock 0, $84.932): sin foto utilizable ni color real confirmado. Sin GTIN (repetidos en ML). |
| Vulk: While RECETA (redondo de metal, talle chico, bisagras metálicas sin flex, plaquetas; 15,2 g; 47-20-140, alto 41, ancho 127) | 1 | 3 (stock 9) | 7 (HTTP 200) | 1 | ✅ 2026-12-16 (seed 235). 840050 C1 `MLA4333912190`, 840052 C3 `MLA2397760353`, 840054 C5 `MLA2397760355` (items simples, NULL). $81.990. Sin GTIN. |
| Vulk: Let Di SOL (ovalado unisex, acetato, polarizado, UV400 cat 3) | 1 | 1 (stock 3) | 3 | 1 | ✅ 2026-12-09 (seed 229). 129205 `MLA4297874598`. |
| Rusty: Darlin SOL (cuadrado mujer, G-Flex, UV400 cat 3) | 1 | 3 (stock 7) | 7 | 1 | ✅ 2026-12-09 (seed 228). 960194 polarizado `MLA2415984998`, 960192 `MLA2425644716`, 960191 `MLA4297809512`. |
| Rusty: Darlin SOL, 4º color (negro brillo, gris degradé polarizado) | 0 | 1 (stock 2) | 2 (HTTP 200) | — | ✅ 2026-12-16 (seed 236). 960190 `MLA2397750231` (item simple, NULL), $101.039. |
| Vulk: Saints RECETA (cuadrado hombre, frente G-Flex, patillas de acero engomadas, bisagra integrada; 16,6 g; 55-18-145, alto 48, ancho 144) | 1 | 2 (stock 2) | 5 (HTTP 200) | 1 | ✅ 2026-12-16 (seed 237). 123130 `MLA2053277368` $104.331 stock 2 · 123134 `MLA2014157690` $89.678,85 stock 0 (items simples, NULL). Falta 123131 (sin publicar). |
| Rusty: Called SOL (wayfarer/rectangular clásico unisex, G-Flex, bisagra metálica con flex, 3 var: negro mate AR, azul oscuro mate espejada verde AR, negro brillo polarizada) | 1 | 3 (stock 7) | 7 (bucket, distribuidor) | 3 | ✅ Aplicado MCP (seed 186, 2026-10-20). SKU 128891/128894/128896 en `MLA1430094777`/`MLA1441302753`/`MLA2589224000` (simples). Admite graduadas. |
| Rusty: Society SOL (redondo unisex puente tipo llave, G-Flex, bisagra metálica con flex, 2 var: negro mate polarizada gris / negro mate espejada azul AR) | 1 | 2 (stock 11) | 5 (bucket, oficiales Rusty) | 2 | ✅ Aplicado MCP (seed 187, 2026-10-20). SKU 113114/113115 en `MLA1432066237`/`MLA1432092557` (simples). Graduación sin confirmar (FAQ oculta). |
| Rusty: Ther Optics RECETA (redondo metal, 3 var) | 1 | 3 (stock 126) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 75, 2026-06-15). **Categoría receta**. REDONDO de METAL unisex liviano 14,5g, patillas metal+terminales acetato, bisagra acero inox flex, lentes demo (mono/bi/multifocal). 3 colores mate items simples todos $74.990: M020 cobre 128172 stock 122 (primary), M036 violeta 128171 stock 2, M033 bordó 128173 stock 2. Link era catálogo MLAU → MLA reales por API search. `frame_shape="round"`, `frame_material="metal"`. Medidas 135/49×47/23/145. **SEO+catalog-loader** (norma; primaria `anteojos redondos`+carril metal; anti-canib. vs Misty receta acetato). Scale 1.0 (900×442). 7 fotos HTTP 200. |
| Rusty: Zinz (cuadrado unisex sol, 2 var polarizadas) | 1 | 2 (stock 14) | 5 (bucket) | 1 | ✅ Aplicado MCP (seed 79, 2026-06-30). **SOL** cuadrado unisex polarizado (hermano del receta). G-Flex frente+patillas + bisagras flex customizadas, policarbonato polarizada UV400 cat3, **25,7g**. **Multivariante** (1 MLA, var_id): 669K-SBLK/DRT23 POL 126807 $78.869,25 stock 10 (primary, gris transparente); MBLK/S10 POL 126805 stock 4 (negro brillo). **SKU los pasó el founder.** 2/2 pol → afirma "Polarizado" + /polarizados. `frame_shape="cuadrado"`. Medidas 137/51×42/20/145. **SEO+catalog-loader** (norma; primaria forma `lentes/anteojos de sol cuadrados`; anti-canib. vs cluster Rusty sol + vs Zinz receta). Scale 1.1/1.0 (669K 900×442 + MBLK 1200×589). 5 fotos en bucket. ⬜ reverificar grilla/scale post-ISR (regla 15). ⬜ recommended_face_shapes (BACKLOG). |
| Rusty: Zinz Optics RECETA (cuadrado unisex, 4 var) | 1 | 4 (stock 3) | 9 (bucket) | 1 | ✅ Aplicado MCP (seed 78, 2026-06-30). **Categoría receta**. CUADRADO unisex, frente+patillas G-Flex + bisagras metálicas flex, lentes demo, **25,7g**. 3 items simples: SBLK OPTICAL 126801 $79.790 stock 2 (primary, negro brillo); 669K-SBLK OPTICAL 126803 $82.745,69 stock 1 (gris oscuro/patillas negro brillo); MBLK OPTICAL 126800 $82.745,69 stock 1 (negro mate). **SKU 669K-SBLK+MBLK los pasó el founder** (no estaban en ML). `frame_shape="cuadrado"`. Medidas 137/51×42/20/145. **SEO+catalog-loader** (norma; primaria `anteojos/lentes cuadrados`; anti-canib. vs Spell receta cuadrado masculino + Katleen receta cuadrado femenino → Zinz = forma neutra unisex). Scale 1.1/1.0 (1200×589). 7 fotos en bucket. ⬜ reverificar grilla/scale post-ISR (regla 15). | **2026-10-19 (seed 182): 4ª variante 0096-SBLK OPTICAL SKU 126802 (frente azul brillo con patillas negro brillo), item simple `MLA4099872296` ($83.290, stock 2); texto corregido (sin "flexible"/"liviano"/"blue light"/plazos).**
| Rusty: The Take (aviador doble puente sol unisex, 1 var) | 1 | 1 (stock 3) | 3 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 77, 2026-06-29). **SOL** aviador doble puente unisex POLARIZADO. Frente G-Flex + bisagras flex, patillas ACETATO, policarbonato polarizada UV400 cat3, 18g. 1 var: MBLK/S10 POL 129234 $85.917 stock 3. `frame_shape="aviador"`. 1/1 pol → afirma "Polarizado" + /polarizados. Medidas 136/51×46/16/145. **SEO+catalog-loader** (norma; primaria forma aviador; anti-canib. vs Vulk The Trial sol + The Take receta). Scale 1.0. 3 fotos HTTP 200. Hermano del receta. |
| Rusty: The Take Optics RECETA (aviador unisex, 2 var) | 1 | 2 (stock 6) | 5 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 76, 2026-06-29). **Categoría receta**. Aviador unisex, G-Flex (frente+patillas) + bisagras flexo, lentes demo, 18g. 2 items simples $79.790 stock 3: MDEMI-MBLK OPTICAL 129230 (primary, carey mate/negro mate); L.ROSE OPTICAL 129233 (caramelo). model_code OPTICAL. Link catálogo MLAU → MLA por API. Medidas 136/51×46/16/145. **SEO+catalog-loader** (norma; primaria `anteojos recetados`, anti-canib. vs The Trial receta aviador doble puente). Scale 1.0 (900×442). 5 fotos HTTP 200. ⚠️ existe The Take sol aparte (129234) no cargado. |
| Rusty: Woxi Optics RECETA (rectangular pequeño, 3 var) | 1 | 3 (stock 6) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 74, 2026-06-15). **Categoría receta**. Rectangular PEQUEÑO liviano, G-Flex, **SOLO monofocal** (talle chico). 3 colores items simples, todos $87.890 stock 2: MBLK 111191 (primary), SBLK 111190, SBLKCL-SBLK 111194 (negro brillo/cristal). model_code OPTICAL. Link era catálogo MLAU → MLA reales por API search. Medidas 138/52×37/18/145. **SEO+catalog-loader** (norma; primaria `anteojos recetados`, anti-canib. vs R-CY 02 rectangular). Scale 1.15/1.0 PROVISIONAL. weight omitido → BACKLOG. 7 fotos HTTP 200. |
| Vulk: Bennie 51 (redondo sol unisex, 3 var) | 1 | 3 (stock 12) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP + fotos subidas (seed 73, 2026-06-14). **SOL REDONDO** unisex small, G-Flex + patillas metal flex/goma, policarbonato UV400 cat 3, 18,9g. **3 MLAs**. 1 POL → /polarizados. S10 POL 123600 $95.306 stock 3 (primary, gris pol); G.GREY 123609 $86.573 stock 2 (gris degradé→lens_color); GREEN 123760 $86.573 stock 7 (verde+AR interno→callout). `frame_shape="round"`. Medidas 135/51×37/18/140. **HONESTIDAD** 1/3 pol → title "Redondos". **SEO+catalog-loader** (norma; primaria marca Vulk + redondo; anti-canib. vs Blinded redondo). Scale **1.0 confirmado visual** (fotos 900×442 más anchas que el card → llenan; redondo small NO necesitó 1.15). 7 fotos HTTP 200. |
| Vulk: The Trial Optics RECETA (aviador doble puente unisex, 2 var) | 1 | 2 (stock 0; ambas paused, sincronizan) | 5 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 72, 2026-06-14). **Categoría receta** (hermano del sol). Aviador doble puente unisex, G-Flex + patillas Monel/acetato hecho a mano, lentes DEMO, 19,5g, large. Convención receta (solo lens_compatibility, sin lens_*; model_code OPTICAL; name "Optics"). 2 MLAs paused stock 0: 670-056 125721 $83.745 (primary, celeste translúcido + patillas metal); MBLK-046 125722 $83.736 (negro mate). `frame_shape="aviator"`. Medidas 147/50×49/15/150. **SEO+catalog-loader** (norma; primaria `anteojos recetados`+carril aviador). Scale 1.0 (mismo encuadre 900×442 que el sol). 5 fotos HTTP 200. Cross-link sol↔receta. |
| Vulk: The Trial (aviador doble puente sol unisex, 4 var) | 1 | 4 (stock 9; MDEMI en 0, pedido) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP + fotos subidas (seed 71, 2026-06-14). **SOL AVIADOR DOBLE PUENTE** unisex, G-Flex + patillas Monel/acetato hecho a mano, policarbonato UV400 cat 3, 19,5g, large. **3 MLAs + 1 sin MLA**. 2 POL → /polarizados. SBLK/S10 POL 125728 $86.082 stock 3 (primary); MBLK 053/S15 125725 $78.751 stock 3 (ANTIFOG, no pol); SBLK/ORANGE 125727 $74.243 stock 3 (lente naranja, no pol); MDEMI/UPG15 POL 968279 **sin MLA** stock 0 (carey verde G15, pedido; **⚠️ precio provisional = S10**, actualizar al alta en ML). `frame_shape="aviator"`. ANTIFOG → descripción/callout (no enum). Medidas 147/50×49/15/150 (foto). **HONESTIDAD** 2/4 pol → title "Unisex". **SEO+catalog-loader** (norma). Scale **1.0 confirmado visual** (fotos 900×442 más anchas que el card → ya llenan; 1.20 cropeaba, como Raven). 9 fotos HTTP 200. ⬜ Precio MDEMI provisional (BACKLOG). |
| Vulk: Raven (wayfarer sol unisex, 3 var) | 1 | 3 (stock 8) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP + fotos subidas (seed 70, 2026-06-14). **SOL WAYFARER** unisex (moda), G-Flex, policarbonato revo UV400 cat 3, 26g, medium. **3 MLAs separados**. 2 POL → /polarizados. SBLK/S10 POL 109142 $98.948 stock 5 (primary); MBLK/S10 POL 109148 $98.948 stock 2; MBLK/REVO BLUE 109149 $94.751 stock 1 (no pol, espejada azul+AR interior). `frame_shape="wayfarer"`. Medidas 140/55×46/15/142 (foto). **HONESTIDAD** 2/3 pol → title "Unisex" no "Polarizados". **SEO+catalog-loader** (norma). Scale **1.0 confirmado visual** (fotos 900×442 más anchas que el card → ya llenan; 1.15 cropeaba). 7 fotos HTTP 200. ⬜ Grilla/PDP en vivo tras ISR. |
| Rusty: And Now (envolvente deportivo sol, 3 var) | 1 | 3 (stock 19) | 4 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 69, 2026-06-13). **SOL ENVOLVENTE/deportivo** unisex, G-Flex, policarbonato UV400 cat 3. **3 MLAs separados**. 2 POL → /polarizados. SBLK/S10 POL 16118 $93.631 stock 8 (primary); MBLK/S10 POL 16122 $93.631 stock 6; REVO BLUE 1110 $89.630 stock 5 (no pol, espejada+AR interior). `frame_shape="envolvente"`+line deportiva (→/deportivos). **SOLO PERFIL** (1 img/variante). Medidas 140/64×39/18/108 (varilla corta⚠️). Scale 1.1. **SEO+catalog-loader** (norma). ⬜ Peso omitido (BACKLOG). |
| Rusty: Blinded (redondo unisex sol, 2 var) | 1 | 2 (stock 8; MDEMI en 0, reingresa) | 5 (HTTP 200) | 1 | ✅ Seed 68 APLICADO + CERRADO (2026-06-13, founder subió fotos). **SOL REDONDO** unisex liviano 22,7g, G-Flex, antirreflejo interior (las 2). **2 MLAs separados**. NINGUNA polarizada. MBLK/S10 129103 $73.661 stock 8 (primary); MDEMI-MBLK/BROWN 129105 $73.957 stock 0 (sin stock, REINGRESA — no discontinuada). `frame_shape="round"`. Medidas 130/48×43/22/145. **SEO+catalog-loader** (norma). Scale 1.15/1.0 (confirmado visual). ⬜ SKU 129105 aún asumido (founder escribió 29105, no corrigió). ⬜ Peso omitido (BACKLOG). |
| Vulk: The Sil (cuadrado unisex sol, 3 var) | 1 | 3 (stock 60) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 67, 2026-06-13). **SOL**, cuadrado UNISEX talle large, **Grilamid (tr-90)**, bisagras plásticas reforzadas, 28g. **3 MLAs separados**. **LAS 3 POL** → /polarizados. SBLK/S10 128303 $81.064 stock 25 (primary); MBLK/S10 128301 stock 18; MBLK/G15 128302 stock 17 (verde G15). Medidas 144/55×51/20/145 (foto). **SEO+catalog-loader** (norma). GALERIA naming: THESIL-=perfil, THE SIL-=frente. Scale 1.15/1.0. |
| Rusty: Patien Optics RECETA (wayfarer unisex, 2 var) | 1 | 2 (stock 1; 669K con stock) | 5 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 66, 2026-06-13). **RECETA** (versión receta del Patien de sol), wayfarer UNISEX, G-Flex, bisagras flexo metálicas, **23,6g**, lentes demo. **Multivariante** (1 MLA, var_id poblado). 669K-SBLK OPTICAL 126096 stock 1 (primary, translúcido); MBLK OPTICAL 126090 stock 0. $83.078. Medidas 140/49×40/21/145 (foto). Convención receta (solo lens_compatibility). **SEO+catalog-loader** (norma). Scale 1.1/1.0 (900×442). Carpeta `rusty-patien-receta/`. | **2026-10-19 (seed 183): 4ª variante MDEMI-MBLK SKU 126097 (frente carey mate con patillas negro mate), var `208013521815` de `MLA1388467447`; texto corregido (sin "flexible"/"liviano"/"blue light"/plazos); `lens_compatibility` monofocal+bifocal.**
| Vulk: Tour 81 RECETA (cuadrado unisex, 3 var) | 1 | 3 (stock 1; solo 315 con stock) | 7 (⚠️ fotos NO subidas aún) | 1 | 🟡 Seed 62 APLICADO MCP (2026-06-11) — **carga ABIERTA**: faltan las 7 fotos en `vulk-tour-81/` (founder sube) → recién ahí PDP con imágenes + verificación visual del scale. `/anteojos-de-receta/vulk/vulk-tour-81-receta`. Cuadrado UNISEX, G-Flex, bisagras flex, medium. `frame_shape='square'`. 140/50×47/21/138 (medidas de la FOTO; texto ML decía 139/40). Precio/stock/var_id de ML (`scripts/ml-item.ts`), 1 MLA (MLA1476831627), todas $83.443: MBLK 125890 stock 0 (primary), CRY 125892 stock 0, 315 125894 stock 1. model_code OPTICAL. **SEO+catalog-loader invocados** (norma). Scale 1.3/1.15 PROVISIONAL (precedente GALERIA My Crew). ⬜ Peso OMITIDO (ML no da → BACKLOG, founder pesa la 315). |
| Vulk: My Crew RECETA (redondo unisex, 4 var) | 1 | 4 (stock 11) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 61, 2026-06-11). **Categoría receta**. `/anteojos-de-receta/vulk/vulk-my-crew-receta`. Redondo/ovalado UNISEX, G-Flex frente+patillas, bisagras metálicas flex (en callout, no schema), 16g, medium. frame_shape `round` (no existe `oval` en el enum). 137/49×40/21/140 (medidas de la foto; texto ML decía varilla 145). Precio/stock/var_id de la API ML (`scripts/ml-item.ts`), 1 MLA (MLA1432179921). 4 colores SKU distintos: SBLK 125580 negro brillo (primary, stock 3), 669K 125583 gris transp. (4), MBLK 125584 negro mate (3), 388 125582 marrón transp. (1). model_code OPTICAL. **SEO+catalog-loader invocados** (norma founder). Scale perfil 1.3/frente 1.15 (comparado visual vs Opposit@1.15, fotos 2:1 → +scale). |
| Rusty: Patien (wayfarer unisex sol, 4 var) | 1 | 4 (stock 36; 669K en 0) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 65, 2026-06-13). **SOL**, wayfarer UNISEX, G-Flex, **bisagras metálicas flex**, policarbonato UV400 cat 3. **4 MLAs separados**. Precio/stock ML: SBLK/S15 126092 $73.661 stock 17 (primary, antirreflex); Revo Blue 126091 $79.373 stock 13 (espejada); MBLK/S10 POL 126099 $85.924 stock 6 (POL→/polarizados); 669K-SBLK/SG91 POL 126093 $86.011 stock 0 (POL, gris degradé, bicolor). **2/4 POL**. Medidas 140/49×40/21/145 (foto). **SEO+catalog-loader** (norma). Scale 1.2/1.05 (1200×589). ⬜ Peso omitido (BACKLOG). |
| Rusty: Terdey (wayfarer unisex sol, 4 var: 3 activas + azul desact.) | 1 | 4 (3 activas stock 38 + MBLUE desact. stock 6) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 64, 2026-06-13). **SOL**, wayfarer UNISEX, G-Flex, policarbonato UV400 cat 3. **4 MLAs separados** (items simples). 3 POL → /polarizados; **4ª MBLUE/Revo Blue 128824 DESACTIVADA** (founder confirma stock el martes; "no polarizados"). Precio/stock ML: SBLK/S10 128821 $77.375 stock 21 (primary); MBLK/S10 128820 $77.375 stock 16; Revo Red 128823 $82.380 stock 1 (espejada roja). Medidas 145/54×47/16/140 (foto). **SEO+catalog-loader** (norma). GALERIA=perfil/AGALERIA=frente. Scale 1.15/1.0. ⚠️ 2 fotos MBLUE/Revo Blue sin cargar (sin SKU). ⬜ Peso omitido (BACKLOG). |
| Rusty: Play (wayfarer hombre sol, 4 var) | 1 | 4 (stock 24) | 10 (HTTP 200) | 1 | ✅ Aplicado MCP + PDP live (seed 63, 2026-06-13). **SOL**, wayfarer hombre, G-Flex, policarbonato UV400 cat 3. **4 MLAs separados** (items simples, var_id NULL). 2 de 4 POL → /polarizados (polarized:true por variante). Precio/stock de ML: C1 100921 $81.090 stock 8 (primary, antirreflejo); SBLK/S10 POL 100933 $93.631 stock 7; Revo Blue 103473 $88.571 stock 5 (espejado); MBLK/S10 POL 103472 $93.631 stock 4. Medidas 141/61×47/12/140 (foto). **SEO+catalog-loader invocados** (norma). CCCP: perfil C1 copiado del MBLK/S10. Scale 1.1/1.0 (anteojo grande en frame). ⬜ Peso omitido (ML no da → BACKLOG). Grillas categoría tras revalidación ISR. |
| Rusty: Esvep (envolvente deportivo, 3 var) | 1 | 3 (stock 12) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 58). 2 POL → /polarizados + /deportivos. G-Flex, cat 3, 140/60×46/10/130. Primary=MBLK. Scale 1.6/1.3 (founder: muy chico). Founder: confirmar perfil/frente SBLK no-pol. |
| Vulk: Clems RECETA (armazón ovalado, 3 var) | 1 | 3 (stock 11) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 57). **Categoría receta**. Multi-variante (CRY/MBLK/SBLK). lens_compat mono/bi/progresivo. Ovalado, 14,3g (ultra liviano), medium, 137/49×46/20/145. G-Flex + acero inox. Primary=CRY. Verificado runtime (PDP 200, grid receta). Founder: chequear scale. |
| Vulk: Lady Piny (redondo femenino, 4 var) | 1 | 4 (stock 15; 3 con stock) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 56). 1 pol (BG26) → `lens_treatment ["uv400"]`. gender=female, 30,9g, cat 3, 141/57×54/17/135. G-Flex + acetato + bisagras metálicas flex. Primary=285 rosa. Verificado runtime (PDP 200, grid mujer, /polarizados). Founder: chequear scale + confirmar shape (redondo/ovalado). |
| Rusty: Dileri (cuadrado femenino, 2 var) | 1 | 2 (stock 6) | 5 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 55). 1 pol (SBLK/S10) → `lens_treatment ["uv400"]`. gender=female, 31,8g, 140/52×53/15/135. Frente G-Flex + patillas Flex Temple. Primary=SBLK/S10 POL. Verificado runtime (PDP 200, grid mujer, /polarizados). Founder: chequear scale + ¿primary SBLK o SIENNA? |
| Rusty: CCCP (deportivo envolvente, unisex, 4 var) | 1 | 4 (stock 8; 3 con stock) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 54). 2 pol (POL) + 2 antirreflex interno → `lens_treatment ["uv400"]`. Envolvente deportivo, G-Flex, 139/68×45/16/108. Primary=SBLK/S10 POL. **Fotos por color de frente: AR usa copias de las fotos POL del mismo color (founder), vars_sin_foto=0.** Scale 1.15/1.0 (puede necesitar bump, como Eslav). Founder: chequear scale. |
| Vulk: Katleen RECETA (armazón cuadrado femenino, 3 var) | 1 | 3 (stock 7) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 53). **Categoría receta**. MBLK simple + M0292/0292 (multi-var MLA2014157548). lens_compat mono/bi/progresivo. gender=female, 26,3g, medium, 129/53×42/18/145. Primary=MBLK perfil. Verificado runtime. Founder: chequear scale. |
| Vulk: Katleen (cuadrado femenino, 4 variantes) | 1 | 4 (stock 24; 3 con stock) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 52). 1 pol (MBLK/S10) → `lens_treatment ["uv400"]`. gender=female, 26,3g (ultra liviano), talle medium, 129/53×42/18/145. Primary=SDEMI-SBLK carey. Verificado runtime (PDP 200, /polarizados, grid mujer). Founder: chequear scale. |
| Vulk: Deserve (cuadrado grande, unisex, 4 variantes) | 1 | 4 (stock 33) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 51 + seed 213 SIENNA/DRLB14 POL, 2026-11-20). 2 pol (MBLK/S10 y SIENNA) → `lens_treatment ["uv400"]` (mixto), `lens_category` 3 a nivel producto. Talle large, 146/59×58/16/145. Primary=MBLK/S10 POL perfil. Verificado runtime (PDP 200, /polarizados). Founder: chequear scale en grid. |
| Rusty: Misty RECETA (armazón redondo unisex, talle chico, 3 var) | 1 | 3 (stock 14) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 48). **Categoría receta**. Multi-variante (MBLK/373K/0292). lens_compatibility mono/bi/progresivo. Talle chico. Primary=MBLK perfil. Founder: chequear grid + confirmar shape (redondo vs ML "ovalados"). |
| Rusty: Misty (redondo unisex, talle chico, 3 variantes) | 1 | 3 (stock 23) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 47). 2 pol (BROWN, MBLK) → entra a /polarizados. **Talle chico** (size_fit="chico", badge + callout warning). Redondo unisex, 17,8g. Primary=L.ROSE perfil. Founder: chequear grid + ¿primary rosa OK para unisex? |
| Rusty: Eslav (deportivo envolvente, 2 variantes) | 1 | 2 (stock 14; 1 con stock) | 5 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 46). AMBAS pol → `lens_treatment ["uv400","polarized"]` (entra a /polarizados). Intercambiables (lentes amarillas) + apto receta. unisex, envolvente, base 8. Primary=MBLK/S10 perfil. Eslav≠Sotion. Founder: chequear grid. |
| Vulk: Reporter (cuadrado G-Flex, 4 variantes, 3 polarizadas) | 1 | 4 (stock 15) | 9 (HTTP 200 en servidor local) | 1 | ✅ Aplicado MCP (seed 43 + seed 216: 4ª variante MBLU/DRT25 azul marino mate, SKU 194162, variation 208655229341; copy con "admite lentes con graduación", confirmado por el founder). 2 pol (S10+LGREY, multi-var MLA1866713114) → `lens_treatment ["uv400"]`. Apto receta. Primary=MBLK/G.GREEN perfil. Founder: ¿4ª var verde degradé stock 0? + tonalidad LGREY/DRT03 + chequear grid. |
| Rusty: Zubia (sol, redondo, metal, 3 polarizadas) | 1 | 3 (stock 9) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 217, 2026-11-26). |
| Rusty: Decloc (sol, ovalado, metal, 3 polarizadas) | 1 | 3 (stock 7) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 219, 2026-11-26). |
| Vulk: Netaglio (receta, rectangular, G-Flex, 3 colores) | 1 | 3 (stock 6) | 7 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 218, 2026-11-26). |
| Rusty: Xold sol (+ variante SIENNA/902 LTD) | 1 | 6 (stock 39) | 13 | 1 | ✅ Aplicado MCP (seed 220, 2026-11-26): 126420 `MLA4244494400`. |
| Reef: 5280 (receta con clip-on magnético, aluminio, hombre, 4 colores) | 1 | 4 (stock 8) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 221, 2026-11-30). C02 en 0. Sin peso. |
| Reef: 5273 (receta con clip-on magnético, metal, hombre, 1 color C04) | 1 | 1 (stock 2) | 2 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 222, 2026-12-02). Sin foto de frente ni peso. |
| Reef: 5296 (receta, cuadrado doble puente, hombre, 1 color C005) | 1 | 1 (stock 2) | 3 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 223, 2026-12-02). Sin peso. |
| Reef: 269 Drift (sol, envolvente, unisex, C02 y C08 polarizadas) | 1 | 2 (stock 2) | 5 (HTTP 200) | 2 | ✅ Aplicado MCP (seed 224, 2026-12-07). Sin peso; AR interno del C08 sin verificar. |
| Reef: 5292 (receta con clip on, media montura de metal, hombre, C01 a C05) | 1 | 5 (stock 8) | 16 (HTTP 200) | 5 | ✅ Aplicado MCP (seed 225, 2026-12-07). Sin peso. |
| Rusty: Dapper (G-Flex, unisex, 4 variantes) | 1 | 4 (stock 5; 2 con stock) | 9 (HTTP 200) | 1 | ✅ Aplicado MCP (seed 42). 1 pol (SBLK) → `lens_treatment ["uv400"]`. Precio/stock vía ml-import-preview prod. Primary=SBH/6208 perfil. Forma redondo (confirmado founder). Founder: chequear grid/scale. |
| _Nota: tabla desactualizada (faltan Vrast/Etiquet/Tulle/Xold/Spell/Sotion/Zaedit/etc.). Fuente de verdad de seeds aplicados = `supabase/CLOUD_APPLIED.md`._ | | | | | |
| Reef | 14 | 59 (stock 89) | 71 | 14 | ✅ Aplicado MCP: seed 156 (Reef 128 Yin, MLA1751925814, 8 var.), seed 157 (Reef 129 Yang, MLA1423304199, 6 var.) seed 158 (Reef 177 Aerial, 3 publicaciones, 4 var.), seed 159 (Reef 188 Octopus, 3 publicaciones, 3 var.) seed 160 (Reef 196 Reunión, 2 publicaciones, 3 var.) seed 161 (Reef 193 Tortuga, 3 publicaciones, 3 var.) seed 162 (Reef 183 Bolero, 1 publicación, 1 var.) seed 163 (+4 variantes sin stock del 183) y seed 164 (Reef 155 Ali, 7 publicaciones, 7 var.) seed 165 (Reef 161 Pulse, 5 publicaciones, 5 var.) seed 166 (Reef 307, 3 publicaciones, 3 var.) seed 167 (Reef 304, 1 publicación, 3 var.) y seed 168 (Reef 299 Pier, 2 publicaciones, 3 var.) seed 169 (Reef 295 AI Design, 3 publicaciones, 3 var.) y seed 170 (Reef 219 Pupukea, 3 publicaciones pausadas, 3 var. sin stock), 2026-10-03/08 · seed 243 (2026-12-29): Reef 161 Pulse suma C28 y C29 (MLA4399865662, MLA4399840012, 2 u. c/u). · seed 244 (2026-12-29): suma C17 (MLA4399843670, 3 u.). |
| Vulk | 0 | 0 | 0 | 0 | 🔴 |
| Infinit | 0 | 0 | 0 | 0 | 🔴 |
| Prune | 0 | 0 | 0 | 0 | 🔴 |
| Union Pacific | 0 | 0 | 0 | 0 | 🔴 |
| Wanama | 0 | 0 | 0 | 0 | 🔴 |
| Orbital | 0 | 0 | 0 | 0 | 🔴 |
| Cohiba | 0 | 0 | 0 | 0 | 🔴 |

### Colecciones de Famosos

| Colección | Estado | Notas |
|-----------|--------|-------|
| Las Oreiro | ⏸️ | Pendiente confirmar stock |
| Paula Cahen d'Anvers | ⏸️ | Pendiente |
| Valeria Mazza | ⏸️ | Pendiente |
| Teresa Calandra | ⏸️ | Pendiente |
| Infinit by Pampita | ⏸️ | Pendiente |

### Marcas Internacionales

| Marca | Productos | Estado |
|-------|-----------|--------|
| Ray-Ban | 0 | 🔴 |
| Oakley | 0 | 🔴 |
| Prada | 0 | 🔴 |
| Miu Miu | 0 | 🔴 |
| Versace | 0 | 🔴 |
| Tiffany | 0 | 🔴 |
| Persol | 0 | 🔴 |
| Carrera | 0 | 🔴 |
| Police | 0 | 🔴 |

## Anteojos de Receta

### Marcas

| Marca | Productos | Estado |
|-------|-----------|--------|
| Vulk | 2 (My Crew, Tour 81) | 🟡 |
| Infinit | 0 | 🔴 |
| Prune | 0 | 🔴 |
| Ray-Ban (línea óptica) | 0 | 🔴 |
| Prada (línea óptica) | 0 | 🔴 |
| (otras a definir) | - | - |

## Lentes de Contacto

### Marcas

| Marca | Líneas cargadas | Estado |
|-------|-----------------|--------|
| Acuvue | 0 | 🔴 |
| - Moist | 0 | 🔴 |
| - TruEye | 0 | 🔴 |
| - Oasys | 0 | 🔴 |
| - Vita | 0 | 🔴 |
| - Define | 0 | 🔴 |
| Bausch + Lomb | 0 | 🔴 |
| - Biotrue | 0 | 🔴 |
| - Ultra | 0 | 🔴 |
| - SofLens | 0 | 🔴 |
| Alcon | 0 | 🔴 |
| - Dailies Total 1 | 0 | 🔴 |
| - Dailies AquaComfort | 0 | 🔴 |
| - Air Optix | 0 | 🔴 |
| CooperVision | 0 | 🔴 |
| - Biofinity | 0 | 🔴 |
| - MyDay | 0 | 🔴 |

**Nota sobre lentes de contacto**: cada línea tiene múltiples SKUs por graduación. Una "línea" cargada significa la línea base, las variantes de graduación se modelan en `product_variants`.

## Accesorios

| Tipo | Productos | Estado |
|------|-----------|--------|
| Estuches | 0 | 🔴 |
| Paños de microfibra | 0 | 🔴 |
| Líquidos para contactos | 0 | 🔴 |
| Cordones / cadenas | 0 | 🔴 |
| Sprays de limpieza | 0 | 🔴 |

---

# Plan de carga (pre-launch)

## Sprint 1 — Marcas argentinas top (semana 2-3)

Objetivo: tener 30-40 productos cargados con todo el SEO completo.

Orden sugerido (por prioridad SEO):
1. **Rusty** — 6.000 vol — cargar 6-8 modelos
2. **Reef** — 3.400 vol — 5-6 modelos
3. **Vulk** — 2.500 vol — 5-6 modelos
4. **Prune** — 2.000 vol — 5-6 modelos
5. **Infinit** — 2.100 vol — 5 modelos
6. **Union Pacific** — 1.700 vol — 4 modelos
7. **Wanama** — 1.100 vol — 4 modelos
8. **Orbital** — 1.100 vol — 4 modelos

## Sprint 2 — Marcas internacionales (semana 4)

1. **Ray-Ban** — 7.200 vol con "mujer" — Wayfarer, Aviator, Justin, Erika (8-10 modelos)
2. **Prada** — 2.600 vol — 4-5 modelos
3. **Tiffany** — 1.700 vol — 3-4 modelos
4. **Oakley** — 1.400 vol — 3-4 modelos

## Sprint 3 — Lentes de contacto (semana 4-5)

Líneas principales de Acuvue + Bausch + Alcon + CooperVision.
- Por línea, cargar SKUs por graduación esperada (-6.00 a +6.00 paso 0.25 mínimo en líneas core).
- Mensuales y diarias prioridad sobre quincenales.

## Sprint 4 — Anteojos de receta + accesorios (semana 5-6)

Marcas argentinas y top internacionales con líneas ópticas.
Accesorios complementarios (estuches, paños, líquidos).

---

# Workflow de carga de un producto

(Detallado en el skill `/product` que viene en Entrega 4)

Resumen:
1. Datos del producto (nombre, marca, SKU, precio).
2. Variantes (color, talle, etc.) con SKU vendible cada una.
3. Imágenes: subir a Supabase Storage, asociar a producto y a variantes específicas si aplica.
4. SEO: meta_title, meta_description, alt text, slug.
5. Atributos para filtros: forma, material, color, género, recommended_face_shapes, etc.
6. Categorías automáticas: el producto se asocia a las categorías cuyo `auto_filter` matchea.
7. Stock real cargado por variante.
8. Activar producto.
9. Actualizar este archivo (`PRODUCTS_INVENTORY.md`).

---

# Checklist por producto

Cada producto debe tener antes de activarse:

- [ ] SKU base + slug único
- [ ] Nombre + modelo + descripción corta (50-100 palabras)
- [ ] Descripción larga (300-600 palabras únicas, no copy-paste)
- [ ] Marca asociada
- [ ] Categoría asociada (correcta)
- [ ] Al menos 1 variante con SKU vendible y stock
- [ ] Mínimo 3 imágenes (frontal, perfil, detalle/contexto)
- [ ] Imagen principal optimizada (WebP, <200KB)
- [ ] Alt text descriptivo en cada imagen
- [ ] Precio + cuotas configuradas correctamente
- [ ] Atributos físicos completos (medidas en mm, material, color)
- [ ] Para sol: UV protection + polarizado especificados
- [ ] Para receta: tipo de lente recomendado especificado
- [ ] Para contacto: BC, DIA, duración, material
- [ ] recommended_face_shapes (si aplica)
- [ ] Meta title (<60 chars con keyword)
- [ ] Meta description (150-160 chars)
- [ ] Structured data verificado (Product schema válido)
- [ ] Imagen OG para compartir en redes
- [ ] Producto agregado a sitemap

---

# Decisiones pendientes que afectan al inventario

(Referenciadas en DECISIONS.md)

- **PEND-002**: Stock real de colecciones de famosos (Las Oreiro, etc.).
- **PEND-004**: Acceso a panel ML para exportar histórico de 2000+ ventas — top productos a priorizar.
- **PEND-005**: Cuentas creadas (necesarias para que funcione todo el flow).

---

# Histórico de avance

| Fecha | Sprint | Productos agregados | Notas |
|-------|--------|---------------------|-------|
| 2026-05-27 | Setup inicial | 0 | Sistema configurado, falta cargar catálogo |

(Se llena cuando empezamos a cargar)

---

# Hibernación / discontinuación

Cuando un producto deja de tenerse:

1. Marcar `is_active=false` en DB (no borrar).
2. Sacar del sitemap automáticamente.
3. Si no hay variantes con stock por >60 días, considerar redirect 301 a la categoría padre.
4. Mantener URL accesible si tiene reviews / autoridad SEO.
5. Actualizar este archivo.
