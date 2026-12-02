/**
 * Lo que el sistema de la óptica mira en Mercado Libre para las pantallas
 * "Mercado Libre hoy" y "Qué cambiaría en Mercado Libre": plazos de despacho,
 * publicaciones con problema o sin stock, y cómo está hoy cada publicación.
 *
 * Funciones puras, sin red ni base. Probadas en
 * `scripts/ml-lectura-selftest.ts`.
 *
 * CUANDO ALGO NO SE SABE, SE DICE: cada dato que Mercado Libre no entrega sale
 * como `null` o `'sin_dato'`, nunca como un cero o un "no".
 */
import { leerPublicacion, ML_ITEM_ID, type Publicacion } from './publicacion';

/** Entran cómodos en el tiempo de la función: hasta dos consultas por cada uno. */
export const MAX_ENVIOS = 20;
export const MAX_PUBLICACIONES_LECTURA = 20;

export const POR_PAGINA_DE_LISTA = 50;
/** El `offset` de la búsqueda de Mercado Libre llega hasta mil. */
export const MAX_PAGINAS_DE_LISTA = 20;

/** Los filtros de `/users/{id}/items/search`. No se acepta ningún otro. */
export const LISTAS = {
  salud: 'status=active&reputation_health_gauge=unhealthy',
  sin_stock: 'sub_status=out_of_stock',
} as const;
export type Lista = keyof typeof LISTAS;

/** Con el envío en estos estados todavía tiene sentido preguntar el plazo. */
export const ESPERAN_DESPACHO = ['pending', 'handling', 'ready_to_ship'];

export type Pedido =
  | { modo: 'envios'; ids: string[] }
  | { modo: 'lista'; lista: Lista }
  | { modo: 'publicaciones'; ids: string[]; ofertas: boolean };

const ID_DE_ENVIO = /^\d{5,20}$/;

function ids(crudo: string, forma: RegExp, tope: number): string[] | null {
  const lista = [...new Set(crudo.split(','))];
  return lista.length <= tope && lista.every((id) => forma.test(id)) ? lista : null;
}

/**
 * Uno solo de `?envios=1,2`, `?lista=salud|sin_stock` o
 * `?publicaciones=MLA1,MLA2[&ofertas=1]`. Null si no es ninguno.
 */
export function leerPedido(q: URLSearchParams): Pedido | null {
  const envios = q.get('envios');
  const lista = q.get('lista');
  const publicaciones = q.get('publicaciones');
  const ofertas = q.get('ofertas');
  if ([envios, lista, publicaciones].filter((v) => v !== null).length !== 1) return null;
  if (ofertas !== null && (publicaciones === null || ofertas !== '1')) return null;

  if (envios !== null) {
    const limpios = ids(envios, ID_DE_ENVIO, MAX_ENVIOS);
    return limpios ? { modo: 'envios', ids: limpios } : null;
  }
  if (publicaciones !== null) {
    const limpios = ids(publicaciones, ML_ITEM_ID, MAX_PUBLICACIONES_LECTURA);
    return limpios ? { modo: 'publicaciones', ids: limpios, ofertas: ofertas === '1' } : null;
  }
  return lista === 'salud' || lista === 'sin_stock' ? { modo: 'lista', lista } : null;
}

const objeto = (v: unknown): Record<string, unknown> =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {};

const texto = (v: unknown, tope = 100): string | null => {
  const t = typeof v === 'string' || typeof v === 'number' ? String(v).trim() : '';
  return t ? t.slice(0, tope) : null;
};

/** Una fecha con hora, tal como la manda Mercado Libre. */
const instante = (v: unknown): string | null =>
  typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(v) && !Number.isNaN(Date.parse(v))
    ? v
    : null;

/* ------------------------------------------------------------- envíos */

export type EnvioLeido = {
  id: string;
  estado: string;
  subestado: string | null;
  /** `fulfillment` es Full: lo despacha Mercado Libre. */
  logistica: string | null;
  /** Hasta cuándo hay que despachar, según `/shipments/{id}/sla`. Null: no se sabe. */
  plazo: string | null;
  plazoEstado: string | null;
};

/** `/shipments/{id}`, en el formato nuevo o en el viejo. */
export function leerEnvio(crudo: unknown, id: string): EnvioLeido | null {
  const e = objeto(crudo);
  const estado = texto(e.status, 40);
  if (!estado) return null;
  return {
    id,
    estado,
    subestado: texto(e.substatus, 60),
    logistica: texto(objeto(e.logistic).type, 40) ?? texto(e.logistic_type, 40),
    plazo: null,
    plazoEstado: null,
  };
}

export function leerPlazo(crudo: unknown) {
  const s = objeto(crudo);
  return { plazo: instante(s.expected_date), plazoEstado: texto(s.status, 40) };
}

/* ------------------------------------------------------------- listas */

/** Una página de `items/search`. Null si no tiene la forma. */
export function leerResultados(crudo: unknown) {
  const r = objeto(crudo);
  if (!Array.isArray(r.results)) return null;
  const total = objeto(r.paging).total;
  return {
    cuantos: r.results.length,
    ids: r.results.filter((id): id is string => typeof id === 'string' && ML_ITEM_ID.test(id)),
    total: typeof total === 'number' ? total : null,
  };
}

/* ------------------------------------------------------ publicaciones */

export type Oferta = 'si' | 'no' | 'sin_dato';

export type PublicacionLeida = Omit<
  Publicacion,
  'fotos' | 'caracteristicas' | 'variantes' | 'color' | 'sku'
> & {
  /** El "User Product": publicaciones con el mismo comparten el stock. */
  producto: string | null;
  /** Null: Mercado Libre no dijo cómo se envía. */
  full: boolean | null;
  deCatalogo: boolean;
  /** Null: no se preguntó. */
  oferta: Oferta | null;
  /** Los nombres de las campañas en las que está o va a estar. */
  campanas: string[];
  variantes: {
    id: string;
    color: string | null;
    precio: number | null;
    stock: number | null;
    producto: string | null;
  }[];
};

/**
 * `/seller-promotions/items/{id}`: en qué campañas está la publicación.
 *
 * `candidate` es una invitación sin aceptar y `finished` ya terminó; cualquier
 * otro estado se toma como que está adentro. Null si no se entiende: no se puede
 * decir que no está.
 */
export function leerCampanas(crudo: unknown): string[] | null {
  if (!Array.isArray(crudo)) return null;
  const dentro: string[] = [];
  for (const cruda of crudo) {
    const c = objeto(cruda);
    const estado = texto(c.status, 40);
    if (!estado) return null;
    if (estado === 'candidate' || estado === 'finished') continue;
    dentro.push(texto(c.name) ?? texto(c.type) ?? 'campaña');
  }
  return [...new Set(dentro)].slice(0, 10);
}

/** Lo que la publicación misma muestra de una rebaja. */
function seVeRebajada(item: Record<string, unknown>): boolean {
  const antes = item.original_price;
  const tachado = typeof antes === 'number' && typeof item.price === 'number' && antes > item.price;
  return tachado || (Array.isArray(item.deal_ids) && item.deal_ids.length > 0);
}

/**
 * Junta lo que dice la publicación con lo que dicen las campañas. Con una sola
 * de las dos señales alcanza para el "sí"; para el "no" hace falta haber podido
 * preguntar las campañas.
 */
export function conOferta(
  p: PublicacionLeida,
  crudo: unknown,
  campanas: string[] | null,
): PublicacionLeida {
  const rebajada = seVeRebajada(objeto(crudo));
  const oferta: Oferta =
    rebajada || (campanas?.length ?? 0) > 0 ? 'si' : campanas ? 'no' : 'sin_dato';
  return { ...p, oferta, campanas: campanas ?? [] };
}

/** `/items/{id}?include_attributes=all`, recortada. Sin mirar campañas. */
export function leerEstadoDePublicacion(crudo: unknown, id: string): PublicacionLeida | null {
  const p = leerPublicacion(crudo, id);
  if (!p) return null;
  const item = objeto(crudo);
  const logistica = texto(objeto(item.shipping).logistic_type, 40);
  const productos = new Map(
    (Array.isArray(item.variations) ? item.variations : []).map((v) => [
      String(objeto(v).id),
      texto(objeto(v).user_product_id),
    ]),
  );
  return {
    id: p.id,
    titulo: p.titulo,
    estado: p.estado,
    subEstados: p.subEstados,
    precio: p.precio,
    moneda: p.moneda,
    stock: p.stock,
    enlace: p.enlace,
    producto: texto(item.user_product_id),
    full: logistica ? logistica === 'fulfillment' : null,
    deCatalogo: item.catalog_listing === true,
    oferta: null,
    campanas: [],
    variantes: p.variantes.map((v) => ({
      id: v.id,
      color: v.color,
      precio: v.precio,
      stock: v.stock,
      producto: productos.get(v.id) ?? null,
    })),
  };
}
