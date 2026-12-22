/**
 * Etiqueta legible de una variante a partir de sus `attributes` (frame_color,
 * lens_color, size, model_code). Compartido entre el selector de variantes
 * de la PDP y el detalle de pedido (admin + cliente) — mismo dato,
 * mismo criterio de lectura en todos lados.
 */

export type VariantAttributesJson = Record<string, unknown>;

const FRAME_COLOR_LABELS: Record<string, string> = {
  negro: 'Negro',
  // Reef 299 Pier (seed 168): 3 slugs nuevos (frente + patillas cambian juntos); los lentes verde, gris y azul-espejado ya existen.
  'gris-oscuro-mate-patillas-verdes': 'Gris oscuro mate con patillas verdes',
  'negro-patillas-rojas': 'Negro con patillas rojas',
  'gris-celeste-degrade': 'Gris y celeste degradé',
  // Reef 304 (seed 167): un frame nuevo (negro arriba que baja a turquesa); negro-mate y negro-brillo ya existen.
  'negro-turquesa-degrade': 'Negro y turquesa degradé',
  // Reef 161 Pulse (seed 165): 5 slugs nuevos (aviador de metal: frente + terminales).
  'dorado-detalles-azules': 'Dorado con detalles azules',
  'plateado-terminales-blancas': 'Plateado con terminales blancas',
  'plateado-terminales-negras': 'Plateado con terminales negras',
  'dorado-detalles-ocre': 'Dorado con detalles ocre',
  'peltre-terminales-azules': 'Peltre con terminales azules',
  // Reef 155 Ali (seed 164): un slug nuevo; negro-mate, negro-brillo, marron-transparente, gris-oscuro, azul-espejado y marron ya existen.
  'negro-brillo-patillas-rojas': 'Negro brillo con patillas rojas',
  'negro-brillo-patillas-marrones': 'Negro brillo con patillas marrones',
  // Reef 183 Bolero (seed 163): un slug nuevo; negro-brillo, negro-mate, marron-transparente y gris-oscuro-transparente ya existen.
  'negro-mate-detalle-naranja': 'Negro mate con detalle naranja',
  'negro-mate-detalles-verde-lima': 'Negro mate con detalles verde lima',
  // Reef 188 Octopus (seed 159): dos slugs nuevos; negro-brillo, gris-oscuro y marron ya existen.
  'negro-mate-patillas-azules': 'Negro mate con patillas azules',
  'negro-mate-patillas-rojas': 'Negro mate con patillas rojas',
  'marron-brillo-patillas-marron-crema': 'Marrón brillo con patillas marrón y crema',
  // Reef 177 Aerial (seed 158): un slug nuevo; negro-mate, negro-brillo, gris-oscuro y azul-espejado ya existen.
  'azul-mate-detalles-celestes': 'Azul mate con detalles celestes',
  // Mormaii Suva receta (seed 192): un slug nuevo; negro-brillo, negro-mate y azul-mate-y-turquesa ya existen.
  'negro-mate-con-azul': 'Negro mate con azul',
  // Mormaii Fiji sol (seed 190): cinco slugs nuevos (el color se nombra por frente + patillas porque cambian juntos).
  'negro-brillo-patillas-gun-celeste': 'Negro brillo con patillas gun y celeste',
  'negro-mate-patillas-negras-punta-gris': 'Negro mate con patillas negras y punta gris',
  'marron-degrade-patillas-doradas': 'Marrón a transparente con patillas doradas',
  'negro-mate-patillas-gun-rojo': 'Negro mate con patillas gun y rojo',
  'beige-translucido-patillas-doradas': 'Beige translúcido con patillas doradas',
  // Mormaii Carmel 2 sol (seed 189): dos slugs nuevos; negro-mate ya existe, lentes verde-oscuro/gris-oscuro/marron ya existen.
  'negro-mate-degrade-marron': 'Negro mate degradé a marrón',
  'azul-mate-tonos-turquesa': 'Azul mate con tonos turquesa',
  // Mormaii Foz sol (seed 198): tres slugs nuevos de armazón; los lentes verde-g15 y gris-oscuro ya existen.
  'gris-muy-oscuro-mate': 'Gris muy oscuro mate',
  'azul-oscuro-mate-patillas-turquesa': 'Azul oscuro mate con patillas turquesa',
  'gris-translucido-mate': 'Gris translúcido mate',
  // Vulk Platz sol (seed 201): un slug nuevo de armazón; el lente verde-degrade ya existe.
  'beige-brillo': 'Beige brillo',
  // Vulk Glory Box sol (seed 205): un slug nuevo de armazón; negro-brillo, marron-brillo y rosa-palido-caramelo ya existen.
  'carey-brillo-patillas-negro-brillo': 'Frente carey brillo con patillas negro brillo',
  // Vulk Voices (seed 208): dos slugs nuevos de armazón (patillas negro brillo con interior transparente).
  'negro-mate-patillas-negro-brillo-interior-transparente': 'Negro mate con patillas negro brillo e interior transparente',
  'negro-brillo-patillas-interior-transparente': 'Negro brillo con patillas de interior transparente',
  // Vulk The Phone sol (seed 203): dos slugs nuevos de armazón; negro-brillo y marron-brillo ya existen.
  'gris-azulado-transparente': 'Gris azulado transparente',
  'rosa-palido-caramelo': 'Rosa pálido con caramelo',
  // Vulk Brocg receta PRUSSIAN BLUE (seed 231): un slug nuevo; negro-mate, carey-brillo-patillas-negro-brillo y gris-claro ya existen.
  'azul-gris-oscuro': 'Azul gris oscuro',
  // Vulk Activist BIO-42 (seed 232): un slug nuevo de armazón; negro-brillo-patillas-interior-transparente y los lentes gris-oscuro y celeste ya existen.
  'negro-mate-patillas-transparentes': 'Negro mate con patillas transparentes',
  // Vulk While receta (seed 235). Terminales iguales en los 3 colores: no van en el slug.
  'bordeaux-mate': 'Bordeaux mate',
  'marron-mate': 'Marrón mate',
  // Vulk Cratur receta (seed 233): el color incluye las patillas de acero.
  'negro-mate-patillas-gris-oscuro-mate': 'Negro mate con patillas gris oscuro mate',
  'azul-mate-patillas-gris-oscuro-mate': 'Azul mate con patillas gris oscuro mate',
  'celeste-claro-transparente-patillas-dorado-mate': 'Celeste claro transparente con patillas dorado mate',
  'cristal-patillas-dorado-claro': 'Cristal transparente con patillas dorado claro',
  // Vulk Banyin receta (seed 234). `azul-gris-oscuro` (Brocg) es otro color: sólido y sin patillas.
  'azul-gris-oscuro-translucido-patillas-negro-brillo': 'Azul gris oscuro translúcido con patillas negro brillo',
  // Mormaii High 4 receta APE (seed 188): un slug nuevo (frente negro brillo + patillas azul oscuro translúcido).
  'negro-brillo-patillas-azul-oscuro-translucido': 'Negro brillo con patillas azul oscuro translúcido',
  // Rusty Burrout receta (seed 177): dos slugs nuevos.
  'negro-mate-detalles-rojos': 'Negro mate con detalles rojos',
  'azul-mate-detalles-negros': 'Azul mate con detalles negros',
  // Rusty Midwest receta (seed 178): 'negro-mate-detalles-rojos' ya existe (Burrout); dos slugs nuevos.
  'negro-mate-detalles-azul-oscuro': 'Negro mate con detalles azul oscuro',
  'transparente-detalles-negros': 'Transparente con detalles negros',
  // Rusty Tuniti receta (seed 180): tres slugs nuevos.
  // Rusty Zinz receta 0096 (seed 182): un slug nuevo.
  'azul-brillo-patillas-negro-brillo': 'Frente azul brillo con patillas negro brillo',
  // Rusty Patien receta MDEMI-MBLK (seed 183): un slug nuevo.
  'carey-mate-patillas-negro-mate': 'Frente carey mate con patillas negro mate',
  'violeta-detalles-turquesa': 'Violeta con detalles turquesa',
  'azul-tonos-rosa-y-salmon': 'Azul con tonos rosa y salmón',
  'transparente-detalles-rojos-y-verdes': 'Transparente con detalles rojos y verdes',
  // Reef 129 Yang (seed 157): sólo 2 slugs nuevos; los demás se reutilizan del 128 (describen la apariencia).
  'gris-oscuro-mate-patillas-plateadas': 'Gris oscuro mate con patillas plateadas',
  'plateado-mate-patillas-plateadas': 'Plateado mate con patillas plateadas',
  // Reef 128 Yin (seed 156): el color se nombra por frente + patillas porque cambian juntos.
  'peltre-patillas-plateadas': 'Peltre con patillas plateadas',
  'peltre-patillas-gris-claro-mate': 'Peltre con patillas gris claro mate',
  'peltre-patillas-negras': 'Peltre con patillas negras',
  'negro-patillas-negro-azul': 'Negro con patillas negro y azul',
  'plateado-patillas-negras': 'Plateado con patillas negras',
  'plateado-patillas-negras-logo-naranja': 'Plateado con patillas negras y logo naranja',
  'dorado-brillo-patillas-plateadas': 'Dorado brillo con patillas plateadas',
  'dorado-mate-patillas-plateadas': 'Dorado mate con patillas plateadas',
  // Vulk Merge (seed 212): frente de metal dorado, patillas de acetato.
  'dorado-patillas-negras': 'Dorado con patillas negras',
  'dorado-patillas-carey': 'Dorado con patillas carey',
  'negro-mate': 'Negro mate',
  'negro-brillo': 'Negro brillo',
  'negro-satinado': 'Negro satinado',
  carey: 'Carey',
  'carey-mate': 'Carey mate',
  'carey-mate-y-negro-mate': 'Frente carey mate / patillas negro mate',
  'negro-brillo-carey': 'Frente negro brillo / patillas carey',
  'steelblue-negro-mate': 'Frente azul acero / patillas negro mate',
  transparente: 'Transparente',
  'transparente-patillas-negras': 'Frente transparente / patillas negras',
  'gris-transparente': 'Gris transparente',
  'azul-mate': 'Azul mate',
  'azul-oscuro-mate': 'Azul oscuro mate',
  // Vulk Reporter LGREY/DRT03 (seed 43, ahora con label): armazón gris claro.
  'gris-claro': 'Gris claro',
  // Vulk Netaglio MRED (seed 218).
  'rojo-mate': 'Rojo mate',
  'gris-oscuro-transparente': 'Gris oscuro transparente',
  'azul-metalico': 'Azul metálico',
  'rosa-transparente': 'Rosa transparente',
  // Vulk Ombuxe C28 (seed 215): así la llama el founder en ML ("Rosa Claro Transparente").
  'rosa-claro-transparente': 'Rosa claro transparente',
  'marron-transparente': 'Marrón transparente',
  'marron-brillo': 'Marrón brillo',
  'marron-claro-transparente': 'Marrón claro transparente',
  'transparente-terminales-negros': 'Cristal transparente con terminales negros',
  'caramelo-transparente-patillas-rosa-palido': 'Frente caramelo transparente con patillas rosa pálido',
  'gris-claro-transparente': 'Gris claro transparente',
  'azul-patillas-negro-mate': 'Frente azul con patillas negro mate',
  'verde-oliva-patillas-negro-mate': 'Frente verde oliva con patillas negro mate',
  'negro-brillo-terminales-verdes': 'Negro brillo con terminales verdes',
  'carey-mate-terminales-verdes': 'Carey mate con terminales verdes',
  'gris-transparente-terminales-azules': 'Gris transparente con terminales azules',
  'rosa-oscuro': 'Rosa oscuro',
  'carey-oscuro': 'Carey oscuro',
  dorado: 'Dorado',
  plata: 'Plata',
  azul: 'Azul',
  marron: 'Marrón',
  blanco: 'Blanco',
  rojo: 'Rojo',
  verde: 'Verde',
  'negro-mate-y-gris-translucido': 'Frente negro mate / patillas gris translúcido',
  'azul-mate-y-turquesa': 'Frente azul mate / patillas turquesa',
  'transparente-y-negro-blanco': 'Frente transparente / patillas negro y blanco jaspeado',
  'azul-oscuro-mate-y-celeste': 'Frente azul oscuro mate / patillas celeste',
  'gris-turquesa-degrade': 'Gris a turquesa degradé',
  'gris-mate-y-naranja': 'Frente gris mate / patillas naranja',
  'azul-translucido': 'Azul translúcido',
  'negro-mate-detalles-marron': 'Negro mate con detalles marrón',
  sienna: 'Sienna transparente',
  cristal: 'Cristal transparente',
  'negro-mate-detalle-azul': 'Negro mate con detalle en varilla azul',
  'negro-mate-translucido': 'Negro mate translúcido',
  'verde-oliva': 'Verde oliva',
  'azul-oscuro': 'Azul oscuro',
  'azul-mate-translucido': 'Azul mate translúcido',
  'negro-mate-gris': 'Negro mate con gris',
  // Reef 5292 receta clip-on (seed 225).
  'negro-mate-terminales-negro-blanco': 'Negro mate con terminales negras y blancas',
  'negro-mate-terminales-rojas': 'Negro mate con terminales rojas',
  'azul-metalico-mate-terminales-azul-claro': 'Azul metálico mate con terminales azul claro',
  'gris-metalico-brillo-terminales-verde-fluor': 'Gris metálico brillo con terminales verde flúor',
  'gris-metalico-brillo-terminales-negro-marron': 'Gris metálico brillo con terminales negras y marrón',
  // Reef 5280 receta clip-on (seed 221).
  'plateado-mate-patillas-negro-mate-detalles-rojos': 'Plateado mate con patillas negro mate y detalles rojos',
  'azul-oscuro-detalles-turquesa': 'Azul oscuro con detalles turquesa',
  'marron-oscuro-mate': 'Marrón oscuro mate',
  // Reef 5273 receta clip-on (seed 222).
  'rojo-gris-oscuro-mate': 'Rojo con gris oscuro mate',
  // Reef 5296 receta (seed 223).
  'negro-brillo-patillas-gris-oscuro': 'Negro brillo con patillas gris oscuro',
  'rosa-translucido': 'Rosa translúcido',
};

const LENS_COLOR_LABELS: Record<string, string> = {
  'amarillo-fotocromatico': 'Amarillo fotocromático',
  gris: 'Gris',
  marron: 'Marrón',
  verde: 'Verde',
  azul: 'Azul',
  // Vulk Harry MBLK/CR51 (seed 202): lente celeste sólido (no degradé).
  celeste: 'Celeste',
  // Vulk Glory Box L.PINK/L.BROWN (seed 205): marrón claro sólido; gris-oscuro, marron y marron-degrade ya existen.
  'marron-claro': 'Marrón claro',
  // Vulk Crimson MBLK/DR75 POL (seed 206): lente amarilla sólida; gris-oscuro-degrade, verde-oscuro y celeste-degrade ya existen.
  amarillo: 'Amarillo',
  // Vulk The Phone (seed 203): dos degradés verdes nuevos; verde-oscuro y gris-oscuro-degrade ya existen.
  // Vulk Day Light IVORY/BP2021 (seed 204): marrón que vira a rojizo; `marron-degrade` no dice "rojizo".
  // Rusty Darlin L.Rose-Pink/GVP15 (seed 228): violeta arriba que baja a rosa.
  'violeta-rosa-degrade': 'Violeta a rosa degradé',
  'marron-rojizo-degrade': 'Marrón rojizo degradé',
  'verde-oscuro-degrade': 'Verde oscuro degradé',
  'verde-claro-degrade': 'Verde claro degradé',
  'marron-degrade': 'Marrón degradé',
  // Vulk Ombuxe C17 (seed 215): lente marrón caramelo liso; `marron-claro` es otro tono.
  'marron-caramelo': 'Marrón caramelo',
  'gris-degrade': 'Gris degradé',
  'verde-degrade': 'Verde degradé',
  'gris-oscuro': 'Gris oscuro',
  'gris-oscuro-degrade': 'Gris oscuro degradé',
  'sepia-degrade': 'Sepia degradé',
  'verde-oscuro': 'Verde oscuro',
  'celeste-degrade': 'Celeste degradé',
  'naranja-degrade': 'Naranja degradé',
  'azul-degrade': 'Azul degradé',
  'azul-espejado': 'Azul espejado',
  'espejado-azul': 'Azul espejado',
  'verde-espejado': 'Verde espejado',
  espejado: 'Espejado',
  // `espejado-rojo` ya lo usaba el Blozon (seed 96) sin entrada acá: caía al
  // fallback de title-case y renderizaba "Espejado Rojo" en vez de "Rojo espejado".
  'espejado-rojo': 'Rojo espejado',
  'espejado-dorado': 'Dorado espejado',
  'espejado-naranja': 'Naranja espejado',
  'verde-g15': 'Verde G15',
  'gris-verdoso': 'Gris verdoso',
  'rojo-degrade': 'Rojo degradé',
  'espejado-celeste': 'Celeste espejado',
  'espejado-rosado': 'Rosado espejado',
  'espejado-verde': 'Verde espejado',
  'gris-semi-espejado': 'Gris semi-espejado',
  // Mormaii Foz sol C05 (seed 198): lente semi espejada plateada.
  'plateado-semi-espejado': 'Plateado semi espejado',
  'azul-semi-espejado': 'Azul semi-espejado',
};

function toTitleCase(s: string): string {
  return s
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
    .join(' ');
}

function lookup(map: Record<string, string>, key: unknown): string | null {
  if (typeof key !== 'string') return null;
  if (map[key]) return map[key];
  return toTitleCase(key);
}

export function describeVariant(attrs: VariantAttributesJson): string {
  const frame = lookup(FRAME_COLOR_LABELS, attrs.frame_color);
  const lens = lookup(LENS_COLOR_LABELS, attrs.lens_color);
  const size = typeof attrs.size === 'string' ? attrs.size : null;
  // Cuarto slot, opcional: para cuando dos variantes comparten frente Y lente y
  // sólo las separa un tratamiento.
  //
  // Hoy NO lo usa ningún producto, y hay una razón que conviene leer antes de
  // volver a usarlo. Se agregó para el Vulk The Guardian, que tiene dos colorways
  // idénticas (las dos "Negro mate / Gris oscuro", una polarizada y la otra no,
  // con $8.720 de diferencia). El founder lo sacó mirando la fila renderizada: en
  // la UI real cada fila ya muestra el badge POLARIZADO, el `model_code`
  // (MBLK/S10 POL vs MBLK/S10), el SKU y el precio. Con cuatro diferenciadores,
  // la nota sólo alargaba la etiqueta.
  //
  // O sea: antes de usar este slot, mirar la fila renderizada, no sólo los campos
  // que componen la etiqueta. El umbral real es que las variantes compartan TODO
  // lo que se ve, no sólo frente y lente.
  //
  // `size` NO sirve para esto: es el slot de talle, y ensuciarlo hace que después
  // alguien lea "polarizada" como si fuera un talle.
  const note = typeof attrs.variant_note === 'string' ? attrs.variant_note : null;
  const parts = [frame, lens, size, note].filter((v): v is string => Boolean(v));
  return parts.length > 0 ? parts.join(' / ') : 'Variante';
}

/** Código de modelo del fabricante (C1/C2/GB10/etc), si el producto lo tiene. */
export function extractDisplayCode(attrs: VariantAttributesJson): string | null {
  const code = attrs.model_code;
  if (typeof code !== 'string' || code.trim().length === 0) return null;
  return code.trim();
}
