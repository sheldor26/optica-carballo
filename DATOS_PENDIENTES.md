# Datos que faltan — para pasar a Claude

Lista viva de lo que Juan tiene que medir, pesar o confirmar para poder cerrar cargas del catálogo.

**Cómo se usa**: Juan pregunta "¿qué me falta pasarte?" y sale de acá. Cuando pasa un dato, se
marca `[x]`, se carga a la base y se anota la fecha. Nada se borra: la lista de hechos sirve para
ver qué se cerró.

**Cómo se llena**: cada vez que una carga queda incompleta porque falta un dato del founder, se
agrega acá **en el mismo turno**, con qué bloquea. Si un dato no bloquea nada, va igual pero en la
sección amarilla.

⚠️ **Las medidas SIEMPRE entran acá si no las pasó él.** No se copian de Mercado Libre, del
fabricante ni de sus placas viejas — regla dura 7 de CLAUDE.md. Material, peso, color, precio y
stock sí se pueden tomar de esas fuentes.

Última revisión: 2026-08-26 (Cinema, Rew, Ardigan, Guardian).

---

## Reef 177 Aerial C17 (sol, 2026-12-29)

- [x] 2026-12-29 — Stock: 3 unidades.

## Reef 161 Pulse C28 y C29 (2026-12-29)

- [x] **Fotos de la C29:** recibidas (puntas y detalles azules, lentes gris oscuro).
- [x] **OK de la foto de perfil de la C29** (2026-12-29).
- [x] **OK de la foto de frente de la C29** (2026-12-29).
- [x] **OK de las fotos de la C28** y de la publicación en ML (2026-12-29).
- [ ] ¿Corrijo medidas (60-14-132, alto 49) y garantía de 1 año en las publicaciones viejas del Pulse?
- [x] **Fotos de la C28:** recibidas (puntas y detalles negros).

## Vulk The Trial celeste (2026-12-24)
- [ ] **Factura del distribuidor con The Trial**, para reclamar la revisión de marca de `MLA4376665196`. Bloquea la venta en ML.
- [ ] **GTIN de `MLA4376665196`** (va con "Otra razón"). No bloquea.
- [ ] La web de Vulk da 47-20-145 y la ficha 50-15-150 (cerrado por vos el 2026-08-31): usé la ficha.

## Vulk Pretend (2026-12-24)
- **¿Admite lentes graduadas?** (no bloquea; sin eso no se promete).
- **GTIN de cada color** (no bloquea; sale como "Otra razón").

## 🔴 Bloqueando ahora

- [ ] **Rusty Blion** (2026-12-09, SKU 128880/1/2): peso. No bloquea.
- [ ] **Vulk Let Di** (2026-12-09, SKU 129205): peso (graduadas: confirmado). No bloquea.
- [x] **Rusty Darlin** (2026-12-09): medidas pasadas y cargadas (52-13-145, alto 55, ancho total 144). Las placas viejas de ML de este modelo dicen ancho 135 y alto 47.
- [ ] **Reef 5292 clip-on** (2026-12-07, cargado en la web con 5 colores): peso. No bloquea.
- [ ] **Reef 269 Drift** (2026-12-07, ya publicado y cargado): peso, y antirreflex interno del C08 (sin unidades para mirar; revisar al reponer). No bloquea. En ML, corregir la ficha del C02 (lente 6.1, puente 1.7, varilla 12.5, Sin género) y la altura del C08 (4.4).
- [ ] **Razón social y domicilio fiscal.** El **CUIT ya lo pasaste** el 2026-08-26
  (20-16852182-1, cargado y validado por dígito verificador), pero los términos y condiciones
  siguen con `[A CONFIRMAR]` en estos dos.

  ⚠️ **Dato para confirmar**: el CUIT arranca en **20**, o sea que es de una **persona física
  masculina**, no de una sociedad. Si la óptica factura a nombre de una persona, la "razón social"
  es el nombre y apellido de esa persona — confirmame cuál es. Y el domicilio fiscal puede no ser el
  del local.

  **Qué bloquea**: el art. 8 de la Ley 24.240 exige identificar al vendedor en las ventas por
  catálogo publicadas por cualquier medio, y el sitio ya publica precios.


- [ ] **Vulk The Trial — medir el armazón.** Descubierto el 2026-08-26 preparando el alta en ML de
  la colorway carey. Las medidas que hoy muestra el sitio (lente 50 · puente 15 · varilla 150 ·
  frente 147) **no las mediste vos**: salieron de una foto, según dice la cabecera del seed 71. Y
  las tres fuentes disponibles se contradicen entre sí:

  | Fuente | Lente | Puente | Varilla | Frente |
  |---|---|---|---|---|
  | Ficha del fabricante (calibre) | 47 | 20 | 145 | — |
  | Widget de medidas del MISMO fabricante | — | — | — | 144 |
  | Lo que muestra el sitio hoy ("de la foto") | 50 | 15 | 150 | 147 |

  Son 5 mm de diferencia en el puente. Mismo patrón que el Malice (decía 59, era 54) y el Bruice
  (decía 16, era 18). **Qué bloquea**: la publicación nueva de ML salió sin bloque de medidas. Con
  tu medición se corrigen de una las tres superficies — el sitio, las dos publicaciones hermanas de
  ML y la publicación nueva.

- [ ] **Vulk The Trial MDEMI (carey) — unidades reales y precio.** Ver la sección de decisiones.


- [ ] **Rusty Rew — los 2 SKUs (si los tenés).** Ninguna de las 4 publicaciones los declara y no los
  tenías a mano, así que el producto salió con SKUs de casa `REW-MBLK-S10` y `REW-MBLK-300CE`. Si
  aparecen los reales en el catálogo de Rusty, pasámelos: los cambio con un UPDATE. Conviene hacerlo
  ahora que no hay ventas en el sitio, porque el SKU es la llave de idempotencia del seed.

- [ ] **Rusty Rew — ¿las patillas son de G-Flex también?** ML declara el material del frente pero no
  el de las patillas. No lo cargo adivinando (precedente Bruice: mejor vacío que inventado).

- [ ] **Rusty Rew — ¿rectangular o cuadrado?** ML dice "Rectangular" en las dos publicaciones, pero
  en las fotos parece más un wayfarer escuadrado. Mi voto es dejarlo **rectangular**, y no sólo por
  seguir a ML: es la única de las dos que tiene página en el sitio, y además el Rew sería el **primer
  rectangular de sol de Rusty**, lo que saca a `/anteojos-de-sol/rusty/rectangular` del noindex por
  falta de productos. Confirmame.

- [ ] **Rusty Rew — cómo llamar al lente espejado.** Todo lo llama "celeste" (el título de ML y tu
  placa vieja), pero midiendo el píxel del lente en tus fotos da **dorado-verdoso de frente**
  (tono 68°) y **celeste sólo de perfil** (178°). Es un espejado que cambia con el ángulo, y la foto
  principal se ve dorada. Si lo cargo como "celeste" a secas, el comprador ve otra cosa. Mi
  propuesta: **"espejada dorada con reflejos celestes"**, que es lo que muestran tus dos fotos.
  Confirmame.

- [x] **Vulk: ¿estuche o funda?** — **RESPONDIDO por el founder el 2026-08-29**, textual:
  *"Es estuche Vulk tipo de cuero (no se si es cuero)"*.
  **Es ESTUCHE**, así que la palabra que ya usan los ~21 productos Vulk queda confirmada y no hay
  que reescribir ninguna ficha. Se cae la hipótesis de la funda que venía de que ML declara
  `ACCESSORIES_INCLUDED = Funda` en el Cinema y de las fotos de packaging del fabricante.
  ⚠️ **Lo que NO se puede escribir es el material.** Él mismo aclara que no sabe si es cuero, así
  que "de cuero" viola la regla dura 3 (no prometer lo que no podemos cumplir) y "símil cuero" o
  "cuerina" afirman lo contrario con la misma falta de dato. **El estuche se nombra sin material**,
  que además es lo que ya pide `BUSINESS_POLICIES.md` línea 36 ("no adjetivos calificativos del
  estuche, sólo estuche original de la marca").
  ✅ **Verificado y cerrado el 2026-08-29** (seed 104):
  - **ML te da la razón**: `ACCESSORIES_INCLUDED` dice **"Estuche"** en 5 de 6 publicaciones
    consultadas. El **"Funda" del Cinema era el outlier** y fue lo que disparó toda esta duda — es un
    dato mal cargado en esa publicación, no la regla de la marca. **Corregilo en ML cuando quieras**
    (no se toca desde acá).
  - **La foto del kit no contradice nada**: muestra un estuche negro tipo sobre con solapa y broche,
    la franela y los stickers.
  - 🔴 **Se encontró un claim de cuero VIVO**: el alt de esa imagen decía "estuche **de cuero**" y se
    mostraba en los **33 productos Vulk** desde el seed 17 (2026-05-30). Corregido. Ver MISTAKES.md.

## 🔄 Rusty The Javo (sol) — carga a la web escrita (seed 185), NO aplicable hasta que pases precio y stock (2026-10-20)

- [x] **Precio, stock y publicación en ML** (2026-10-20): el founder publicó `MLA2217343809` (activa, $90.890, stock 3, item simple, SELLER_SKU 10025); seed 185 actualizado con esos datos reales, falta su "aplicá".
- [ ] **Título de ML (no urgente, hoy se puede corregir porque no hay ventas):** ML armó "…Envolvente Marron Moda Sbh/ch74 - Marron Brillo Con Lentes Marrones" porque el atributo COLOR DE LA LENTE se cargó con "SBH/CH74 - Marron Brillo con Lentes Marrones". Si lo cambia a "Marrón", el título se rearma sin el código.
- [ ] **Peso** (no bloquea): va sin `weight_grams`; si no lo tenés, el fabricante no lo da.
- [x] Antirreflex sólo en la cara interna, medida 55 oficial de Rusty, lente marrón pleno sin degradé, color "marrón brillo" (2026-10-20).
- [ ] **Comparar las fotos con el armazón real** (son recreaciones con agy, no fotos del producto).

## 🔄 Rusty Society (sol) — cargado (seed 187, aplicado 2026-10-20); faltan 2 confirmaciones tuyas, no bloquean

- [ ] **¿Admite lentes graduadas?** Hoy no se menciona y la FAQ genérica de graduación está oculta (`hide_prescription_faq`). Si admite, se saca el flag y se agrega el aviso.
- [ ] **Polarizada (113114): ¿tiene reflejo/espejado leve?** Rusty la describe "polarizadas con coating REVO"; en la foto se ve gris liso, por eso no se menciona. Tampoco se afirma antirreflex (no hay dato).
- [x] Antirreflex en la cara interna de la REVO BLUE (confirmado 2026-10-20); la REVO se reactivó en ML (stock 8).
- [ ] (Menor) El peso 22,7 g es el de la ficha de Rusty y coincide con el del Blinded; confirmar con la balanza si querés.

## 🔄 Mormaii Fiji SOL (Col 09, 13, 15, 20) — placas hechas, faltan datos (2026-10-26)
Bloquea: la placa 04 (medidas) y la carga a la web.
- [x] **Alto total** del Fiji: 51 (pasado el 2026-10-26; lente 53, puente 19, varilla 134, ancho total 146).
- [ ] Peso (g). El fabricante dice "ultraliviano" pero no se repite sin peso.
- [x] Decidido: variaciones nuevas de `MLA1392353341`; SKUs pasados (120105909/13/15/20). **Falta el STOCK de Col 13, 15, 20** (y SKU + stock de Col 11).
- [x] Variación vieja rosado/beige (= Col 11): se carga en la web por si reingresa.
- [ ] Confirmar con María Carlota qué graduado se ofrece en Fiji (base 6) y si hacen polarizado graduado.

## 🔄 Vulk Glory Box (4 variantes; SKU 116380/116383/116384/116382) — publicado en ML y cargado en la web (seed 205, 2026-11-17); quedan datos tuyos
- [ ] **GTIN** de las 4 (las polarizadas no tienen dato; las no polarizadas figuran "Otra razón").
- [ ] **Lente de policarbonato:** la ficha de Vulk no lo dice; se puso por la regla de sol.
- [ ] **"Livianas" en los títulos de ML** de las 2 no polarizadas: en la web no se usa "liviano" (≈27 g); decidí no replicarlo, es tu elección en ML.
- [ ] **Peso 27,3 g** viene de la ficha de Vulk.
- [x] Polarizado/categoría: confirmados por el founder (la ficha de Vulk está mal cargada).

## 🔄 Vulk Day Light IVORY/BP2021 (SKU 194188) — publicado en ML y cargado en la web (seed 204, 2026-11-17); queda poco
- [x] No polarizada (confirmada dos veces), categoría 3 y "más de mujer por los colores" confirmados por el founder (2026-11-17). Género: ML "Mujer"; web unisex a nivel producto, con la IVORY descripta como la más pensada para mujer.
- [ ] **GTIN** (en ML figura "Otra razón").
- [ ] **Day Light en la página de Vulk polarizados:** hoy sale de ahí (para que la ficha no diga "polarizados" de la IVORY); se puede revertir si querés.
- [ ] **Ancho de lente:** la publicación vieja del Day Light en ML dice 52 mm y la web/Vulk 51 mm.

## 🔄 Vulk The Phone (4 variantes; SKU 107110-107113) — publicado en ML y cargado en la web (seed 203, 2026-11-16); quedan datos tuyos
- [ ] **GTIN** de las cuatro (en ML figuran "Otra razón").
- [ ] **Ancho total 154:** 2×51+24 = 126; confirmar que lo mediste bien.
- [ ] **SKU:** se cargaron los tuyos (107110-107113); Vulk lista 960050-960053.
- [ ] **Graduación:** la web dice "se pueden adaptar lentes graduadas: consultanos por WhatsApp", sin nombrar tipos de lente.
- [ ] **Peso 25,2 g** viene de la ficha de Vulk.

## 🔄 Vulk Harry: 3 variantes cargadas en ML y en la web (seed 202, 2026-11-16); quedan datos tuyos
- [x] SKU de la G.GREEN en ML corregido a 125333 (verificado por API el 2026-11-16; la búsqueda por SKU tarda en reindexar).
- [ ] **GTIN** de las tres (CR51 y G.GREEN figuran "Otra razón"; la SBLK/118 no tiene dato).
- [x] SBLK/118: categoría 2 confirmada (2026-11-16) y cargada en la web.
- [ ] **Categoría de lente** (1/2/3) de la CR51 y la G.GREEN; en la web no se afirma (sólo el MBLK/S10 es cat. 3 y la SBLK/118 cat. 2).
- [ ] **Precio:** el MBLK/S10 sigue en $89.427 y las nuevas en $93.897; decidir si se igualan.
- [ ] **Medidas** del Harry (57-14-140, alto 54, ancho 142): confirmar que valen para las tres nuevas. En ML el MBLK/S10 viejo tiene varilla 14,5 cm y la web 14 cm.
- [ ] **Peso 24,8 g** viene de la ficha de Vulk (no se muestra en la web).

## 🔄 Vulk Platz TAN/LTWGG39 (SKU 116294) — publicado en ML y cargado en la web (seed 201, 2026-11-10); quedan datos tuyos
- [ ] **GTIN** de la caja/etiqueta (en ML figura "Otra razón") y **talle** en ML (dice "Único"; otros modelos "Mediano").
- [ ] **Color del armazón:** la foto lo muestra caramelo/marrón claro; vos dijiste "beige brillo". Definir el nombre antes de publicar (el título se congela).
- [ ] **Peso 32,3 g** viene de la ficha de Vulk; pesar si querés dato propio.
- [ ] **UV400 y categoría 2** vienen de vos; la ficha de Vulk sólo dice "100% UVA y UVB".

## 🔄 Vulk Suicidal Trend SBLK / S10 (SKU 958590) — kit de ML armado, falta publicar y cargar a la web
- [ ] **Precio y stock** (no los pasaste): bloquean la publicación en ML y el seed.
- [ ] **Género y forma** para ML (¿hombre o unisex? ¿forma Rectangular?).
- [ ] **GTIN** de la caja/etiqueta.
- [ ] **Medida de lente 65:** 2×65+12 = 142 > 136 de ancho total; confirmar que está medida sobre la curva (envolvente).
- [ ] **Peso 29,6 g** viene de la ficha de Vulk; pesar si querés dato propio.
- [ ] **UV400 y antirreflex** vienen de vos; la ficha de Vulk sólo dice "100% UVA y UVB" y no menciona el antirreflex.

## 🔄 Vulk Katleen SBLK / S10 POL — cargada en ML y en la web (seed 199, 2026-11-10); quedan puntos del MBLK, no bloquean
- [ ] **Precio del MBLK/S10 POL (SKU 125907, `MLA1423906891`)**: dijiste que el MBLK y el SBLK cuestan $89.574; el MBLK sigue en $85.309 en ML y en la web. Decime si lo paso a $89.574 (primero en ML, después la web).
- [ ] **Medidas del MBLK en ML**: tiene Lente 4,7 · Puente 2,5 · Varilla 14,6 cm (ficha de Vulk), distintas de las tuyas (53-18-145). Conviene corregirlas.
- [ ] **Garantía del MBLK en ML**: figura "Sin garantía"; la política es 1 año contra defectos de fabricación.
- [ ] **GTIN del SBLK** (la publicación no tiene código de barras ni motivo cargado) y color de la lente en ML ("SBLK/S10 - Gris Oscuro").
- [ ] Texto de la web: se mantiene "garantía oficial de 1 año del fabricante" del producto Katleen; confirmar con Vulk o cambiarlo a "1 año contra defectos de fabricación".

## 🔄 Mormaii Foz SOL (C01, C03, C05) — cargado en la web (seed 198, 2026-11-10); faltan confirmaciones, no bloquean
- [ ] **Peso (g)** del Foz: va sin `weight_grams`; sin peso no se dice "liviano".
- [ ] **GTIN (código de barras) de cada color**: en ML figura el motivo "Otra razón"; pedirlo a Interoptica o leerlo de la caja.
- [ ] **Material del armazón**: en ML figura "Inyección Grilamid TR90" y en la web "poliamida" (dato tuyo); ¿el Grilamid TR90 viene de Mormaii?
- [ ] **Material de la lente**: en ML quedó "Policarbonato" sin dato del distribuidor (las auditorías pidieron dejarlo vacío); la web lo carga por el default del catálogo.
- [ ] Título de ML sin "Hombre" y con "Deportivos" (editable hasta la primera venta; hay que cambiar el `family_name` igual en las 3).
- [ ] Verificar con el producto en mano: estuche y franela incluidos, color de C01 con luz natural (hoy "gris muy oscuro mate") y plateado de la lente C05.

## 🔄 Mormaii Carmel 2 SOL (Col 01, 03, 06) — kit ML hecho, falta la publicación en ML (2026-10-26)
Bloquea: cargar el modelo a la web (no hay item_id/variation_code reales, ML no tiene Carmel 2).
- [ ] Publicar en ML (kit: `marketing/placas-ml/SUBIR-mormaii-carmel-2/`, 3 variaciones) y pasar el link + SKUs de cada color.
- [ ] Confirmar título (opción A `…Carmel 2 Hombre` o B `…Uv400`).
- [ ] Peso (g) del Carmel 2 y material si lo sabés (el fabricante sólo dice "inyección"); sin eso va sin peso y "plástico inyectado".

## 🔄 Mormaii High 4 APE (3ª variante receta) — kit ML hecho, falta crear la variación en ML (2026-10-26)
Bloquea: cargar la variante a la web (seed 188), porque no hay `variation_code` real en `MLA2518277684`.
- [ ] Crear la variación en ML (kit: `marketing/placas-ml/SUBIR-mormaii-high4-ape/`) y pasar el **var_id** (o avisarme y lo saco por API) + el **stock**.
- [ ] Confirmar SKU (`HIGH4-APE` sugerido) y el nombre del color ("azul marino" vs "azul").
- [ ] Corregir en ML la descripción (hoy 58/38/130 y "liviano", ver `PUBLICACION.md`) y decidir si se saca "Livianos" del título.
- [ ] Peso del High 4 (sigue pendiente desde el seed 151).

## 🔄 Mormaii Vesubio RX (receta aviador) — alta en ML + página, seed 155 escrito pero NO aplicado (2026-10-02)


**Estado**: seed 155 APLICADO el 2026-10-02. Quedan sólo los datos que no bloquean la carga (peso, altura
útil del aro, plaquetas, níquel, criterio de progresivos con la regente).

- [x] **Link de ML**: pasado y cargado (Col.01 MLA4021586886, Col.03 MLA4021560698, 3 y 3 unidades).
- [x] **Precio**: $118.843 (confirmado por el founder 2026-10-02).
- [x] **Género**: unisex (confirmado por el founder 2026-10-02).
- [x] **Lente demo**: trae lente demo de plástico, sin graduar (confirmado 2026-10-02).
- [ ] **Peso del armazón** (balanza). No bloquea la carga. Sin peso no se puede decir "liviano" con
  respaldo (sólo "poliamida") ni se carga el casillero.
- [ ] **Altura útil real del aro** (sin la barra superior del doble puente), para saber si se puede
  recomendar progresivos sin reparos. Hoy el sitio los menciona como recomendación (te asesoramos), no
  como "cualquier lente".
- [ ] **Confirmar con María Carlota (regente)** el criterio de armado de progresivos con bisagra
  integrada y doble puente.
- [ ] **Plaquetas del puente nasal** (ajustables o fijas) y **si las patillas de metal son libres de
  níquel**. No se afirma nada de eso hasta tener el dato.

## 🔄 Rusty K13 (receta infantil) — en carga, seed 130 pendiente

Segundo producto infantil, casi gemelo del K12. Medidas confirmadas por grabado físico: calibre
45mm, puente 14mm, varilla 132mm, alto 32mm, ancho total 119mm, peso 15,7g. 2 colores: C2 azul
oscuro (SKU 969521), C3 rosa translúcido (SKU 969522).

- [ ] **El grabado que confirma las medidas (45-14-132) se leyó en la unidad C3.** Se está asumiendo
  que C2 comparte exactamente la misma geometría por ser el mismo molde con otro color (razonable,
  `optical-expert` lo valida como asunción de manufactura normal) — pero si tenés la unidad C2 a
  mano en algún momento, no estaría de más confirmar el grabado ahí también. No bloquea la carga.

## ✅ Rusty Bad Card — CERRADO el 2026-08-29

El founder pasó **143 / 54×53 / 19 / 145**, **bisagras plásticas sin flex**, y confirmó la forma:
*"Es estilo aviador doble puente"*. SKU (1035570-1035575) y peso (25 g) salieron del fabricante.
Cargado y verificado en producción. Sigue abierto sólo un dato menor, que no bloquea nada:

- [ ] **¿El antirreflex va en la cara interna?** Que exista está doblemente respaldado (tu
  publicación declara `LENS_TREATMENT = ANTIREFLEX/PROTECCION UV400` y una de tus placas viejas dice
  "LENTES CON ANTIRREFLEX"). Lo que no sabemos es **dónde está la capa**, así que la ficha dice
  "antirreflex" sin afirmar la posición — a diferencia del Dunsert, donde vos confirmaste que es
  interna. Si lo confirmás, se agrega esa precisión.

**⚠️ Dos errores de color en TUS publicaciones de ML** (verificados abriendo las fotos, el sitio ya
carga lo correcto):
- **C6 negro brillo**: ML declara `LENS_COLOR = Degradé Marrón`. La lente es un **gris degradé que
  vira a celeste abajo**, no marrón.
- **C1**: ML lo llama "Azul Metálico". Es un **azul humo translúcido**, no un metalizado.

## ✅ Vulk The Trial — CERRADO el 2026-08-31

Se había anotado porque los seeds decían "Medidas (de la FOTO)" y el Trial es el único armazón de
receta del catálogo con **varilla de 150 mm**, así que la recomendación dependía de ese número.
**El founder confirmó que verificó personalmente todos los modelos del sitio**, así que el 150 vale
y no hay nada que medir. La ficha se puede recomendar por la varilla sin asterisco.

## ✅ Vulk Anima (sol) — CERRADO el 2026-09-28 (medidas)

5 colorways con stock real, repartidas en 3 publicaciones de ML (`MLA1423816283`, `MLA1872525930`,
`MLA1423919123`), $95.108 uniforme, cuadrado grande G-Flex, mujer, ninguna polarizada, cat 3 UV100%
confirmado. Slug `vulk-anima`.

- [x] **Medidas físicas.** Pasadas por vos el 2026-09-28: calibre 53 / puente 10 / varilla 145 /
  alto 60 / ancho total 150mm. Cargadas (seed 117) + placa de medidas generada y subida.
- [ ] **Talle.** El fabricante no lo declara para este modelo (otros "cuadrado grande" G-Flex como
  Deserve sí dicen "large") — no se cargó dato de talle, no bloquea.

Segundo producto Mormaii. 6 colorways identificadas contra `MLA1538614840`, $116.024,04, todas
polarizadas UV400 cat 3, envolvente deportivo, hombre. Calibre 57 / puente 16 / ancho 135 / varilla
124 y lente base 8 **confirmados por vos**, con la salvedad de que me dijiste que la fuente es la
ficha del fabricante (no tu propia medición) y que para Mormaii la considerás más confiable que
Vulk/Rusty — excepción a la regla dura 7 que tomaste vos explícitamente, no algo que yo asumí.

- [ ] **Alto total del frente.** Ni el fabricante ni tu mensaje lo tienen — no está en ningún lado
  todavía. El bloque de medidas se carga con las otras 4 claves nomás, sin este dato.
- [ ] **SKUs reales de fábrica, si los tenés.** Ninguna de las 6 variantes trae `seller_sku` en ML,
  así que se cargaron con SKU de casa (`STORM-NBR-GRIS`, `STORM-C05-AZUL`, etc. — patrón ya usado en
  Rusty Rew). No bloquea la carga, pero si tenés los códigos reales del fabricante, pasámelos antes
  de que haya ventas — después hay que hacer un `UPDATE` con cuidado porque el SKU es la llave de
  idempotencia del seed.

## ✅ Mormaii Moorea Rx (armazón) — CERRADO el 2026-09-22

**Primer producto de la marca Mormaii en el catálogo.** 7 colorways, publicación de ML
multivariación ya viva (MLA1550157394): 01 negro brillo (stock 2), 02 negro mate/gris (0), 06
negro-azul/turquesa (0), 05 transparente/negro jaspeado (0), 08 negro mate/celeste (1), 04
gris degradé turquesa (0), 09 gris mate/naranja (1). Precio uniforme $111.030.

- [x] **Medidas — RECIBIDAS el 2026-09-22: 55-17-131, ancho total 139mm, alto total 43mm.**
  Confirma otra vez el patrón ya visto en Bad Card/Blozon/Zion: el grabado de la varilla y el
  diagrama del distribuidor acertaban calibre/puente/varilla (55-17-131) pero erraban los dos
  números que hay que medir de verdad — el diagrama decía ancho 135 (real 139) y no declaraba alto
  (real 43). Geometría: 55×2 + 17 = 127 ≤ 139 ✓.
- [x] **Material — CORREGIDO: "Inyección" (`frame_material: injected`), no grilamid.** Juan lo
  llamó explícito "Inyección" — coincide con el atributo `MATERIAL` de ML, pero **contradice** lo
  que se había inferido de una placa de callouts vieja del founder que decía "ARMAZÓN DE
  GRILAMIDA". Se descarta esa placa vieja como fuente y se usa la palabra que dio Juan ahora,
  que además coincide con un valor de enum real (`injected` → "Inyectado") nunca antes usado en el
  catálogo.
- [x] **Bisagras — CONFIRMADO: metálicas con flex, sistema "Visyfit"** (nombre de marca del
  mecanismo, dato nuevo que no tenía ninguna fuente previa).
- [x] **Género — CORREGIDO: hombre, no unisex.** Juan lo describió como "diseño semi envolvente
  deportivo masculino" — contradice `GENDER=Sin género` / `FILTRABLE_GENDER=Mujer,Hombre` de ML.
  Gana la palabra de Juan (mismo criterio que el Harry, donde ML también se ignoró a favor del
  founder).
- [x] **Forma — CORREGIDA: envolvente (semi), no rectangular puro.** Juan dijo "semi envolvente
  deportivo" — contradice `SHAPE=Rectangular` de ML y la lectura visual inicial (que había leído
  el lente como rectangular clásico sin curva). Es el primer armazón de RECETA envolvente del
  catálogo (hasta ahora esa forma sólo existía en sol — ver comentario en `brand-filters.ts`).
- [ ] **Peso — no lo pasó.** No bloqueó la carga (mismo criterio que Vriviant, cargado "sin peso"
  esta misma sesión): `weight_grams` queda ausente del jsonb hasta que lo pese. Sin comparativos de
  peso en la ficha hasta entonces.
- [x] **Compatibilidad de receta — CONFIRMADA: monofocal, bifocal y progresivo.** Con la advertencia
  aparte de que en graduaciones positivas altas o con astigmatismo relevante la curvatura del
  armazón puede generar molestias — va como callout de advertencia, redactado con `optical-expert`
  antes de publicar (trigger automático del CLAUDE.md, afirmación técnica óptica).
- [x] **Regla de marca para TODO Mormaii, no sólo este producto**: incluye estuche **semi rígido**
  (no el genérico), franela **de Mormaii** (con logo/marca, no franela genérica), y 1 año de
  garantía del fabricante. Guardado en `BRANDS.md` para que no haya que repetirlo en la próxima
  carga Mormaii.

## 🔵 Rusty Gover (armazón) — en carga, faltan 2 datos tuyos (2026-08-31)

**5 colores, 17 unidades** (el cruce decía 8/30: tres publicaciones sueltas comparten pozo de stock
con variaciones de la multi). Cry 5 · MBLU 4 · MBLK 4 · L.GREY 4 · SBLK 0. Precio uniforme $82.745.

✅ **Ya resuelto sin vos, de `rustyoptical.com/optical/fw22/gover`**: SKU CRY-SBLK 113104, MBLK
113106, LGREY 113107, MBLU 113109 · **peso 23 g** · frente y patillas **G-Flex** · **bisagras con
sistema flexo**. ML no declara absolutamente nada de este modelo.

- [x] **Medidas — RECIBIDAS el 2026-08-26**: **50-22-145**, alto total **47 mm**, frente **143 mm**.
  Cargadas en la base y en el seed 106. Resolvieron la contradicción que había: tu medición coincide
  con el revendedor en calibre/puente/varilla y con el fabricante en el frente, o sea que cada
  fuente tenía razón en una parte y ninguna estaba completa. Geometría consistente: 50×2 + 22 = 122
  ≤ 143. La placa de medidas ya se genera.
- [ ] **La forma.** Comparado contra el Peating (cuadrado), el Woxi (rectangular) y el Patien
  (wayfarer) del propio catálogo, es un **cuadrado de esquinas redondeadas**; tu título de ML también
  dice "Cuadrado". Confirmalo con el armazón en la mano.
- [ ] **Las fotos del SBLK negro brillo.** Las dos que trae tu publicación se ven **mate, iguales a
  las del MBLK**, y el SBLK debería ser brillo. Como está en 0 unidades, lo voy a cargar **sin fotos
  propias** salvo que me digas otra cosa. Si tenés fotos del brillo de verdad, pasámelas.

⚠️ **Aviso**: la ficha del fabricante dice **"Lentes: Blue Cut"**. Son lentes demo y **no se va a
vender como beneficio** — el filtro azul no tiene evidencia clínica robusta y la regla dura 4 obliga
a decirlo. Si querés que la ficha lo mencione, se menciona como dato del armazón, no como ventaja.

## ✅ Rusty Bruice 669K/UV-N40 — CARGADA el 2026-09-22

Quinta variante del Bruice (ya hay 4 cargadas). SKU **968191**, armazón **gris transparente**, lente
**celeste degradé**, **no polarizado**. Fotos del fabricante bajadas y verificadas; set completo de
placas generado para **ML (1500×1500)** y para el **sitio (2000×1333)** en
`marketing/placas-producto/rusty-bruice-669k/`.

- [x] **Stock y precio** — resueltos: publicaste MLA3981448012 y de ahí salieron **3 unidades** y
  **$84.354**.

- [ ] **¿El Bruice de sol acepta lentes graduadas?** La plantilla de placas lo afirmaba por defecto
  y **lo saqué**: la ficha del Bruice no lo dice en ningún lado y el único producto del catálogo que
  lo afirma es el Vulk Biller. Es promesa de compra y depende de la curva base. Si me confirmás que
  sí, regenero la placa 05 que quedó fuera del set.
- [x] **Publicación mapeada** — MLA3981448012, sincroniza stock y precio normalmente.

**Dato aparte**: la página del fabricante lista una **sexta variante** que tampoco está cargada —
`STEELBLUE/CRY-GS16`, SKU **957007**. No tiene fotos publicadas (404). Si la tenés en la óptica,
avisá.

## ✅ El resto del catálogo

Los otros 77 productos activos tienen **material de patillas completo**. Sobre las medidas, ojo con
la lección del Trial: campo lleno ≠ dato válido. Lo verificado es lo que pasaste vos.

Lo único que falta además son **18 pesos** (el founder confirmó el 2026-08-26 que no tiene el del
Rew ni el del Cinema), en una lista aparte para hacerlos con la balanza:
👉 **[PESOS_A_MEDIR.md](PESOS_A_MEDIR.md)**

---

## 🔵 Decisiones tuyas (no son datos, son criterios)

- [ ] **Faltan facetas de forma para el 63% del catálogo.** Esto arrancó como "el Malice quedó
  afuera" y al medirlo contra la base resultó mucho más grande. Las facetas que existen hoy cubren
  los cuatro grupos MÁS CHICOS, y los cinco más grandes no tienen ninguna:

  | Forma | Productos | ¿Tiene faceta? |
  |---|---|---|
  | **cuadrado** | **24** | ❌ no |
  | **redondo** | **15** | ❌ no |
  | **envolvente** | **7** | ❌ no |
  | ovalado | 2 | ❌ no |
  | hexagonal | 1 | ❌ no |
  | aviador | 11 | ✅ sí |
  | wayfarer | 8 | ✅ sí |
  | rectangular | 7 | ✅ sí |
  | cat-eye | 3 | ✅ sí |

  **49 de 78 productos activos no entran a ninguna faceta de forma**, incluido el grupo más grande
  del catálogo. Cuadrado solo tiene más productos que aviador y wayfarer juntos.

  **Qué bloquea ahora**: el Vulk Cinema es redondo, así que se suma a los 15 que quedan afuera.

  Opciones: crear las facetas que faltan (empezando por cuadrado y redondo, que son 39 productos),
  crear sólo esas dos, o dejarlo como está y aceptar que esas búsquedas no tienen página. Decisión
  tuya — decime y lo armo.
- [ ] **Alinear ML con el sitio** en tres casos donde tus publicaciones declaran otra cosa: el
  Malice dice `GENDER = "Sin género"` y en el sitio es hombre; el Bruice dice
  `FRAME_SHAPE = "Anteojo Cuadrado"` y en el sitio es aviador; el Zion dice "Ovalada" y en el sitio
  es redondo. No urge — el sitio es el que manda.

### ⏸️ Congelado por decisión del founder (2026-08-25)

**Las 49 publicaciones de ML con medidas que no coinciden con el sitio.** Textual suyo: *"las
medidas que estoy subiendo en mi página son las precisas; si en ML no coincide lo dejamos para ver
después"*. O sea que **el sitio es la fuente de verdad** y las discrepancias no se tocan por ahora.
Se listan cuando se quiera con `pnpm ml:medidas`.

---

## ✅ Recibido y cargado

- [x] **2026-08-26 — Vulk The Guardian: medidas 141 / 53 × 51 / 14 / 140 mm y peso 25 g confirmado.**
  Geometría verificada: 53 × 2 + 14 = 120 ≤ 141. El calibre, el puente y la varilla coinciden con la
  ficha del fabricante, pero **el ancho total no**: ella decía 142 y vos mediste 141. Van cinco de
  cinco veces que la fuente externa erra algo (Malice, Bruice, Cinema, Ardigan, Guardian) — poco
  esta vez, pero erra.

- [x] **2026-08-26 — Vulk The Guardian: los 4 SKUs y el peso, sin pedírtelos.** Salieron de la ficha
  oficial de vulkeyewear.com, que esta vez sí tiene el modelo: **109082** SBLK/S10 POL, **109089**
  MBLK/S10 POL, **109081** MBLK/S10 y **109091** MBLK/REVO BLUE, más **peso 25 g**, bisagras con
  sistema flexo y talle medium. El catálogo tiene 7 colorways; vos vendés 4.

- [x] **2026-08-26 — Rusty Ardigan: los 4 SKUs, sus códigos y el peso confirmado.**
  `194290 SBLK/DRT25 POL` negro brillo · `194291 SDEMI-SBLK/DRT02 POL` carey ·
  `194292 D.BROWN-MBLK/DRT04 POL` marrón transparente · `194293 LPINK-MBLK/DRT03 POL` rosa
  transparente. Reemplazaron a los SKU de casa con un UPDATE, antes de que hubiera ventas.
  Peso 17,3 g confirmado. **Ojo con un superlativo que estuvo a punto de publicarse**: NO es el más
  liviano del catálogo (van Spell 12,6 · Biller 13 · Dearly 17,3 · Ardigan 17,3). Sí es el más
  liviano de los redondos de Rusty, que es lo que quedó escrito.

- [x] **2026-08-26 — Rusty Rew: la bisagra también es metálica con flex.** Confirmado. Ya está en su
  ficha, en la descripción, el callout y `hinge_system`. Se preguntó aparte del Ardigan a propósito:
  las placas viejas de los dos decían lo mismo, pero son modelos distintos y no se dio por hecho.

- [x] **2026-08-26 — Rusty Ardigan: medidas 145 / 52 × 51 / 19 / 140 mm, forma redonda y bisagra
  metálica con flex.** Geometría verificada: 52 × 2 + 19 = 123 ≤ 145.
  Dos cosas que salieron de esto: **tu placa vieja erraba otra vez** (decía varilla 133 y es 140 —
  cuarta de cuatro, después de Malice, Bruice y Cinema), y con el flex confirmado por vos ya se puede
  afirmar en la ficha, siempre atribuido a la BISAGRA y nunca al material.

- [x] **2026-08-26 — Rusty Ardigan: peso 17,3 g.** No hizo falta pedírtelo: está en tus propias placas
  viejas, y la regla dura 7 excluye las MEDIDAS pero permite expresamente el peso
  (*"Material, peso, color, precio y stock sí se pueden tomar de esas fuentes"*). Es el primer modelo
  de esta tanda que **no** va a `PESOS_A_MEDIR.md`.

- [x] **2026-08-26 — Rusty Rew: medidas 146 / 55 × 47 / 19 / 145 mm.** Geometría verificada:
  55 × 2 + 19 = 129 ≤ 146. Confirmaste el 55-19-145 en el que ya coincidían ML y tu placa vieja, y
  aportaste los dos que no daba ninguna fuente: **ancho total 146 y alto total 47**.
  Dato que salió de esto: tu "alto total" es del FRENTE, no del lente — la placa dibuja esa flecha
  abarcando todo el armazón. Se corrigió también la descripción del Cinema, que decía
  "lente 48 × 50 de alto" cuando el 50 es el alto total.

- [x] **2026-08-26 — Vulk Cinema: SKUs y catálogo oficial.** Pasaste las páginas del catálogo de
  Vulk. El modelo tiene 5 colorways y vos vendés 3:
  **MBLK/GREY POL = 956950** (negro mate, stock 8) y **L.PINK/G.GREY POL = 956953** (rosa claro,
  stock 1). La **terracota no tiene SKU**: es una variante que llegó con el color equivocado y te la
  quedaste, no figura en el catálogo. Se le puso el SKU de casa `CINEMA-TERRACOTA`, misma convención
  que `KATLEEN-MDEMI` y `SPELL-LGREY`. Las otras dos del catálogo que no tenés son CRY/G.GREY POL
  (956951) y BURDEOS/GB27 (956954, la única NO polarizada del modelo).
  Bonus del catálogo: confirma **48-22-135** de forma independiente, y aporta un dato que ML no
  tenía — **sistema de bisagras flexo**.

- [x] **2026-08-26 — Vulk Cinema: medidas 140 / 48 × 50 / 22 / 135 mm.** Calibre 48, puente 22,
  varilla 135, alto total 50, ancho total 140. La geometría cierra (2 × 48 + 22 = 118 ≤ 140). Acá tu
  placa vieja tenía bien el calibre, el puente y la varilla; se desviaba en el ancho total (decía
  139) y en el alto (decía 51). Las medidas de ML seguían siendo inservibles: una publicación
  declaraba varilla de 342,9 cm y otra 54-19-145.

- [x] **2026-08-25 — Bruice, puente 18 mm.** Se había cargado 16; al cruzarlo contra tu publicación
  y tu placa vieja apareció la diferencia y confirmaste 18 (el grabado del armazón estaba gastado y
  el 8 parecía un 6). Corregido en base, seed, placa y `alt_text`.
- [x] **2026-08-25 — Bruice MDEMI, stock 3 unidades.**
- [x] **2026-08-25 — Bruice receta, las 2 colorways de la publicación** (MBLK 957000 y CRY 957001).
- [x] **2026-08-25 — Malice, fotos de las 3 colorways.** Dejadas en `marketing/fotos/malice/`.
- [x] **2026-08-25 — Malice: G-Flex, bisagras metálicas con flex, UV400, categoría 3, cuadrado,
  hombre.**
- [x] **2026-08-25 — Malice, ancho de frente 139 mm** — salió de tu placa de medidas, que estaba
  dentro de la galería de MLA1430095941.
- [x] **2026-08-25 — Blozon completo sin pedirte nada**: fotos de las 4 colorways sacadas de tus
  propias publicaciones de ML.
- [x] **2026-08-25 — Malice: medidas 141 / 54 x 49 / 18 / 145 mm, peso 28,8 g y los 3 SKUs**
  (128902, 128900, 128901). ⚠️ Confirmaron que las que se habían leído de ML estaban mal: decían
  calibre 59 cuando es 54, y puente 16 cuando es 18.
- [x] **2026-08-25 — Blozon: medidas 147 / 53 x 48 / 19 / 140 mm y los 4 SKUs** (128810, 128811,
  128814, 128815). El calibre, el puente y la varilla coincidían con lo leído de ML; el ancho no —
  decía 142 y es 147.
- [x] **2026-08-25 — Zion: medidas 145 / 50 x 50 / 19 / 142 mm y peso 26,9 g.**
- [x] **2026-08-25 — Zion: patillas de metal con terminales de acetato hechas a mano.** Ese detalle
  no está en ninguna fuente; lo aportó el founder y se puso en la descripción y en el callout
  principal porque es un diferenciador de confort real.
- [x] **2026-08-25 — Zion: el SDEMI es DRT15 y su SKU es 128746**, el mismo que el fabricante usa
  para el UB14. Mismo aspecto, distinto lente.
- [x] **2026-08-25 — Confirmado que el SBLK/S10 del Blozon sí es polarizado**, aunque en la lista de
  SKUs venía escrito sin el "POL".
- [x] **2026-08-25 — Le Groupie: medidas 141 / 50 x 50 / 14 / 140 mm, peso 20 g y los 4 SKUs**
  (125265, 125263, 125264, 125261). Es el más liviano del catálogo.
- [x] **2026-08-25 — Los 8 materiales de patilla: todos G-Flex.** Con eso el catálogo quedó sin
  ningún producto sin ese dato.
- [x] **2026-08-25 — Zion es redondo, Malice es cuadrado y para hombre** (los dos ya estaban
  cargados así).
- [x] **2026-08-25 — El STEELBLUE del Bruice se llama "azul metálico"**, no azul acero translúcido
  ni celeste.

## Reef 128 Yin (sol, seed 156, 2026-10-03)

- [x] **2026-10-03 — Medidas confirmadas por el founder: calibre 66, puente 17, patilla 110** (más ancho total 138 y alto total 46). Reemplazan las 67/114 de la marca.
- [x] **2026-10-03 — Forma: envolvente deportivo. UV400 en todos los anteojos de sol Reef. Bisagras con sistema flex. Lente gris oscuro en 017 y 018.**
- [ ] **Categoría del filtro del lente** (grabado de la varilla): sin dato, `lens_category` queda vacío. Bloquea: mostrar "categoría 3" y cualquier claim de categoría.
- [ ] **Peso** (balanza). Bloquea: `weight_grams` y cualquier claim de liviano.
- [ ] GTIN de la 011: sin unidad física, sólo figura en ML.
- [ ] En ML (lado del founder): re-subir las placas 03, 04 y 06 de los 8 colores; ficha "policarbonato"→TAC y "armazón de aluminio"→patillas de aluminio; ancho total 140→138; fotos propias de frentes (hoy sólo laterales de la marca).
- [ ] Confirmar de quién es la garantía de 1 año (fabricante u óptica) para el copy.

## Reef 129 Yang (sol, seed 157, 2026-10-03)

- [x] **2026-10-03 — Confirmado por el founder:** envolvente, UV400, categoría 3, bisagras metálicas con sistema flex, género hombre, medidas 66-16-110, alto de lente 43, ancho total 140.
- [ ] **GTIN de las cajas 011 a 016** (no hay en ningún doc; no derivarlos del 128). Bloquea: `gtin` por variante y schema.org.
- [ ] **Confirmar los nombres de color** (deducidos de las fotos de la marca): sobre todo si 013 y 014 son realmente distintas (ML dice 014 = frente gris oscuro mate) y si 012 es "plateado mate".
- [ ] **Peso** (balanza). Bloquea: `weight_grams` y cualquier claim de liviano.
- [ ] En ML (lado del founder): re-subir las placas de las 6 variaciones (`marketing/placas-ml/RESUBIR-reef-129/`); revisar que la ficha diga TAC y no "policarbonato"; fotos propias de frentes.

## Reef 177 Aerial (sol, 2026-10-05)

- [x] **2026-10-05 — Confirmado por el founder:** medidas 64-17-124, alto de lente 47, ancho total 143; envolvente deportivo, categoría 3, hombre, UV400; GTIN de las 4 variantes (C15 7790394208818, C09 7790394182163, C07 7790394164299, C11 7790394191141); C15/C07/C11 polarizados con AR interno; C09 espejada azul con AR interno.
- [~] **Fotos del 177:** el founder indicó usar las de Óptica Paesani (sólo perfil; la C07 comparte foto con la C11). Pendiente su visto bueno a las placas. Siguen sin existir fotos de frente ni fotos propias de las unidades.
- [x] **2026-10-05 — Bisagras: metálicas, sin flex** (confirmado por el founder).
- [ ] **Confirmar que la C09 NO es polarizada** (ML dice que no). Bloquea: `polarized` de esa variante y si el producto puede decir "polarizado" en título/H1.
- [ ] Peso (balanza). Bloquea: `weight_grams` y claims de liviano.
- [x] **2026-10-05 — Ancho total 143 confirmado por el founder** (la geometría plana 2×64+17=145 no aplica a un envolvente).
- [x] **2026-10-05 — C09 NO es polarizada** (confirmado por el founder).

## Reef 188 Octopus (sol, 2026-10-05)

- [x] **2026-10-05 — Confirmado por el founder:** envolvente, bisagras plásticas reforzadas, cat 3, UV400; C08 negro brillo polarizada con AR; C09 marrón brillo polarizada con AR; C14 negro mate sin polarizado ni AR; medidas 66-14-134, alto de lente 47, ancho total 141.
- [x] **2026-10-05 — C09 publicada en ML:** MLA2154432869, $154.370, stock 1, GTIN 7790394181722 (la gemela de catálogo MLA4031298022 se ignora).
- [x] **2026-10-05 — Género: hombre.**
- [x] **2026-10-05 — C14: lente gris oscuro, NO espejado.** El founder decidió usar la foto de la marca igual y no decir revo/espejado/azul para el lente. Pendiente opcional: foto propia de la unidad si algún día la quiere.
- [ ] Peso (balanza). Bloquea: `weight_grams` y claims de liviano (ML dice "liviano" en un título: no copiar).
- [x] GTIN de las 3: C08 7790394181715, C09 7790394181722, C14 7790394233278 (de ML).

## Reef 196 Reunión (sol, 2026-10-05) · CARGADO (seed 160)

- [x] **2026-10-05 — Confirmado por el founder:** cuadrado tipo wayfarer, unisex, bisagras plásticas reforzadas, UV400 y cat 3; medidas 56-19-137, altura total 49, ancho total 144; C10 negro brillo polarizado con AR; C11 negro mate polarizado con AR; C02 negro mate sin polarizar con AR interno (usa fotos de la C11).
- [x] **C02 en ML (2026-10-05):** subida como item aparte MLA4031305848 ($132.690, stock 2, GTIN 7790394181371, lente gris oscuro).
- [ ] GTIN de la C10 y la C11 (ML no los devuelve en las variaciones; el de la C02 ya está). Bloquea: nada, se carga sin `gtin`.
- [x] Lente de la C02: gris oscuro (ML, 2026-10-05).
- [ ] Peso. Bloquea: `weight_grams` y claims de liviano.

## Reef 193 Tortuga (sol, 2026-10-05)

- [x] **Confirmado por el founder:** cuadrado, hombre, UV400, cat 3, bisagras metálicas sin flex; 59-17-131, ancho total 144, altura de lente 52; AR interno en las 3; C11 negro mate polarizado, C2 negro mate espejado azul NO polarizado, C12 marrón polarizado.
- [x] **Foto del C11 (negro MATE):** la marca sólo tiene el 0007 (negro BRILLO); el founder ya la usa en ML, se usa igual en el sitio (2026-10-05). Si consigue la de mate, reemplazar.
- [x] **Publicado en ML (2026-10-05):** C11 MLA2155221487, C12 MLA2155221489, C2 MLA4032299650, con GTIN de las 3.
- [ ] Color del lente del C11 (se asume gris oscuro; el de ML dice solo "C11 - Negro Mate").
- [ ] Peso. Bloquea: `weight_grams` y claims de liviano.

## Reef 183 Bolero (sol, 2026-10-05)

- [x] **Confirmado por el founder:** 60-17-139, cuadrado deportivo, hombre, cat 3, UV400, bisagra metálica sin flex; sólo stock del C11 espejado azul, AR interno, sin polarizar.
- [ ] **Ancho total 148 / altura 49:** el mensaje decía "altura total 148, ancho total 49" (cruzados). Confirmar. Bloquea: medidas del seed y de la placa.
- [x] **Publicación de ML del C11 (2026-10-06):** MLA4034472062, $160.590, stock 3. **GTIN:** el que tiene (7791394273622) es el de la C2 del 193, probablemente copiado: confirmar el correcto. Bloquea: sólo el `gtin` del seed.
- [x] **Foto del C11 (2026-10-06):** la de Paesani (1200 px), placas hechas. Si el armazón real no es el de esa foto, avisar.
- [x] **Color/foto del C11 (2026-10-06):** negro mate con la foto de su publicación de ML (corregido; la de Paesani era otro armazón).
- [ ] Peso. Bloquea: `weight_grams` y claims de liviano.
- [x] **Color del armazón del C11:** negro mate (ML, 2026-10-06).
- [x] **Foto del C11 (2026-10-06):** el C11 es negro mate liso (rediseño del que era camuflado): se mantiene la foto de su publicación de ML.
- [ ] **Antirreflejo de C07, C09, C08 y C10:** el founder no lo sabe hasta tener los anteojos en la mano (2026-10-06); hoy no se afirma. Bloquea: sólo el copy de esas variantes.
- [ ] **Stock de C07, C09, C08 y C10** cuando reingrese: se sincroniza solo desde ML; revisar el title/meta de la ficha (ver SEO_STRATEGY).
- [x] **Medidas de C07, C09, C08 y C10 (2026-10-06):** las mismas del C11, confirmado por el founder.
- [ ] **Nombres de color de las 4 variantes viejas:** C09 "negro mate con detalle naranja", C08 "marrón transparente", C10 "gris oscuro transparente" son lo que se ve en la foto; ML las llama "Negro Mate", "Marrón" y "Gris Oscuro Transparente". Confirmar. Bloquea: sólo la etiqueta del selector.
- [x] **GTIN del C11 del 183 (2026-10-06):** 7791394273622 confirmado por el founder (cargado en Cloud y en el seed 162; coincide con el de la C2 del 193).

## Reef 155 Ali (sol, 2026-10-06)

- [x] **Confirmado por el founder:** clásico cuadrado hombre, bisagras plásticas, UV400, cat 3, inyección/policarbonato; 55-18-136, altura 44, ancho 139; C25 negro mate pol + AR, C24 negro mate + AR no pol, C14 espejado azul + AR no pol, C07 frente negro brillo/patillas rojas + AR no pol; lente gris oscuro salvo el espejado.
- [x] **Links de ML (2026-10-06):** C07, C01, C14, C24, C18 y C20 pasados por el founder; las publicaciones siguen pausadas (las activa después y el stock se sincroniza). Falta el link de la **C25** (asumida MLA1388774515 por GTIN).
- [x] **Marrón (2026-10-06):** la polarizada, ML `MLA1422986079` (0020; el founder la escribió "C02").
- [ ] **C25 vs "024 polarizado" de ML:** la publicación vieja MLA1388774515 se llama 024 pero es polarizada (GTIN 7791394253501); confirmar que es la C25. Bloquea: el mapeo C25.
- [ ] Peso. Bloquea: `weight_grams` y claims de liviano.
- [ ] **Antirreflejo de C18 (negro brillo pol) y C20 (marrón pol):** sin dato; no se afirma. Bloquea: sólo el copy de esas dos.
- [ ] **Placas de ML de C01, C18 y C20** cuando las active (las de C25/C24/C14/C07 ya están en `SUBIR-reef-155/`).

## Reef 161 Pulse (sol, 2026-10-07)

- [x] **Confirmado por el founder:** aviador metálico unisex, doble puente, bisagras metálicas flex, UV400, cat 3; 60-14-132, altura 49, ancho 140; AR interno en todas menos la C16; C08 espejado azul no polarizado; links de C08, C13, C14, C16 y C12.
- [x] **GTIN de la C14 (2026-10-07):** 7790394200867 (el de ML, 7894563230706, era un placeholder; corregir también en la publicación).
- [x] **Lente de C12 y C14 (2026-10-07):** gris verdoso las dos (ML decía verde y negro).
- [ ] Peso. Bloquea: `weight_grams` y claims de liviano.

## Reef 307 (sol, 2026-10-07)

- [x] **Confirmado por el founder:** deportivo hombre, bisagras plásticas, inyección, cat 3, UV400; 58-17-133, altura 47, ancho 144; C01 negro brillo lente gris AR no pol; C02 negro mate lente marrón POL sin AR; C03 azul mate espejado azul AR no pol.
- [x] **Publicado en ML (2026-10-07):** C01 MLA4040499154, C02 MLA2161555871, C03 MLA2161555873.
- [ ] **Corregir en ML la C02:** título (dice "C3 Espejados Azules"), atributo "con lente polarizada" (figura No) y GTIN (repite el de la C03). Pasar el GTIN correcto de la C02. Bloquea: sólo el `gtin` de la C02.
- [x] **C01 NO es polarizada (2026-10-07):** el founder la probó físicamente; la marca la declara polarizada pero manda lo suyo. El sitio ya la tiene `polarized:false`.
- [ ] Peso. Bloquea: `weight_grams` y claims de liviano.

## Reef 304 (sol, 2026-10-08)

- [x] **Confirmado por el founder:** cuadrado/rectangular deportivo hombre, inyección, bisagras plásticas reforzadas, cat 3; 62-18-118, altura 46, ancho 145; las 3 con AR interno; link de ML multivariante.
- [x] **Polarizado (2026-10-08):** ninguna de las 3 es polarizada (confirmado por el founder); el sitio ya las tiene `polarized:false`.
- [ ] **Colores de lente de C01 y C06** (se asumió gris por la foto de la marca) y GTIN de cada una (ML no los da por variación). Bloquea: sólo `lens_color` y `gtin`.
- [ ] Peso. Bloquea: `weight_grams` y claims de liviano.
- [x] **Varilla del 304 (2026-10-08):** 118 mm es lo que dice el armazón (confirmado por el founder; la marca también). Queda como está.

## Reef 299 Pier (sol, 2026-10-08)

- [x] **Confirmado por el founder:** cuadrado deportivo hombre, bisagra plástica reforzada, cat 3; 58-20-134, altura 49, ancho 148; todas polarizadas; C005 Raised = polarizado + espejado azul + AR interno; links de ML.
- [x] **¿La segunda variación de MLA2583781810 es la C04 (negro con patillas rojas)?** ML la nombra sólo "Cuadrado Semi-envolvente". Bloquea: el `model_code`/`frame_color` de esa variante (hoy C04, negro con patillas rojas, lente gris). **Confirmado por el founder 2026-10-08: es la C04.**
- [ ] **AR de C03 y C04:** el founder sólo lo afirmó para la C05; no se afirma en las otras. Bloquea: el copy de esas dos.
- [ ] **Colores de lente de C03 (verde) y C04 (gris)** según ML y la foto; confirmar. Bloquea: sólo `lens_color`.
- [ ] **GTIN de C03 y C04** (ML no los da por variación). Bloquea: sólo `gtin`.
- [ ] Peso. Bloquea: `weight_grams` y claims de liviano.


## Reef 295 AI Design (seed 169)
- [ ] **¿Querés placa de medidas (`medidas.jpg`) para el sitio?** La plantilla supone dos lentes con puente; este modelo tiene un lente único de 130 mm sin puente. Bloquea: sólo esa imagen (el seed va sin ella).
- [ ] **AR interno de C01, C03 y C04:** ML no lo dice y no se afirma. Bloquea: el copy de esas versiones.
- [ ] **GTIN de la C01** (ML marca "sin código"). Bloquea: sólo `gtin` de esa variante.
- [ ] **Peso** de las 3 versiones. Bloquea: `weight_grams` y claims de liviano.

## Reef 219 Pupukea (seed 170)
- [ ] **Reactivar las publicaciones en ML** (founder 2026-10-08: sólo entró la C01, `MLA1423063411`, pausada por `out_of_stock` con 1 vendida: alcanza con cargarle stock para que se reactive; título congelado por la venta; la descripción actual dice "unisex" y nombra BTR600, conviene reemplazarla). Las 3: (C01 `MLA1423063411`, C03 `MLA1749154764`, C05 `MLA1438018327`): están pausadas con stock 0. Revisar también los precios ($111.190 / $142.700 / $109.990, de publicaciones pausadas). Bloquea: que el sitio muestre stock.
- [x] **C02 polarizada** (`MLA1749180790`): el founder confirmó 2026-10-08 que NO la tiene; no se carga.
- [ ] **ML titula la C05 "semiespejado azul"**; el founder confirmó 2026-10-08 que es ESPEJADA (el sitio ya dice espejado azul): corregir el título/atributo en ML.
- [ ] **¿Placa de medidas** para el sitio? La marca tiene una sola foto por color. Bloquea: sólo `medidas.jpg`.
- [ ] **Peso** de las 3 versiones. Bloquea: `weight_grams` y claims de liviano.

## Rusty Clevel receta (seed 172)
- [ ] **Alto del hueco del cristal** (medir con regla, no la altura total de 46 mm). Bloquea: el texto de progresivos en sitio y ML (si da 40 mm o más, la frase queda; si da menos, se ajusta).
- [ ] **¿El lente demo trae filtro Blue Cut de verdad?** Rusty lo declara; en el Bruice se había desmentido. Bloquea: nada (hoy va "según el fabricante").
- [ ] **¿Incluye estuche y franela?** Se asumió la política universal. Bloquea: la línea "Incluye" del sitio y de ML.
- [ ] **Peso real con cristales** no hace falta; el del armazón (24,7 g) es dato de Rusty.
- [ ] **ML:** atributos `Con patillas flex: No` y el título propio de cada item; la publicación de la C1 no tiene GTIN.

## Rusty Penc receta (seed 179, 2026-10-15)
- [ ] **Foto de PERFIL de la SBLK (negro brillo)**: no existe en la web de Rusty (sólo el frente) y la que está en la publicación de ML es de 500 px. Si tenés el original, pasámelo. Bloquea: nada (la SBLK va en el sitio con la foto de frente y sin perfil).
- [ ] **Alto del hueco del cristal** (medir con regla, no los 47 mm de alto total). Bloquea: el texto de progresivos en sitio y ML (si da menos de 32 mm se saca "progresivo").
- [ ] **Bisagra flex**: comprobar con el armazón en mano que la patilla abra más de 90° con resistencia elástica y vuelva sola. Bloquea: la frase "bisagras metálicas con sistema flex" (si no, queda "bisagras metálicas").
- [ ] **¿Incluye estuche y franela?** Se asumió la política universal. Bloquea: la línea "Incluye" del sitio y de ML.
- [ ] **ML:** las 2 fotos de medidas que hay hoy en la publicación (48/23/135, de Rusty) están mal: reemplazarlas por la nueva `04-medidas.jpg` (47/17/134/140/47); cargar el SKU de cada variación (957010, 957011, 957012) y revisar el atributo de forma.

## Rusty Tuniti receta (seed 180, 2026-10-15)
- [x] **Foto de PERFIL de la C2 (azul)**: la pasó el founder el 2026-10-15 (`TUNITI_C2-_PERFIL_53-16-145.jpg` en la web de Rusty, con otro nombre de archivo); placas completas (6/6) y foto web subida.
- [ ] **Nombres de los colores** (los definí mirando las fotos: C1 violeta con detalles turquesa, C2 azul con detalles rojos, C3 transparente con detalles rojos y verdes). Bloquea: nada, pero si querés otros nombres hay que cambiarlos antes del seed.
- [ ] **Alto del hueco del cristal** (medir con regla, bajo el centro de la pupila). Bloquea: el ajuste fino del texto de progresivos (estimado 40-44 mm; el cat-eye pierde altura útil abajo).
- [ ] **ML:** agregar la C2 (SKU 960691) a `MLA2819287108`, género "Mujer", SKU en cada variación, reemplazar las fotos de medidas (decían ancho total 136) y la descripción vieja.

## Rusty Exile sol (seed 184, 2026-10-19)
- [ ] **SKU de las 2 variantes NO polarizadas** (MBLK/S10 y SBLK/S10 sin POL): hoy van con el código provisorio `EXILE-MBLK-S10` / `EXILE-SBLK-S10` (`sku` es NOT NULL). Bloquea: nada.
- [ ] **Peso del armazón** (el founder no lo pasó): se carga sin `weight_grams`. Bloquea: la línea de peso en la ficha y ML.
- [ ] **En qué cara va el antirreflex** de las no polarizadas (el founder dijo "vienen con antirreflex"): hoy el texto no dice "interno". Bloquea: el detalle del antirreflex en el sitio.
- [ ] **ML:** SKU en las 4 variaciones, corregir "Grilamid" por G-Flex, medidas (puente 22, patilla 145) y las fotos de medidas con 18/125; reemplazar las 2 descripciones.

## Vulk Saints receta (2026-12-16, seed 237)
- [ ] **669K/BLK (123134):** dijiste patillas negras; en las fotos de Vulk se ven azul marino. En la web quedó "Gris claro transparente" (patillas "oscuras"). Confirmar con la unidad.
- [ ] **123131:** publicar en ML y pasar el link para sumarlo a la web.
- [ ] **GTIN del 123130:** en ML figura `99123130`, que parece inventado. Revisar en la etiqueta.

## Vulk While (receta, 2026-12-16, cargado a la web, seed 235)
- [ ] **Color de C3 y C5:** las fotos (web y ML) muestran el C3 grafito y el C5 oro rosado; vos los llamás marrón mate y dorado. Comparar con la unidad; si no coinciden, rehacer las fotos en los dos lados.
- [ ] **GTIN** de los 3 colores (ML no tiene) y confirmar que incluye franela.

## Vulk Cratur y Vulk Banyin (receta, 2026-12-15, cargados a la web, seeds 233 y 234)
- [ ] **Banyin, color GOLDENROD (SKU 113012, `MLA2014898440`, pausada, stock 0, $84.932):** falta una foto buena de perfil y de frente, y confirmar el color real (ML dice naranja translúcido; la placa de Vulk lo muestra marrón verdoso translúcido con patillas marrón claro). Vulk no lo lista en su web y las fotos de ML miden 500 px. Bloquea sumar el 5º color; se agrega en un seed aparte.
- [ ] **ML, GTIN:** el de las publicaciones del Banyin está repetido (7790394234664 en 3 publicaciones, más un 7894561230081) y el de la MBLK del Cratur dice "00113120". No se cargó ninguno a la web; hace falta el código de barras real de cada caja.
- [ ] **ML, fichas del Cratur:** forma "Rectangular" → "Cuadrada", y SKU en 3 variaciones que no lo tienen. Fotos y descripción del Cratur (texto en `marketing/placas-ml/PUBLICACION-vulk-cratur.md`).
- [ ] **Banyin, ML:** subir el kit `SUBIR-vulk-banyin-sblue-sblk` a `MLA2014741578`. El link que pasaste para S.BLUE (`MLA1730679507`) es de catálogo/otro vendedor y no se usa.
- [ ] **Cratur, foto de CRY:** es una recreación hecha con Gemini/AGY a partir de fotos de un revendedor (las de Vulk no corresponden). Confirmar que coincide con tu unidad real.

## Vulk Activist BIO-40 POL y BIO-42 (2026-12-15, publicados en ML y cargados a la web, seed 232)
- [x] Precio, stock, SKU y GTIN de las dos: resueltos (ML: $78.744; 107107 stock 1, GTIN 7791709050337; 107108 stock 3, GTIN 7791709050313).
- [ ] **Corregir a mano en ML:** la ficha del BIO-40 (`MLA2297459093`) dice material del armazón Grilamid (es todo acetato, confirmado 2026-12-15) y la del BIO-42 (`MLA2297413763`) dice alto de lente 3,8 cm (valen 49-23-140, alto total 46, ancho 143). Bloquea: nada en la web; es para que ML y web digan lo mismo.
- [ ] **Peso** de las dos (si lo pesás; si no, quedan sin `weight_grams`).
- [ ] **Transmitancia real de la lente celeste** (% de luz) del BIO-42. Bloquea: cualquier frase sobre uso nocturno.
- [ ] Guardar la **foto de la factura** (respaldo de "Hecho en Italia", que la web dice una vez) y, si la caja o la patilla traen el origen impreso, sacarle foto.

## Vulk Activist BIO-40 POL (2026-11-17, kit armado, histórico: ya publicado y cargado)
- [ ] **Precio y stock** del BIO-40 POL. Bloquea: publicar en ML y la carga web.
- [ ] **GTIN** (caja/etiqueta). Bloquea: el campo GTIN en ML.
- [x] "Hecho en Italia" (factura del founder) y "biodegradable" (página oficial de Vulk, ACTIVIST): resueltos 2026-11-17. Guardar foto de la factura como respaldo. Pendiente menor: si el estuche/paño de su unidad son reciclados (Vulk dice que sí) para sumarlo a "Qué incluye".
- [ ] **Peso** del armazón (si lo pesás; si no, se carga sin `weight_grams`).
- [ ] **BIO-42:** faltan SKU, medidas, categoría, precio y stock cuando se lo trabaje.
- [ ] **Fotos para placas nuevas del BIO-40:** (1) cenital con celular, luz pareja sobre hoja blanca: anteojo + estuche + franela de tu unidad; (2) macro de la patilla interior (leyenda grabada) y de la bisagra/remache. Bloquea: las placas "Qué incluye" y "Detalle". Si el estuche y el paño son los reciclados de la línea Activist, avisar para sumarlo a "Qué incluye".
- [ ] **Placas 06 de otros kits Vulk** (Glory Box y probablemente más) dicen "Armazón liviano y cómodo": definir si se reemplazan en ML. Bloquea: nada, pero va contra la regla de no decir "liviano".

## Vulk Activist BIO-42 (2026-11-17, histórico: ya publicado y cargado)
- [ ] **Precio, stock y GTIN** del BIO-42 (SKU 107108). Bloquea: publicar en ML y la carga web.
- [ ] **Transmitancia real de la lente celeste (% de luz)** en la etiqueta/certificado del fabricante. Bloquea: cualquier frase sobre uso nocturno; hoy la descripción sólo dice "uso diurno".
- [ ] **Confirmar que van en publicación APARTE del BIO-40** (cat. 1 vs cat. 3). Bloquea: nada, es la recomendación.

## Vulk Crimson (2026-11-17, kit del BROWN/G.BLUE armado; faltan SDEMI y la carga web)
- [ ] **Precio, stock y GTIN** del BROWN/G.BLUE (194178) y del SDEMI/DRWG15C3 POL (194172). Bloquea: publicar en ML.
- [ ] **Categoría real de la lente celeste degradé** (BROWN/G.BLUE) y de la amarilla (DR75): vos dijiste cat 3 para todo; el optical-expert dice que celeste claro y amarillo suelen ser cat 1-2. Mirá la etiqueta/ficha. Bloquea: poner la categoría en ML, placas y web.
- [ ] **Fotos del SDEMI/DRWG15C3 POL (194172):** Vulk ya no lo lista; las pasás vos. Bloquea: kit de placas y carga web de esa variante.
- [ ] **Graduación:** ¿se puede adaptar lentes a los Crimson? No lo dijiste; no se nombra. Bloquea: la placa 05 y la frase.
- [ ] **ML, items existentes:** (a) altura de lente figura 4,8 cm y vos pasaste 43 mm; (b) el amarillo MLA2493325890 (bajo revisión, sin SKU, stock 2) ¿es el mismo que el DR75 pausado MLA1632607965?; (c) el DR75 pausado con stock 0.
- [ ] **Crimson SDEMI (194172):** aprobar las fotos generadas (comparar con el producto en mano), y pasar precio, stock, GTIN y confirmar la categoría de la lente verde. Bloquea: publicar en ML y la carga web de esa variante.
- [ ] **Crimson, correcciones en tus publicaciones de ML:** (1) la gris (MLA1470841299) no tiene SELLER_SKU: ponerle 194174; (2) la gris y la amarilla dicen altura de lente 4,8 cm: son 4,3 cm; (3) la SDEMI (MLA2297603973) dice material Acetato: ¿es G-Flex o acetato? (en la web quedó G-Flex); (4) la amarilla (MLA1632607965) dice material "grillamid", modelo "MBLK/DRT75" (es DR75) y tratamiento "Clásica". Bloquea: nada, pero ML y la web tienen que decir lo mismo.
- [ ] **Crimson, categoría de las lentes celeste (BROWN) y amarilla (DR75):** hoy sin categoría en la web. Si la etiqueta dice 3, se agrega; si dice 1 o 2, se agrega esa. Y la amarilla está pausada con stock 0: ¿la reponés?

## Vulk Cinema CRY/G.GREY POL (2026-11-17, fotos editadas; falta ML y carga web)
- [ ] **Cómo la publicás en ML:** ¿variación nueva dentro de la publicación del Cinema (MLA1695892216) o item aparte? Si es variación, ML pide color de armazón/varilla (transparente) y lente (gris degradé). Bloquea: el seed.
- [ ] **SKU (956951 según el catálogo del fabricante, confirmá con tu etiqueta), precio y stock.** Bloquea: la carga web.
- [ ] **Comparar la foto de perfil editada con tu unidad** (patilla lisa, VULK vertical en la bisagra, marca "Vulk P" en la lente). Bloquea: usarla como portada.
- [ ] **Cinema CRY: "Bisagras flexo" en las placas 03 y 06:** viene del catálogo oficial del modelo (seed 99); tu unidad tiene el bloque metálico con VULK. ¿Confirmás que es el sistema flexo? Si no, rehago esas dos placas sin esa frase. Y si se le pueden adaptar lentes graduadas, decímelo y sumo la placa 05.
- [ ] **Cinema CRY en ML:** la descripción de MLA4210088546 dice "Esta publicación reúne las versiones disponibles: elegí el color en las variantes" pero es un item de una sola variante: ajustar esa frase (te armo la versión si querés). Sigue pendiente confirmar "bisagras flexo" en tu unidad.

## Vulk Voices (2026-11-17, kits armados; falta publicar en ML y carga web)
- [ ] **Precio, stock y GTIN** de MBLK/B30 POL (969380) y SBLK/G16 POL (969381). Bloquea: publicar en ML y la carga web.
- [ ] **Logo de la patilla:** la foto oficial tiene una coronita plateada; mirá si tu unidad la tiene. Si es distinta, hay que editar la foto en Gemini. Bloquea: usar la portada.
- [ ] **Graduación:** ¿se puede adaptar lentes a los Voices? No lo dijiste; no se nombra. Bloquea: la placa 05 y la frase.
- [ ] **Voices en ML:** las dos están como items separados con GTIN "Otra razón". Si querés, las agrupo en una multivariante (título y descripción ya armados en `PUBLICACION-vulk-voices.md`); si no, quedan así. Sigue pendiente comparar el logo de la patilla con la foto oficial.

## Vulk Dieven L.GREY/G.GREEN (2026-11-17, fotos recoloreadas; falta publicar y cargar)
- [ ] **¿Es polarizada y qué categoría?** La ficha de Vulk sólo dice policarbonato y UV; las otras variantes del Dieven en la web son polarizadas (cat 3). Bloquea: título, callouts y descripción.
- [ ] **Precio, stock, GTIN y link de ML** de la L.GREY/G.GREEN (SKU 116088). Bloquea: publicar y la carga web.
- [ ] **Comparar las fotos recoloreadas con tu unidad** (marco gris claro translúcido, lentes verde oscuro degradé). Bloquea: usarlas de portada.
- [x] **Dieven L.GREY/G.GREEN:** publicado en ML y cargado en la web (seed 209). Sigue pendiente: GTIN (en ML figura sin dato) y comparar las fotos recoloreadas con tu unidad.

## Vulk Yester (2026-11-18, arrancado; faltan todos los datos)
- [ ] **3 variantes:** SKU, color de frente / patillas / lente, polarizado y categoría de cada una. Bloquea: todo el kit.
- [ ] **Medidas que midas vos** (calibre-puente-varilla, altura total, ancho total), peso, material del armazón y tipo de bisagra. Bloquea: placa de medidas, descripción y carga web. (Lo de la publicación vieja de ML —redonda, Grilamid— no se usa.)
- [ ] **Fotos:** de tu unidad o link de una óptica con las del fabricante; Vulk ya no lo tiene en su sitio. Bloquea: portadas.
- [ ] **ML:** la publicación vieja (MLA1468877674) está pausada y en revisión; ¿la corregís o publicás nuevas? Pasame los links si ya están.
- [ ] **Yester (actualización 2026-11-18):** ya tengo las 4 variantes y las medidas. Falta: precio, stock y GTIN de las 4; las fotos de la CRY LT BRN/T16 (969777); mirar si la patilla lleva coronita; confirmar peso (la ficha de Vulk dice 20 g); y si las 3 polarizadas van en una multivariante o como items separados.
- [ ] **Yester CRY LT BRN/T16:** foto recreada en Gemini (marco champán/caramelo, lente marrón degradé suave): compararla con tu unidad y decirme si el marrón del marco y de la lente va bien o ajusto. Falta además precio, stock y GTIN.

- **Yester CRY LT BRN/T16, perfil (2026-11-18):** quedó la v10 (patilla cercana lisa, corona dorada chica) como definitiva; el grabado de la patilla del fondo se descartó. No hace falta nada más de tu parte para las fotos de la CRY. Bloquea: nada.

- **Yester polarizadas (2026-11-18, seed 210 aplicado):** RESUELTO: precio ($102.058), stock (SBLK 3, MDEMI 2, MBLK 3) y GTIN de las 3 polarizadas, y la decisión de publicarlas como items simples (verificado por API: MLA2300345537, MLA2300333241, MLA2300370887). SIGUE PENDIENTE: (a) publicar la CRY LT BRN/T16 (969777) con su precio, stock y GTIN y pasar el link; (b) coronita en la patilla de las polarizadas: las fotos oficiales muestran una coronita plateada, mirá tu unidad y decime si es igual; (c) peso real (20 g es el de la ficha de Vulk). Bloquea: (a) la 4ª variante; (b) y (c) nada.

- **Yester CRY en ML (2026-11-18, seed 211 aplicado):** el item MLA2300374329 quedó con el SKU "9697777" (un 7 de más): corregilo a 969777 en ML. El GTIN quedó vacío ('Otra razón'): si tenés el código de barras de la caja de la CRY, cargalo y pasámelo. Sigue pendiente de las polarizadas: coronita de la patilla y peso real (20 g de la ficha de Vulk). Bloquea: nada.

## Vulk Merge (2026-11-18, arrancado)
- [x] **Fotos de frente:** resuelto el 2026-11-20 sin Gemini con el frente oficial de la home de Vulk (640 px, ampliado: queda algo suave). Si tenés un frente real de tu unidad en alta (de frente, sobre papel blanco, sin flash), pasalo y rehago la 02 y el frente web. Bloquea: nada.
- [ ] **Multivariante o items separados** en ML; **precio, stock y GTIN** de las 2 y los links cuando publiques. Bloquea: el seed 212.
- [ ] **Confirmar medidas:** cargué ancho total 145 / alto total 43 (vos las escribiste al revés). Si es al revés de verdad, avisame.
- [ ] **Coronita/logo en la patilla:** mirá tu unidad contra la foto oficial.

- **Vulk Merge (2026-11-20, seed 212 aplicado):** RESUELTO: publicación en ML (2 items simples), precio ($133.245), stock (3 y 3) y fotos. SIGUE PENDIENTE: (a) GTIN de la C2 (969911) y de la C3 (969912): en ML no aparece cargado; si tenés el código de barras de la caja, pasámelo o cargalo; (b) mirá la patilla de tu unidad contra la foto oficial (coronita/logo); (c) opcional: un frente propio en alta para rehacer la placa 02 y el frente web (hoy es la foto de Vulk de 640 px ampliada). Bloquea: nada.

## Vulk Deserve Sienna (2026-11-20, kit hecho)
- [x] **Publicar en ML:** hecho (MLA4223912450, $94.085, stock 2), seed 213 aplicado el 2026-11-20.
- [ ] **Corregir en ML el SKU del Sienna:** quedó "112939" y es 112938 (el de Vulk y el de la base). Bloquea: nada.
- [ ] **GTIN** del Sienna: en ML quedó vacío; si tenés el código de barras de la caja, cargalo o pasámelo. Bloquea: nada.
- [ ] **Altura:** en ML pusiste 5,2 cm de altura de lente y en la web el Deserve tiene alto total 58 mm (medida tuya, coincide con Vulk). ¿Son dos medidas distintas (lente 52 / total 58)? Si es un error, decime cuál vale.
- [ ] **Peso** de la unidad (no figura en Vulk ni en la base del Deserve). Bloquea: nada.

## MDEMI/DRT04 POL, SKU 960802 (2026-11-20, arrancado sin modelo)
- [x] **Nombre del modelo:** es una variante nueva del Booping (2026-11-20).
- [x] **Fotos:** recreadas en Gemini desde las fotos oficiales del Booping negro y tus fotos reales; el kit está en `SUBIR-vulk-booping-mdemi`. Revisá `ml/01-perfil.jpg` y `02-frente.jpg` contra tu unidad.
- [x] **Medidas:** las del Booping ya cargadas (52-21-143, alto 52).
- [ ] **Publicar en ML** (variación nueva del item MLA1440036743 o item aparte) y pasarme precio, stock, GTIN y el link. Bloquea: el seed 214.

## Booping: imágenes de ML (2026-11-21)
- [ ] **Reemplazar en ML las fotos de las 4 variaciones** del item MLA1440036743 con los kits `SUBIR-vulk-booping-lpink`, `-mblkdrt03`, `-mblkg15` y `-brown` (y la MDEMI cuando la publiques). Bloquea: nada.

- **Booping MDEMI (2026-11-21, seed 214 aplicado):** RESUELTO: publicación como 5ª variación (SKU 960802, $93.955, stock 3). SIGUE PENDIENTE: pegar la descripción conjunta en MLA1440036743 y el GTIN de la MDEMI si tenés el código de barras. Bloquea: nada.

## Vulk Ombuxe (2026-11-21, kit de la C17 hecho)
- [x] **Polarizadas:** NO (confirmado 2026-11-21). **Frente biodegradable:** confirmado.
- [x] **Fotos de la C28** (SKU 957127, era la "C29" por error): recibidas, corregidas del exceso de brillo y kit hecho en `SUBIR-vulk-ombuxe-c28`. Falta tu OK mirando la 01 contra tu unidad.
- [ ] **Medidas:** Vulk publica 55-18-140 (ancho 147) para la C28; vos pasaste 56-18-145 y ancho 149 (y la unidad grabada dice 56□18 145). Cargo las tuyas; avisame si querés otra cosa.
- [ ] **Subir la C17 a ML** con el kit `SUBIR-vulk-ombuxe-c17` y pasarme precio, stock, GTIN y el link. Bloquea: el seed 215.
- [x] **Forma del armazón:** aviador cuadrado con doble puente (confirmado 2026-11-21).
- [ ] **Multivariante o items separados** para C17 y C28.

## Vulk Ombuxe (2026-11-21, seed 215 aplicado)
- [x] Publicación en ML (variaciones C17 y C28 del item MLA2190885294, $136.819, stock 2 c/u) y seed aplicado.
- [ ] **Material de lente en ML:** dice Policarbonato y la unidad es CR39 (no pueden ser los dos). Corregilo en ML si el campo te deja; en la web va CR39. Bloquea: nada.
- [ ] **Categoría del degradé de la C28:** cargué cat 3 de la etiqueta de tu unidad; si querés cerrarlo, consulta puntual a Vulk. Bloquea: nada.
- [ ] **Variaciones viejas del item de ML (C16 negro brillo/gris oscuro degradé, C24 carey/celeste degradé, C21 marrón claro/brown gradient, stock 0):** si las querés en la web pasame SKU, fotos y confirmación; hoy no están cargadas.
- [ ] **Tests rápidos antes de insistir con el copy:** rotar la lente frente a una pantalla (confirma 'no polarizado'), confirmar que el frente es acetato y mirar si la etiqueta trae leyenda de 'no apto para conducir'.
- [ ] **GTIN** de la C17 y la C28 si tenés el código de barras.

## Vulk Reporter MBLU/DRT25 POL, SKU 194162 (2026-11-21, kit hecho)
- [ ] **Mirar las placas del Reporter contra tu unidad** (marco azul marino y lentes oscuras hechos en Gemini); si querés las lentes aún más oscuras o el marco en otro tono, avisame. Bloquea: nada.
- [x] **Publicar en ML:** hecho (item MLA1866713114, variación 208655229341, $95.097, stock 2, verificado por API 2026-11-21). Falta el **GTIN**; no bloquea el seed 216.
- [x] **ML, campo "Diseño" de la variación azul:** corregido y verificado el 2026-11-28 (ver abajo).
- [x] **SKU:** Vulk publica 129261; cargado el tuyo, 194162 (seed 216 aplicado 2026-11-21).
- [ ] **Peso del Reporter MBLU:** Vulk publica 24,7 g; pesalo con balanza y pasame el número (hoy la ficha va sin peso). Bloquea: el chip de peso de esa variante.
- [x] **Reporter LGREY/DRT03 (SKU 129260):** el founder confirmó 2026-11-21 que la lente es gris degradé; corregido a `gris-degrade` y agregado el label "Gris claro" para el armazón.
- [x] **Graduación:** el founder confirmó 2026-11-21 que el Reporter se puede graduar; el copy dice "admite lentes con graduación" y `prescription_adapter` queda en true.

## Vulk Netaglio (receta), 3 variantes: MRED 125576, MBLK 125571, CRY 125572 (2026-11-24, kits de ML hechos)
- [x] **Medidas, peso, forma y género:** pasados el 2026-11-24 (51-20-140, alto 46, ancho 144, 17,9 g, rectangular, unisex, G-Flex, bisagras metálicas flex).
- [x] **Medidas del Reporter (ML vs web):** resuelto el 2026-11-28: valen 55-11-138 (pasaste las variantes viejas de ML a esas medidas).
- [x] **ML, "Diseño" de la variante azul del Reporter:** corregido a "Anteojo Cuadrado" y verificado por API el 2026-11-28.
- [ ] **ML, dos tipeos de medidas del Reporter:** negro mate lente gris oscuro dice ancho de lente "55 cm" (va 5,5); la de lente verde degradé dice varilla "138 cm" (va 13,8). Releído el 2026-11-28 después de tu "listo": siguen igual. Bloquea: nada.
- [x] **ML, SKU mal tipeados:** corregidos (112938 y 969777) y verificados por API el 2026-11-28.
- [ ] **ML, variantes sin stock del Reporter:** códigos universales que parecen de relleno (7894561230074, 7894561230081) y la gris claro con "Modelo detallado" MBLK/DRT04 y color de lente "LGREY/DRT03". Corregir antes de reponerlas. Bloquea: nada.
- [x] **Link de la publicación de ML:** pasado el 2026-11-25 (`MLA1664343869`, 3 variaciones). Los `variation_code` salieron de la página; falta confirmar SKU y stock de CRY por la API cuando Supabase vuelva. Bloquea: el seed hasta esa verificación.
- [x] **Descripción de ML del Netaglio:** pegada por vos y verificada por API el 2026-11-28.
- [ ] **Forma en la ficha de ML del Netaglio:** sigue "Cuadrada"; va "Rectangular" (lo que dijiste). Bloquea: nada.
- [ ] **GTIN (leído por API 2026-11-28):** CRY tiene 008869986893 (dígito verificador correcto); MBLK tiene "00125571", que es el SKU con dos ceros y no pasa el dígito verificador; MRED vacío. Cargar el código de barras de la etiqueta o declarar que no tiene. Bloquea: nada.
- [ ] **Placas:** mirá las de `SUBIR-vulk-netaglio-{mred,mblk,cry}/ml` y decime si querés liso el grabado tenue de la patilla del fondo (roja y transparente). Bloquea: nada.

## Rusty Zubia (sol), 3 variantes: C1 970020, C2 970021, C3 970022 (2026-11-25, kits de ML hechos, seed 217 en borrador)
- [x] **C1 publicado en ML** (item simple `MLA4239644536`, $138.912, stock 3; leído de la página el 2026-11-25).
- [x] **Links de ML de C2 (970021) y C3 (970022):** no hace falta que los pases (decisión del founder, 2026-11-25): se rastrean por SKU con la API cuando Supabase vuelva.
- [x] **ML, "Material de la varilla" del Zubia:** puesto "Metal/Acetato" por vos y verificado por API el 2026-11-28 (3/3).
- [ ] **GTIN** de cada variante: en ML declaraste "Otra razón" (leído por API 2026-11-28); cargarlo sólo si la etiqueta trae código de barras. Bloquea: nada.
- [ ] **Peso:** Rusty publica 18,8 g y lo cargo como dato (regla 7); si lo pesás y es otro, avisame. Bloquea: nada.
- [ ] **Placas:** mirá las de `SUBIR-rusty-zubia-c1|c2|c3/ml` (el sello "POLARIZED" de la lente es de fábrica). Bloquea: nada.
- [ ] **Terminales de acetato:** en las fotos cambian de color por variante (carey claro, carey oscuro, verde jaspeado). No las cargué como dato porque no las describiste; decime si querés que figuren. Bloquea: nada.

## Rusty Decloc (sol), 3 variantes: C1 970030, C2 970031, C3 970032 (2026-11-25, kits de ML hechos)
- [x] **C1 del Decloc publicado en ML** (item simple `MLA2322131483`, $138.912, stock 1; leído de la página el 2026-11-25).
- [x] **C2 y C3 del Decloc en ML:** publicados y cargados (2026-11-26).
- [x] **ML, "Material de la varilla" del Decloc:** puesto "Metal/Acetato" por vos y verificado por API el 2026-11-28 (3/3).
- [ ] **GTIN** de cada variante: en ML declaraste "Otra razón" (leído por API 2026-11-28); cargarlo sólo si la etiqueta trae código de barras. Bloquea: nada.
- [ ] **Lente de C3:** dijiste "gris oscuro"; la foto de Rusty se ve con un leve degradé. Cargo `gris-oscuro` (sin degradé) siguiéndote a vos; avisame si es degradé. Bloquea: nada.
- [ ] **Placas:** mirá las de `SUBIR-rusty-decloc-c1|c2|c3/ml`. Bloquea: nada.

## Rusty Xold SIENNA/902 LTD (sol), SKU 126420 (2026-11-25, kit de ML hecho, seed 220 en borrador)
- [x] **Xold Sienna no es polarizada** (confirmado 2026-11-26) y tiene antirreflejo en la cara interna de la lente.
- [x] **Color real de la unidad:** confirmado con fotos el 2026-11-26: marrón caramelo translúcido.
- [x] **Publicar el Xold Sienna en ML:** hecho (2026-11-26).
- [ ] **GTIN:** en ML declaraste "Otra razón" (leído por API 2026-11-28); cargarlo sólo si la etiqueta trae código de barras. Bloquea: nada.
- [ ] **Graduación del Xold de sol:** la web ya decía "apto para lentes graduados" (todas las variantes); el seed 220 lo mantiene. Si no es así, avisame. Bloquea: nada.
- [x] **Fotos del Xold Sienna:** resuelto con la versión final del 2026-11-26.

## 2026-11-26: Supabase volvió
- [x] **Carga web de Zubia, Decloc y Netaglio:** hecha el 2026-11-26 (seeds 217, 219 y 218).
- [x] **ML, Zubia C3 (`MLA4239632260`):** corregido por el founder y verificado por API el 2026-11-28 (armazón "C3 - Plateados", lente "C3 - Gris Degrade").
- [x] **Xold Sienna publicado en ML** (`MLA4244494400`) y cargado en la web (seed 220, 2026-11-26).
- [x] **Xold Sienna: fotos elegidas** (2026-11-26): opción B (fábrica con color ajustado al real). Kit final hecho.

## Vulk Cratur (receta), 4 colores: 113120 MBLK, 113121 CRY, 113122 MBLU, 113123 LBLUE (2026-11-28, kits y descripciones hechos, sin carga web)
- [x] **Datos:** 53-19-145, alto 49, ancho 144, 17 g, cuadrado, unisex, frente G-Flex, patillas de acero con terminal de goma ajustable, bisagras integradas sin flex, mono/bi/progresivos (pasados el 2026-11-28).
- [x] **Publicaciones:** `MLA1896405660` (CRY, MBLU, LBLUE) y `MLA1896503994` (MBLK).
- [ ] **Actualizar fotos y descripciones en ML** (hoja `marketing/placas-ml/PUBLICACION-vulk-cratur.md`) y avisar. Bloquea: la carga en la web.
- [ ] **Ficha de ML:** forma "Rectangular" va "Cuadrada"; las 3 variantes sin SKU (113121, 113122, 113123); la MBLK dice "00113120". Bloquea: nada.
- [ ] **GTIN** de cada color. Bloquea: nada.

## Rusty Malice (sol), 3 variantes: 128902, 128900, 128901 (2026-12-02, placas y descripciones hechas; ya en web y en ML)
- [ ] **Actualizar las 3 publicaciones de ML** con las placas nuevas y la descripción de `marketing/placas-ml/PUBLICACION-rusty-malice.md`. Bloquea: nada.
- [ ] **Ficha de ML:** género "Hombre", "Con lente polarizada" (Sí en las dos S10, No en REVO BLUE) y SKU 128902 / 128900 / 128901. Bloquea: nada.
- [ ] **Fotos de mejor calidad:** las tuyas son de 900 px; si querés más nitidez hay que pedirlas al distribuidor. Bloquea: nada.
- [ ] **Lente plana en los frentes:** el SBLK brillo ya la tiene; el frente del MBLK/S10 (web y ML) conserva el degradé. ¿Lo igualo? Bloquea: nada.
- [ ] **SBLK con brillo (AGY):** mirá `marketing/placas-ml/SUBIR-rusty-malice-sblk-s10-brillo` y decime si lo usamos; si sí, reemplazo también las 2 fotos de la web. Bloquea: nada.

## Reef 5296 C005 (receta, hombre) (cargado en la web 2026-12-02, seed 223; ML `MLA4266657904`)
- [x] **Publicado en ML y cargado en la web.**
- [ ] **GTIN de ML dudoso:** dice 7795394261169 y no pasa el dígito verificador (debería terminar en 0); mirá el código de barras de la caja y corregilo en la ficha. Bloquea: nada.
- [ ] **Peso y SKU real** (uso `REEF5296-C05`). Bloquea: el dato de peso.

## (historial) Reef 5296 C005, antes de publicar
- [ ] **Publicar en ML** y pasar el link (precio y stock). Bloquea: la carga en la web.
- [ ] **SKU** (propuesto `REEF5296-C05`) y **peso**. Bloquea: el dato de peso.
- [ ] **Material del frente:** Reef lo indica como Grilamid TR90 y vos dijiste plástico; lo usé en las placas y la descripción, avisame si no. Bloquea: nada.

## Reef 5273 C04 Clip-on (receta, metal, hombre) (cargado en la web 2026-12-02, seed 222; ML `MLA4259453252`)
- [x] **Publicado en ML y cargado en la web.**
- [ ] **Ficha de ML:** género "Hombre" y forma "Cuadrada" (hoy "Sin género" y "Rectangular"); SKU `REEF5273-C04`. Bloquea: nada.
- [ ] **Peso y foto de frente** (con AGY o propia). Bloquea: nada.
- [ ] **Revisar la forma del Reef 5280:** se cargó como rectangular (pasaste "rectangular / cuadrado"); si preferís cuadrado, lo cambio. Bloquea: nada.

## (historial) Reef 5273 C04, antes de publicar
- [ ] **Foto de frente:** Reef no la tiene; mandá una foto real o pedí que la genere con AGY/Gemini. Bloquea: la placa 02 y la galería web.
- [ ] **¿El clip es rebatible?** En la foto aparece levantado y Reef lo describe así; si es correcto, lo sumo al texto. Bloquea: nada.
- [ ] **Publicar en ML** y pasar el link (precio y stock). Bloquea: la carga en la web.
- [ ] **SKU** (propuesto `REEF5273-C04`) y **peso**. Bloquea: el dato de peso.

## Reef 5280 Clip-on (receta, aluminio, hombre), 4 colores C1 a C4 (2026-11-30, cargado en la web, seed 221)
- [x] **Carga web:** aplicada y verificada el 2026-11-30.
- [ ] **Decir "subí"** para publicar el nombre correcto de los colores y el tamaño de las fotos (hasta entonces producción muestra los nombres sin tildes ni "con"). Bloquea: que la ficha se vea prolija.
- [ ] **C3 en ML:** la descripción publicada dice "reflejos del asfalto, el agua y los vidrios"; sacar "y los vidrios" (corregido en la hoja). Bloquea: nada.
- [x] **Datos:** 52-17-148, alto 46, ancho 146, aluminio, doble puente, clip polarizado UV400 cat 3 con imanes, bisagras metálicas sin flex, plaquetas.
- [x] **C3 publicada** (`MLA4259424182`, stock 2, $240.790; verificada por API el 2026-11-30).
- [ ] **SKU** de los 4 colores: cargo `REEF5280-C01` a `C04` (convención Reef); si tienen código real, pasámelo. Bloquea: nada.
- [ ] **Peso.** Bloquea: el dato de peso en la ficha.
- [x] **Placas nuevas en C1, C2 y C4:** subidas y verificadas (2026-11-30).
- [ ] **Descripciones de C1, C2 y C4:** siguen las viejas; las nuevas están en `marketing/placas-ml/PUBLICACION-reef-5280.md`. Material "Aluminio", género "Hombre" en las 4. Bloquea: nada.
- [ ] **ML, color de la C3:** dice clip "Cristal Azul Oscuro" y vos dijiste gris oscuro (Reef indica lente acrílica). Bloquea: nada.
- [ ] **GTIN:** C1 y C4 tienen el mismo (7791394256267); mirar las etiquetas. Bloquea: nada.
- [ ] **Progresivos y bifocales:** los dejé como en tus publicaciones actuales; confirmalo. Bloquea: nada.

## 🔄 Rusty Zaedit REVO BLUE sin polarizar (SKU 127064) — publicado en ML (MLA2421394951) y cargado en la web (seed 238, 2026-12-21)
- [ ] **GTIN** (en ML figura "Otra razón"). No bloquea nada.
- [ ] Confirmar con la unidad real el **antirreflejo en la cara interna** si cambia de proveedor/lote: hoy es dato tuyo, no figura en la ficha del fabricante.

## 🔄 Rusty Valley (seed 239, aplicado; MLA4370556074)
- [ ] **¿Admite lentes graduadas?** Mientras no lo digas, la ficha oculta esa pregunta frecuente. Bloquea: nada.
- [ ] **SKU de las polarizadas:** pasaste 110200/110201; ML y la web de Rusty dicen 968100/968101. Cargo los tuyos. Bloquea: nada.
- [ ] **Medidas en `MLA1513210149`:** dice 56-21 y alto 44; las tuyas son 53-18 y 50.

## ⏳ Rusty Jackie 23 (seed 240)
- [ ] **Peso** (la ficha sale sin ese dato).
- [ ] **¿Admite lentes graduadas?** Mientras tanto la FAQ de receta está oculta.
- [ ] **`MLA1732594802`:** en la ficha de ML el modelo figura como "The Maker"; es Jackie 23.
