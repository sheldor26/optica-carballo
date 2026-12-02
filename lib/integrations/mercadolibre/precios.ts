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

/**
 * Por qué NO tocar esta publicación. Null: se puede.
 *
 * Una publicación de catálogo no se toca nunca (regla de Juan: se trabaja sólo
 * sobre las tradicionales, y el catálogo toma el precio de la que gana la
 * competencia, no el que se le manda). Una publicación atada a otra puede
 * cambiarle el precio a la otra sola, así que se mira a mano.
 */
export function motivoParaNoTocar(item: unknown, de: number): string | null {
  const i = esObjeto(item) ? item : {};
  const foto = fotoDelItem(i);
  const sinStock = foto.estado === 'paused' && foto.subEstados.includes('out_of_stock');
  if (foto.estado !== 'active' && !sinStock) {
    return `no está activa ni pausada por falta de stock (${foto.estado ?? 'sin estado'})`;
  }
  if (i.catalog_listing === true) return 'es una publicación de catálogo: no se toca';
  if (foto.moneda !== 'ARS') return `la moneda es ${foto.moneda ?? 'desconocida'}`;
  if (i.original_price) {
    return `tiene un precio tachado (${String(i.original_price)}): puede estar en oferta`;
  }
  if (lista(i.item_relations).length > 0) {
    return 'está atada a otra publicación: cambiarle el precio puede cambiar el de la otra';
  }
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
};

export type DependenciasDePrecios = {
  /** La publicación tal como la devuelve Mercado Libre, o el motivo si no se pudo. */
  leer(itemId: string): Promise<{ ok: true; item: unknown } | { ok: false; motivo: string }>;
  escribir(itemId: string, cuerpo: Record<string, unknown>): Promise<{ ok: true } | { ok: false; motivo: string }>;
  esperar(ms: number): Promise<void>;
  /** `ML_PRECIOS_ESCRITURA=1`. Sin esto no se escribe, pase lo que pase. */
  escrituraEncendida: boolean;
};

/** Lo que tarda Mercado Libre en reflejar un precio recién cambiado. */
const ESPERA_DESPUES_DE_ESCRIBIR_MS = 4_000;
const ESPERA_ENTRE_PUBLICACIONES_MS = 1_000;

export class EscrituraApagada extends Error {
  constructor() {
    super('La escritura de precios en Mercado Libre está apagada en el servidor.');
  }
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

  const salida: ResultadoDeCambio[] = [];
  let frenado = false;
  for (const [n, c] of pedido.cambios.entries()) {
    const base = { itemId: c.itemId, motivo: null, antes: null, despues: null, cuerpo: null };
    if (frenado) {
      salida.push({ ...base, estado: 'no_intentado', motivo: 'Se frenó antes por un problema en la anterior.' });
      continue;
    }
    if (n > 0) await deps.esperar(ESPERA_ENTRE_PUBLICACIONES_MS);

    const leida = await deps.leer(c.itemId);
    if (!leida.ok) {
      salida.push({ ...base, estado: 'fallo', motivo: `No se pudo leer: ${leida.motivo}` });
      frenado = true;
      continue;
    }
    const antes = fotoDelItem(leida.item);
    // Ya está en el precio nuevo (en la publicación y en cada color): no hay nada
    // que escribir. Se mira ANTES que las demás reglas: no es tocar, es comprobar.
    if (quedoElPrecio(leida.item, c.a)) {
      salida.push({ ...base, estado: 'ya_aplicado', motivo: 'Ya estaba publicada a ese precio.', antes, despues: antes });
      continue;
    }
    const no = motivoParaNoTocar(leida.item, c.de);
    if (no) {
      salida.push({ ...base, estado: 'no_se_toca', motivo: no, antes });
      continue;
    }
    const cuerpo = cuerpoDelCambio(leida.item, c.a);
    if (pedido.modo === 'simular') {
      salida.push({ ...base, estado: 'simulado', antes, cuerpo });
      continue;
    }

    const escrito = await deps.escribir(c.itemId, cuerpo);
    if (!escrito.ok) {
      salida.push({ ...base, estado: 'fallo', motivo: `Mercado Libre no aceptó el cambio: ${escrito.motivo}`, antes, cuerpo });
      frenado = true;
      continue;
    }
    await deps.esperar(ESPERA_DESPUES_DE_ESCRIBIR_MS);
    const despuesLeida = await deps.leer(c.itemId);
    if (!despuesLeida.ok) {
      salida.push({
        ...base,
        estado: 'fallo',
        motivo: `Se mandó el cambio pero no se pudo comprobar: ${despuesLeida.motivo}`,
        antes,
        cuerpo,
      });
      frenado = true;
      continue;
    }
    const despues = fotoDelItem(despuesLeida.item);
    if (!quedoElPrecio(despuesLeida.item, c.a)) {
      salida.push({ ...base, estado: 'fallo', motivo: `Después de cambiarlo el precio quedó en ${despues.precio}, no en ${c.a}.`, antes, despues, cuerpo });
      frenado = true;
      continue;
    }
    if (condiciones(leida.item) !== condiciones(despuesLeida.item)) {
      salida.push({
        ...base,
        estado: 'fallo',
        motivo: 'Además del precio cambió otra cosa de la publicación (estado, envío, cuotas o colores). Revisala en Mercado Libre.',
        antes,
        despues,
        cuerpo,
      });
      frenado = true;
      continue;
    }
    salida.push({ ...base, estado: 'cambiado', antes, despues, cuerpo });
  }
  return salida;
}
