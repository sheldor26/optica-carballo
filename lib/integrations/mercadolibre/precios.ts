/**
 * Cambiar SÓLO el precio de una publicación de Mercado Libre, con todas las
 * salvaguardas puestas del lado de la tienda.
 *
 * Es lo que el sistema de la óptica le pide cuando Juan revisa un precio y lo
 * aprueba. Las reglas salen de `precios-ml.mjs`, el script con el que se
 * hicieron a mano las siete tandas de precios del 01/12/2026, más dos que
 * Juan ya había dejado como regla.
 *
 * FUNCIONES PURAS Y UN ORQUESTADOR CON DEPENDENCIAS INYECTADAS
 *
 * Nada de acá habla con internet por su cuenta: `cambiarPrecios` recibe cómo
 * leer una publicación, cómo escribirla y cómo esperar. Así se prueba entera
 * con un Mercado Libre de mentira (`scripts/ml-precios-selftest.ts`) y el día
 * que algo salga mal se sabe qué regla lo frenó. Las dependencias de verdad
 * están en `precios-deps.ts`.
 *
 * EL CANDADO
 *
 * Por omisión es un simulacro: lee y dice qué mandaría, sin mandar. Aplicar
 * exige además `escrituraEncendida`, que sale de una variable del servidor
 * (`ML_PRECIOS_ESCRITURA=1`): mientras no esté puesta, ningún pedido puede
 * escribir en Mercado Libre aunque llegue con la clave correcta.
 *
 * QUÉ SE CAMBIA Y QUÉ NO
 *
 * Sólo el precio. Con colores (variaciones) hay que mandar TODAS, cada una con
 * su id y su precio: la que falta, Mercado Libre la borra. Después de escribir
 * se vuelve a leer y se comprueba que el precio quedó y que NADA más cambió
 * (estado, título, envío, cuotas, variantes, condiciones de venta). Ante la
 * primera diferencia se frena y las que faltan no se intentan.
 *
 * LAS DE CATÁLOGO
 *
 * Una publicación tradicional atada a una o más de catálogo (con colores, suele
 * haber una por color) se cambia junto con ellas: Juan quiere el mismo precio en
 * todas (03/12/2026 para la atada a una; 10/12/2026 para las de varios colores).
 * Cada una tiene que ser de catálogo, sin colores propios y atada sólo a esta.
 * Se revisan TODAS antes de escribir nada; primero se cambia la tradicional y
 * después las de catálogo que Mercado Libre no haya movido solo. El pedido nunca
 * puede apuntar a una de catálogo: sólo se llega a ellas por la tradicional.
 */

export const ML_ITEM_ID = /^MLA\d{5,15}$/;

/** Cuántas publicaciones por pedido: Mercado Libre limita los pedidos y esto escribe de a una. */
export const MAX_POR_LOTE = 5;

/** Tope de un precio, contra un cero de más al tipear. */
const PRECIO_MAXIMO = 100_000_000;

const igual = (a: number, b: number) => Math.abs(a - b) < 0.005;

/* ------------------------------------------------------------------ pedido */

export type CambioPedido = {
  itemId: string;
  /** El precio que Juan vio publicado al revisar. Si cambió, no se toca. */
  de: number;
  /** El precio que se publicaría. */
  a: number;
};

export type Pedido = { modo: 'simular' | 'aplicar'; cambios: CambioPedido[] };

export class PedidoInvalido extends Error {}

const esObjeto = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

function precioValido(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v > 0 && v <= PRECIO_MAXIMO;
}

/** Revisa la forma de lo que llegó. Lanza `PedidoInvalido` con el motivo. */
export function leerPedido(crudo: unknown): Pedido {
  if (!esObjeto(crudo)) throw new PedidoInvalido('El pedido no es un objeto.');
  const modo = crudo.modo ?? 'simular';
  if (modo !== 'simular' && modo !== 'aplicar') {
    throw new PedidoInvalido('El modo tiene que ser "simular" o "aplicar".');
  }
  const lista = crudo.cambios;
  if (!Array.isArray(lista) || lista.length === 0) {
    throw new PedidoInvalido('No hay ningún cambio en el pedido.');
  }
  if (lista.length > MAX_POR_LOTE) {
    throw new PedidoInvalido(`Son demasiados de una vez: el máximo es ${MAX_POR_LOTE}.`);
  }
  const vistos = new Set<string>();
  const cambios = lista.map((c, i): CambioPedido => {
    if (!esObjeto(c)) throw new PedidoInvalido(`El cambio ${i + 1} no es un objeto.`);
    const itemId = typeof c.itemId === 'string' ? c.itemId.trim().toUpperCase() : '';
    if (!ML_ITEM_ID.test(itemId)) throw new PedidoInvalido(`El cambio ${i + 1} no trae una publicación válida.`);
    if (vistos.has(itemId)) throw new PedidoInvalido(`${itemId} está repetida.`);
    vistos.add(itemId);
    if (!precioValido(c.de) || !precioValido(c.a)) {
      throw new PedidoInvalido(`${itemId}: los precios tienen que ser números mayores que cero.`);
    }
    if (igual(c.de, c.a)) throw new PedidoInvalido(`${itemId}: el precio nuevo es igual al de hoy.`);
    return { itemId, de: c.de, a: c.a };
  });
  return { modo, cambios };
}

/* --------------------------------------------------------------- lo leído */

/** Lo que se necesita saber de una publicación para decidir y para volver atrás. */
export type Foto = {
  estado: string | null;
  subEstados: string[];
  moneda: string | null;
  precio: number | null;
  /** Con colores: el id y el precio de cada uno. Sin colores, vacío. */
  variaciones: { id: string; precio: number | null }[];
};

const num = (v: unknown): number | null =>
  typeof v === 'number' && Number.isFinite(v) ? v : null;
const texto = (v: unknown): string | null => (typeof v === 'string' ? v : null);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

export function fotoDelItem(item: unknown): Foto {
  const i = esObjeto(item) ? item : {};
  return {
    estado: texto(i.status),
    subEstados: lista(i.sub_status).filter((s): s is string => typeof s === 'string'),
    moneda: texto(i.currency_id),
    precio: num(i.price),
    variaciones: lista(i.variations).flatMap((v) => {
      if (!esObjeto(v)) return [];
      const id = v.id === undefined || v.id === null ? null : String(v.id);
      return id ? [{ id, precio: num(v.price) }] : [];
    }),
  };
}

/** Las publicaciones a las que está atada, en la publicación o en sus colores. */
function ataduras(item: unknown): { id: string | null; deColor: boolean }[] {
  const i = esObjeto(item) ? item : {};
  const leer = (v: unknown, deColor: boolean) =>
    lista(v).map((r) => ({
      id: esObjeto(r) ? texto(r.id) : null,
      deColor: deColor || (esObjeto(r) && r.variation_id !== undefined && r.variation_id !== null),
    }));
  return [
    ...leer(i.item_relations, false),
    ...lista(i.variations).flatMap((v) => (esObjeto(v) ? leer(v.item_relations, true) : [])),
  ];
}

/** Más de estas por publicación no entran en el tiempo de un pedido. */
export const MAXIMO_DE_GEMELAS = 10;

/**
 * Las de catálogo que habría que cambiar junto con esta. Vacío: no está atada.
 * Con `motivo`, la atadura no se puede resolver sola y no se toca.
 */
export function gemelasDe(item: unknown): { ids: string[]; motivo: string | null } {
  const todas = ataduras(item).map((a) => a.id);
  const no = (que: string) => ({ ids: [], motivo: `está atada a ${que}: cambiale el precio a mano` });
  const ids = [...new Set(todas.filter((id): id is string => id !== null && ML_ITEM_ID.test(id)))];
  if (todas.some((id) => id === null || !ML_ITEM_ID.test(id))) return no('otra que no se puede identificar');
  if (ids.length > MAXIMO_DE_GEMELAS) return no(`más de ${MAXIMO_DE_GEMELAS} publicaciones`);
  return { ids, motivo: null };
}

/**
 * Es de catálogo y está atada a `itemId` y a nadie más (a uno de sus `colores`,
 * si dice a cuál). Null: sí.
 */
function motivoDeVinculo(gemela: unknown, itemId: string, colores: string[]): string | null {
  const i = esObjeto(gemela) ? gemela : {};
  if (i.catalog_listing !== true) return 'no es una publicación de catálogo';
  const suyas = lista(i.item_relations);
  const una = suyas.length === 1 && esObjeto(suyas[0]) ? suyas[0] : null;
  const color = una?.variation_id;
  const otroColor = color !== undefined && color !== null && colores.length > 0 && !colores.includes(String(color));
  return una?.id === itemId && fotoDelItem(i).variaciones.length === 0 && !otroColor
    ? null
    : 'no está atada solamente a esta';
}

/** Estado, moneda y oferta: lo que impide tocar cualquiera de las dos. */
function motivoComun(item: unknown): string | null {
  const i = esObjeto(item) ? item : {};
  const foto = fotoDelItem(i);
  const sinStock = foto.estado === 'paused' && foto.subEstados.includes('out_of_stock');
  if (foto.estado !== 'active' && !sinStock) {
    return `no está activa ni pausada por falta de stock (${foto.estado ?? 'sin estado'})`;
  }
  if (foto.moneda !== 'ARS') return `la moneda es ${foto.moneda ?? 'desconocida'}`;
  if (i.original_price) {
    return `tiene un precio tachado (${String(i.original_price)}): puede estar en oferta`;
  }
  if (foto.precio === null) return 'no se pudo leer su precio';
  return null;
}

/**
 * Por qué NO tocar esta publicación. Null: se puede.
 *
 * Nunca se pide el cambio sobre una de catálogo (regla de Juan: se trabaja sobre
 * las tradicionales). Si está atada, que cada una de catálogo sirva lo decide
 * `motivoParaNoTocarGemela`.
 */
export function motivoParaNoTocar(item: unknown, de: number): string | null {
  const i = esObjeto(item) ? item : {};
  if (i.catalog_listing === true) return 'es una publicación de catálogo: no se toca';
  const comun = motivoComun(i);
  if (comun) return comun;
  const atadas = gemelasDe(i);
  if (atadas.motivo) return atadas.motivo;
  const foto = fotoDelItem(i);
  if (foto.precio === null) return 'no se pudo leer su precio';
  if (!igual(foto.precio, de)) {
    return `el precio publicado hoy es ${foto.precio}, no ${de}: cambió desde que lo miraste`;
  }
  const distintas = foto.variaciones.filter((v) => v.precio === null || !igual(v.precio, de));
  if (distintas.length > 0) {
    return `hay colores con otro precio (${distintas.map((v) => `${v.id}=${v.precio}`).join(', ')})`;
  }
  return null;
}

/**
 * Por qué NO tocar una de catálogo de `itemId`. Null: es suya y está en el
 * precio de antes o ya en el nuevo.
 */
export function motivoParaNoTocarGemela(
  gemela: unknown,
  itemId: string,
  de: number,
  a: number,
  colores: string[] = [],
): string | null {
  const i = esObjeto(gemela) ? gemela : {};
  const comun = motivoDeVinculo(i, itemId, colores) ?? motivoComun(i);
  if (comun) return comun;
  const precio = fotoDelItem(i).precio!;
  if (!igual(precio, de) && !igual(precio, a)) {
    return `su precio publicado hoy es ${precio}, no ${de}`;
  }
  return null;
}

/** Lo que se manda: sólo el precio; con colores, todos con su id. */
export function cuerpoDelCambio(item: unknown, a: number): Record<string, unknown> {
  const foto = fotoDelItem(item);
  return foto.variaciones.length > 0
    ? { variations: foto.variaciones.map((v) => ({ id: Number.isNaN(Number(v.id)) ? v.id : Number(v.id), price: a })) }
    : { price: a };
}

/**
 * Todo lo que NO tiene que cambiar al cambiar el precio. Dos publicaciones con
 * el mismo resultado son la misma salvo por el precio.
 */
export function condiciones(item: unknown): string {
  const i = esObjeto(item) ? item : {};
  const envio = esObjeto(i.shipping) ? i.shipping : {};
  return JSON.stringify({
    estado: i.status ?? null,
    subestado: lista(i.sub_status),
    tipo: i.listing_type_id ?? null,
    titulo: i.title ?? null,
    categoria: i.category_id ?? null,
    envio: { modo: envio.mode ?? null, gratis: envio.free_shipping ?? null, logistica: envio.logistic_type ?? null },
    terminos: lista(i.sale_terms)
      .map((t) => (esObjeto(t) ? `${String(t.id)}=${String(t.value_name)}` : ''))
      .sort(),
    cuotas: lista(i.tags)
      .filter((t): t is string => typeof t === 'string' && /cuota|interest|installment|pcj|campaign/i.test(t))
      .sort(),
    catalogo: i.catalog_listing ?? null,
    atadas: ataduras(i).map((a) => a.id).sort(),
    variantes: lista(i.variations)
      .map((v) => {
        const o = esObjeto(v) ? v : {};
        const comb = lista(o.attribute_combinations)
          .map((c) => (esObjeto(c) ? String(c.value_name) : ''))
          .join('/');
        return `${String(o.id)}:${comb}`;
      })
      .sort(),
  });
}

/** El precio quedó como se quería, en la publicación y en cada color. */
export function quedoElPrecio(item: unknown, a: number): boolean {
  const foto = fotoDelItem(item);
  return (
    foto.precio !== null &&
    igual(foto.precio, a) &&
    foto.variaciones.every((v) => v.precio !== null && igual(v.precio, a))
  );
}

/* -------------------------------------------------------------- resultados */

/**
 * `ya_aplicado`: la publicación ya está en el precio que se pedía. Es lo que
 * hace seguros los reintentos: si un pedido se cortó justo después de que
 * Mercado Libre aceptó el cambio (sin que llegara la respuesta), o si un lote se
 * hizo a medias, volver a pedir lo mismo no escribe nada y lo cuenta como hecho.
 */
export type EstadoDeCambio =
  | 'simulado'
  | 'cambiado'
  | 'ya_aplicado'
  | 'no_se_toca'
  | 'fallo'
  | 'no_intentado';

export type ResultadoDeCambio = {
  itemId: string;
  estado: EstadoDeCambio;
  /** Para decirle al mostrador por qué no. */
  motivo: string | null;
  /** Cómo estaba antes de tocar: lo que hace falta para volver atrás. */
  antes: Foto | null;
  despues: Foto | null;
  /** Lo que se mandaría (simulacro) o se mandó. */
  cuerpo: Record<string, unknown> | null;
  /** Las de catálogo atadas a esta, si las tiene. */
  gemelas?: { id: string; antes: Foto | null; despues: Foto | null }[];
};

export type DependenciasDePrecios = {
  /** La publicación tal como la devuelve Mercado Libre, o el motivo si no se pudo. */
  leer(itemId: string): Promise<{ ok: true; item: unknown } | { ok: false; motivo: string }>;
  escribir(itemId: string, cuerpo: Record<string, unknown>): Promise<{ ok: true } | { ok: false; motivo: string }>;
  esperar(ms: number): Promise<void>;
  /** `ML_PRECIOS_ESCRITURA=1`. Sin esto no se escribe, pase lo que pase. */
  escrituraEncendida: boolean;
  /** El reloj, para las pruebas. */
  ahora?(): number;
};

/** Lo que tarda Mercado Libre en reflejar un precio recién cambiado. */
const ESPERA_DESPUES_DE_ESCRIBIR_MS = 4_000;
const ESPERA_ENTRE_PUBLICACIONES_MS = 1_000;
/**
 * Pasado este tiempo no se empieza otra publicación: el pedido muere a los 60 s
 * (y la óptica corta a los 58) y con gemela cada una puede llevar más de 10.
 */
export const MAXIMO_PARA_EMPEZAR_OTRA_MS = 20_000;
/** Pasado este tiempo no se le escribe a la de catálogo: se completa al reintentar. */
export const MAXIMO_PARA_ESCRIBIR_LA_GEMELA_MS = 30_000;
/** Cuánto se espera, y cuántas veces, cuando Mercado Libre contesta que va muy seguido. */
export const ESPERAS_ANTE_EL_LIMITE_MS = [5_000, 10_000];
/** Una espera que terminaría después de esto no se hace: queda para la próxima vuelta. */
export const MAXIMO_PARA_REINTENTAR_MS = 25_000;

export class EscrituraApagada extends Error {
  constructor() {
    super('La escritura de precios en Mercado Libre está apagada en el servidor.');
  }
}

type Resultado = Omit<ResultadoDeCambio, 'itemId'>;

/**
 * Escribe un precio.
 *
 * Si Mercado Libre contesta `rate_limited`, espera y vuelve a mirar: puede que
 * el precio ya esté (a la de catálogo la suele mover solo), y entonces devuelve
 * lo leído en `item`. Si no está, insiste únicamente si la publicación sigue en
 * condiciones de cambiarse (`impide`).
 */
async function escribirPrecio(
  deps: DependenciasDePrecios,
  itemId: string,
  cuerpo: Record<string, unknown>,
  a: number,
  impide: (item: unknown) => string | null,
  transcurrido: () => number,
): Promise<{ ok: true; item?: unknown } | { ok: false; motivo: string }> {
  const rechazo = (motivo: string) => ({ ok: false as const, motivo: `Mercado Libre no aceptó el cambio: ${motivo}` });
  let escrito = await deps.escribir(itemId, cuerpo);
  for (const espera of ESPERAS_ANTE_EL_LIMITE_MS) {
    if (escrito.ok || escrito.motivo !== 'rate_limited') break;
    if (transcurrido() + espera > MAXIMO_PARA_REINTENTAR_MS) break;
    await deps.esperar(espera);
    const vista = await deps.leer(itemId);
    if (!vista.ok) break;
    if (quedoElPrecio(vista.item, a)) return vista;
    const no = impide(vista.item);
    if (no) return rechazo(`${escrito.motivo}, y al volver a mirarla ${no}`);
    escrito = await deps.escribir(itemId, cuerpo);
  }
  return escrito.ok ? { ok: true } : rechazo(escrito.motivo);
}

/** Vuelve a leer una publicación a la que se le acaba de escribir. */
async function releer(
  deps: DependenciasDePrecios,
  itemId: string,
): Promise<{ ok: true; item: unknown } | { ok: false; motivo: string }> {
  const leida = await deps.leer(itemId);
  return leida.ok
    ? leida
    : { ok: false, motivo: `Se mandó el cambio pero no se pudo comprobar: ${leida.motivo}` };
}

/** El precio quedó y no cambió nada más. Null: bien. */
function comprobar(antes: unknown, despues: unknown, a: number): string | null {
  if (!quedoElPrecio(despues, a)) {
    return `Después de cambiarlo el precio quedó en ${fotoDelItem(despues).precio}, no en ${a}.`;
  }
  if (condiciones(antes) !== condiciones(despues)) {
    return 'Además del precio cambió otra cosa de la publicación (estado, envío, cuotas o colores). Revisala en Mercado Libre.';
  }
  return null;
}

/** Una publicación (y sus de catálogo, si las tiene). */
async function cambiarUna(
  deps: DependenciasDePrecios,
  modo: Pedido['modo'],
  c: CambioPedido,
  transcurrido: () => number,
): Promise<Resultado> {
  const base: Resultado = { estado: 'fallo', motivo: null, antes: null, despues: null, cuerpo: null };

  const leida = await deps.leer(c.itemId);
  if (!leida.ok) return { ...base, motivo: `No se pudo leer: ${leida.motivo}` };
  const item = leida.item;
  const antes = fotoDelItem(item);
  // El pedido nunca apunta a una de catálogo, ni siquiera para darla por hecha.
  if ((item as { catalog_listing?: unknown } | null)?.catalog_listing === true) {
    return { ...base, estado: 'no_se_toca', motivo: 'es una publicación de catálogo: no se toca', antes };
  }
  // Ya está en el precio nuevo (en la publicación y en cada color). Se mira ANTES
  // que las demás reglas: no es tocar, es comprobar.
  const propiaLista = quedoElPrecio(item, c.a);

  const atadas = gemelasDe(item);
  // Si la atadura no se puede resolver, la frena `motivoParaNoTocar` (o, ya
  // estando en el precio, se avisa que las otras no se pudieron comprobar).
  if (propiaLista && atadas.motivo) {
    return { ...base, estado: 'no_se_toca', motivo: `Ya tiene el precio nuevo, pero ${atadas.motivo}`, antes };
  }
  if (propiaLista && atadas.ids.length === 0) {
    return { ...base, estado: 'ya_aplicado', motivo: 'Ya estaba publicada a ese precio.', antes, despues: antes };
  }

  if (!propiaLista) {
    const no = motivoParaNoTocar(item, c.de);
    if (no) return { ...base, estado: 'no_se_toca', motivo: no, antes };
  }

  const colores = antes.variaciones.map((v) => v.id);
  const gemelas: { id: string; item: unknown }[] = [];
  for (const id of atadas.ids) {
    const otra = await deps.leer(id);
    if (!otra.ok) return { ...base, motivo: `No se pudo leer su publicación de catálogo ${id}: ${otra.motivo}`, antes };
    gemelas.push({ id, item: otra.item });
  }
  const fotos = gemelas.map((g) => ({ id: g.id, antes: fotoDelItem(g.item), despues: null as Foto | null }));
  const falta = gemelas.find((g) => !quedoElPrecio(g.item, c.a) || motivoDeVinculo(g.item, c.itemId, colores));
  if (propiaLista && !falta) {
    return { ...base, estado: 'ya_aplicado', motivo: 'Ya estaba publicada a ese precio, igual que en catálogo.', antes, despues: antes, gemelas: fotos.map((f) => ({ ...f, despues: f.antes })) };
  }
  // Se revisan todas antes de escribir, para no dejar unas cambiadas y otras no.
  const propia = propiaLista ? motivoComun(item) : null;
  if (propia) {
    return { ...base, estado: 'no_se_toca', motivo: `Ya tiene el precio nuevo, pero falta la de catálogo ${falta!.id} y esta ${propia}`, antes };
  }
  for (const g of gemelas) {
    const no = motivoParaNoTocarGemela(g.item, c.itemId, c.de, c.a, colores);
    if (no) {
      const quien = `su publicación de catálogo ${g.id}: ${no}`;
      return { ...base, estado: 'no_se_toca', motivo: propiaLista ? `Ya tiene el precio nuevo, pero no ${quien}` : `No se tocó por ${quien}`, antes };
    }
  }

  const cuerpo = propiaLista ? { price: c.a } : cuerpoDelCambio(item, c.a);
  const hecho: Resultado = { ...base, antes, cuerpo, ...(gemelas.length > 0 ? { gemelas: fotos } : {}) };
  if (modo === 'simular') return { ...hecho, estado: 'simulado' };
  if (gemelas.length > 0 && transcurrido() > MAXIMO_PARA_ESCRIBIR_LA_GEMELA_MS) {
    return { ...hecho, motivo: 'Mercado Libre está lento: no se cambió nada. Volvé a aplicarla.' };
  }

  let ahora = item;
  if (!propiaLista) {
    const r = await escribirPrecio(deps, c.itemId, cuerpo, c.a, (i) => motivoParaNoTocar(i, c.de), transcurrido);
    if (!r.ok) return { ...hecho, motivo: r.motivo };
    if (r.item !== undefined) ahora = r.item;
    else {
      await deps.esperar(ESPERA_DESPUES_DE_ESCRIBIR_MS);
      const vuelta = await releer(deps, c.itemId);
      if (!vuelta.ok) return { ...hecho, motivo: vuelta.motivo };
      ahora = vuelta.item;
    }
    const mal = comprobar(item, ahora, c.a);
    if (mal) return { ...hecho, motivo: mal, despues: fotoDelItem(ahora) };
  }
  if (gemelas.length === 0) return { ...hecho, estado: 'cambiado', despues: fotoDelItem(ahora) };

  // Las de catálogo: primero se escriben todas las que falten y después se
  // comprueban juntas, para no esperar a Mercado Libre una vez por cada una.
  const problemas: { id: string; que: string }[] = [];
  const vistas = new Map<string, unknown>();
  const porComprobar: string[] = [];
  let escritas = 0;
  for (const g of gemelas) {
    // Mercado Libre puede haberla movido sola: si acabamos de escribir la
    // tradicional, se la vuelve a mirar antes de escribirle.
    const vista = propiaLista ? ({ ok: true, item: g.item } as const) : await deps.leer(g.id);
    if (!vista.ok) {
      problemas.push({ id: g.id, que: `no se pudo leer: ${vista.motivo}` });
      break;
    }
    vistas.set(g.id, vista.item);
    if (quedoElPrecio(vista.item, c.a)) continue;
    const no = motivoParaNoTocarGemela(vista.item, c.itemId, c.de, c.a, colores);
    if (no) {
      problemas.push({ id: g.id, que: no });
      break;
    }
    if (transcurrido() > MAXIMO_PARA_ESCRIBIR_LA_GEMELA_MS) {
      problemas.push({ id: g.id, que: 'Mercado Libre está lento y no alcanzó el tiempo: volvé a aplicarla.' });
      break;
    }
    const r = await escribirPrecio(deps, g.id, { price: c.a }, c.a, (i) => motivoParaNoTocarGemela(i, c.itemId, c.de, c.a, colores), transcurrido);
    if (!r.ok) {
      problemas.push({ id: g.id, que: r.motivo });
      break;
    }
    escritas += 1;
    if (r.item !== undefined) vistas.set(g.id, r.item);
    else porComprobar.push(g.id);
  }
  if (porComprobar.length > 0) await deps.esperar(ESPERA_DESPUES_DE_ESCRIBIR_MS);
  for (const id of porComprobar) {
    const vuelta = await releer(deps, id);
    if (vuelta.ok) vistas.set(id, vuelta.item);
    else {
      problemas.push({ id, que: vuelta.motivo });
      vistas.delete(id);
    }
  }
  for (const [n, g] of gemelas.entries()) {
    const vista = vistas.get(g.id);
    if (vista === undefined) continue;
    fotos[n]!.despues = fotoDelItem(vista);
    // La que no se llegó a escribir ya está contada en `problemas`.
    const mal = quedoElPrecio(vista, c.a) || porComprobar.includes(g.id) ? comprobar(g.item, vista, c.a) : null;
    if (mal) problemas.push({ id: g.id, que: mal });
  }

  const sinQuedar = gemelas.filter((g) => !vistas.has(g.id) || !quedoElPrecio(vistas.get(g.id), c.a)).length;
  const fallaGemela = (): Resultado => {
    const [primero] = problemas;
    const otras = Math.max(sinQuedar, problemas.length) - 1;
    const resto = otras > 0 ? ` (y quedan otras ${otras}: volvé a aplicarla)` : '';
    return {
      ...hecho,
      motivo: `La publicación quedó en ${c.a}, pero la de catálogo ${primero!.id} no se pudo dejar igual: ${primero!.que}${resto}`,
      despues: fotoDelItem(ahora),
    };
  };
  if (problemas.length > 0) return fallaGemela();

  if (escritas > 0) {
    // Escribirle a las de catálogo no tiene que haber movido la tradicional.
    const otraVez = await deps.leer(c.itemId);
    if (!otraVez.ok) {
      problemas.push({ id: gemelas[0]!.id, que: `se cambió, pero no se pudo volver a mirar la publicación: ${otraVez.motivo}` });
      return fallaGemela();
    }
    ahora = otraVez.item;
    const mal = comprobar(item, ahora, c.a);
    if (mal) return { ...hecho, motivo: mal, despues: fotoDelItem(ahora) };
  }
  return { ...hecho, estado: 'cambiado', despues: fotoDelItem(ahora) };
}

/**
 * Procesa el pedido de a una publicación. Frena al primer fallo: las que
 * faltan quedan como `no_intentado`. Una que "no se toca" no frena a las demás:
 * es una decisión, no un problema.
 */
export async function cambiarPrecios(
  deps: DependenciasDePrecios,
  pedido: Pedido,
): Promise<ResultadoDeCambio[]> {
  if (pedido.modo === 'aplicar' && !deps.escrituraEncendida) throw new EscrituraApagada();

  const reloj = () => deps.ahora?.() ?? Date.now();
  const empezo = reloj();
  const salida: ResultadoDeCambio[] = [];
  let frenado: string | null = null;
  for (const [n, c] of pedido.cambios.entries()) {
    if (!frenado && n > 0 && reloj() - empezo > MAXIMO_PARA_EMPEZAR_OTRA_MS) {
      frenado = 'No entró en esta vuelta: queda para la próxima.';
    }
    if (frenado) {
      salida.push({ itemId: c.itemId, estado: 'no_intentado', motivo: frenado, antes: null, despues: null, cuerpo: null });
      continue;
    }
    if (n > 0) await deps.esperar(ESPERA_ENTRE_PUBLICACIONES_MS);
    const r = await cambiarUna(deps, pedido.modo, c, () => reloj() - empezo);
    salida.push({ itemId: c.itemId, ...r });
    if (r.estado === 'fallo') frenado = 'Se frenó antes por un problema en la anterior.';
  }
  return salida;
}
