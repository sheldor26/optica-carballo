/**
 * Sumarle a una publicación de Mercado Libre las unidades que entraron con una
 * factura, a pedido del sistema de la óptica y SÓLO después de que Juan lo miró
 * y lo confirmó allá.
 *
 * EL STOCK ES PLATA: un número de más es vender un anteojo que no está. Por eso
 * todo lo que sigue falla hacia NO escribir, y dice por qué.
 *
 * QUÉ SE PIDE: UNA SUMA, DICHA COMO UN NÚMERO COMPROBADO
 *
 * La óptica no manda "sumá 3". Manda `de` (lo que vio publicado al revisar) y
 * `a` (`de` más lo que entró). Acá se vuelve a leer la publicación y se escribe
 * `a` únicamente si Mercado Libre sigue mostrando `de`:
 *
 *   - muestra `de`  -> se escribe `a`.
 *   - muestra `a`   -> `ya_aplicado`: no se escribe nada. Es lo que hace seguro
 *                      repetir un pedido que se cortó.
 *   - otra cosa     -> no se toca (`cambio`): entró una venta o alguien lo
 *                      movió, y hay que volver a revisar.
 *
 * Así el mismo pedido mandado dos veces no puede sumar dos veces.
 *
 * QUÉ NO SE TOCA NUNCA
 *
 * Las de catálogo, las que despacha Full, las cerradas o frenadas por Mercado
 * Libre, y nada que baje el stock: esta consulta sólo suma. Tampoco cambia el
 * estado: a una pausada se le escribe el stock y se informa cómo quedó (a las
 * agotadas Mercado Libre las reactiva solo).
 *
 * LA WEB
 *
 * El stock de la web es siempre el de Mercado Libre: después de escribir se
 * corre la misma copia Mercado Libre -> web que disparan el aviso de Mercado
 * Libre y la tarea de cada hora (`syncStockFromMLItem`). Es un agregado: si
 * falla, la respuesta sale igual y dice `web: 'pendiente'`.
 *
 * Y al revés: si la web tiene un aviso de stock hacia esa publicación sin
 * terminar, NO se escribe. Esa misma copia reintenta el aviso y pisaría lo que
 * se acaba de sumar con el número viejo de la web.
 *
 * FUNCIONES PURAS Y UN ORQUESTADOR CON DEPENDENCIAS INYECTADAS, igual que
 * `precios.ts`: se prueba entero con un Mercado Libre de mentira
 * (`scripts/ml-stock-selftest.ts`). Las dependencias de verdad están en
 * `stock-optisys-deps.ts`.
 *
 * EL CANDADO
 *
 * `simular` lee y dice qué haría, sin escribir. `aplicar` exige además
 * `escrituraEncendida`, que sale de una variable PROPIA del servidor
 * (`ML_STOCK_ESCRITURA=1`, distinta de la de precios): mientras no esté puesta,
 * ningún pedido puede escribir stock aunque llegue con la clave correcta.
 */
import { NextResponse } from 'next/server';
import { autorizadoOptiSys } from '@/lib/auth/optisys';

export const ML_ITEM_ID = /^MLA\d{5,15}$/;
const ML_VARIATION_ID = /^\d{1,20}$/;

/** Cuántos cambios por pedido. Tiene que coincidir con la óptica. */
export const MAX_POR_LOTE = 5;

/** Tope de una cantidad, contra un cero de más. */
export const CANTIDAD_MAXIMA = 9_999;

/* ------------------------------------------------------------------ pedido */

export type CambioDeStock = {
  itemId: string;
  /** El color dentro de la publicación. Null: la publicación no tiene colores. */
  variationId: string | null;
  /** Lo que se vio publicado al revisar. Si cambió, no se toca. */
  de: number;
  /** Lo que quedaría: `de` más lo que entró con la factura. */
  a: number;
};

export type PedidoDeStock = { modo: 'simular' | 'aplicar'; cambios: CambioDeStock[] };

export class PedidoInvalido extends Error {}

export class EscrituraApagada extends Error {
  constructor() {
    super('La escritura de stock en Mercado Libre está apagada en el servidor.');
  }
}

const esObjeto = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** El mismo cambio dos veces en un pedido. */
export const llaveDeCambio = (c: { itemId: string; variationId: string | null }) =>
  `${c.itemId}|${c.variationId ?? ''}`;

/**
 * Revisa la FORMA de lo que llegó y lanza `PedidoInvalido` con el motivo. Que
 * los números sirvan (enteros, sin negativos, que sumen) se decide después,
 * cambio por cambio: eso vuelve como `no_se_toca`, con su motivo.
 */
export function leerPedido(crudo: unknown): PedidoDeStock {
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
  const cambios = lista.map((c, i): CambioDeStock => {
    if (!esObjeto(c)) throw new PedidoInvalido(`El cambio ${i + 1} no es un objeto.`);
    const itemId = typeof c.itemId === 'string' ? c.itemId.trim().toUpperCase() : '';
    if (!ML_ITEM_ID.test(itemId)) {
      throw new PedidoInvalido(`El cambio ${i + 1} no trae una publicación válida.`);
    }
    const cruda = c.variationId ?? null;
    if (cruda !== null && !(typeof cruda === 'string' && ML_VARIATION_ID.test(cruda))) {
      throw new PedidoInvalido(`${itemId}: el color no es válido.`);
    }
    const variationId = cruda as string | null;
    const llave = llaveDeCambio({ itemId, variationId });
    if (vistos.has(llave)) throw new PedidoInvalido(`${itemId} está repetida.`);
    vistos.add(llave);
    if (typeof c.de !== 'number' || typeof c.a !== 'number') {
      throw new PedidoInvalido(`${itemId}: las cantidades tienen que ser números.`);
    }
    return { itemId, variationId, de: c.de, a: c.a };
  });
  return { modo, cambios };
}

/* --------------------------------------------------------------- lo leído */

/** Lo que se mira de un stock de Mercado Libre, antes y después. */
export type FotoDeStock = {
  estado: string | null;
  subEstados: string[];
  precio: number | null;
  /** Las que hay publicadas de este color (o de la publicación, si no tiene). */
  cantidad: number | null;
  /** El "User Product": las publicaciones con el mismo comparten el stock. */
  producto: string | null;
};

const num = (v: unknown): number | null =>
  typeof v === 'number' && Number.isFinite(v) ? v : null;
const texto = (v: unknown): string | null => {
  const t = typeof v === 'string' || typeof v === 'number' ? String(v).trim() : '';
  return t ? t : null;
};
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** Por qué un cambio no se hace, con un código para la óptica y el texto para el mostrador. */
export type Negativa = { codigo: string; motivo: string };
const no = (codigo: string, motivo: string): Negativa => ({ codigo, motivo });

export type UnidadLeida = {
  foto: FotoDeStock;
  /**
   * Con qué códigos puede estar anotado este color en la web
   * (`mercadolibre_variation_code`): el id, el SKU del vendedor o el nombre del
   * diseño, igual que en `sync-stock.ts`. Vacío: la publicación no tiene colores.
   */
  codigos: string[];
  conColores: boolean;
};

/**
 * El stock que se pide, dentro de la publicación. Devuelve la negativa si no se
 * puede ubicar: la publicación tiene colores y no se dijo cuál, o el color no
 * está.
 */
export function unidadDe(
  item: unknown,
  variationId: string | null,
): { ok: true; unidad: UnidadLeida } | { ok: false; negativa: Negativa } {
  const i = esObjeto(item) ? item : {};
  const variaciones = lista(i.variations).filter(esObjeto);
  const base = {
    estado: texto(i.status),
    subEstados: lista(i.sub_status).filter((s): s is string => typeof s === 'string'),
  };
  if (variaciones.length === 0) {
    if (variationId !== null) {
      return {
        ok: false,
        negativa: no('variacion_inexistente', 'la publicación no tiene colores y el pedido nombra uno'),
      };
    }
    return {
      ok: true,
      unidad: {
        foto: {
          ...base,
          precio: num(i.price),
          cantidad: num(i.available_quantity),
          producto: texto(i.user_product_id),
        },
        codigos: [],
        conColores: false,
      },
    };
  }
  if (variationId === null) {
    return {
      ok: false,
      negativa: no('falta_variacion', 'la publicación tiene colores y el pedido no dice cuál'),
    };
  }
  const v = variaciones.find((x) => texto(x.id) === variationId);
  if (!v) {
    return {
      ok: false,
      negativa: no('variacion_inexistente', `el color ${variationId} ya no está en la publicación`),
    };
  }
  const codigos = [variationId];
  const sku = texto(v.seller_custom_field);
  if (sku) codigos.push(sku);
  const diseno = lista(v.attribute_combinations)
    .filter(esObjeto)
    .find((c) => c.id === 'DESIGN' || c.id === 'COLOR');
  const nombre = texto(diseno?.value_name)?.split(' - ')[0]?.trim();
  if (nombre) codigos.push(nombre);
  return {
    ok: true,
    unidad: {
      foto: {
        ...base,
        precio: num(v.price) ?? num(i.price),
        cantidad: num(v.available_quantity),
        producto: texto(v.user_product_id),
      },
      codigos,
      conColores: true,
    },
  };
}

/** Los números del pedido, sin mirar Mercado Libre. Null: sirven. */
export function motivoDeLosNumeros(c: CambioDeStock): Negativa | null {
  if (!Number.isInteger(c.de) || !Number.isInteger(c.a)) {
    return no('cantidad_invalida', 'las cantidades tienen que ser números enteros');
  }
  if (c.a < 0 || c.de < 0) return no('negativo', 'el stock nunca puede quedar en negativo');
  if (c.a > CANTIDAD_MAXIMA) {
    return no('cantidad_invalida', `son demasiadas unidades (el tope es ${CANTIDAD_MAXIMA})`);
  }
  if (c.a < c.de) return no('no_suma', `quedaría en ${c.a} y hoy hay ${c.de}: esta consulta sólo suma`);
  if (c.a === c.de) return no('no_suma', 'no hay nada para sumar');
  return null;
}

/**
 * Lo que no se toca nunca, esté como esté el número: las de catálogo (se
 * trabaja sobre las tradicionales) y lo que despacha Full (ese stock lo lleva
 * Mercado Libre). Sin saber cómo se envía tampoco se toca.
 */
export function motivoDeFondo(item: unknown): Negativa | null {
  const i = esObjeto(item) ? item : {};
  if (i.catalog_listing === true) return no('catalogo', 'es una publicación de catálogo: no se toca');
  const logistica = texto(esObjeto(i.shipping) ? i.shipping.logistic_type : null);
  if (logistica === 'fulfillment') {
    return no('full', 'la despacha Full: ese stock lo maneja Mercado Libre');
  }
  if (!logistica) return no('logistica_sin_dato', 'no se pudo saber si la despacha Full');
  return null;
}

/** El estado de la publicación y el número de hoy. Null: se le puede sumar. */
export function motivoDeHoy(foto: FotoDeStock, de: number): Negativa | null {
  if (foto.estado !== 'active' && foto.estado !== 'paused') {
    return foto.estado === 'closed'
      ? no('cerrada', 'está cerrada')
      : no('cerrada', `no está activa ni pausada (${foto.estado ?? 'sin estado'})`);
  }
  const frenos = foto.subEstados.filter((s) => s !== 'out_of_stock');
  if (foto.estado === 'paused' && frenos.length > 0) {
    return no('frenada', `Mercado Libre la tiene frenada (${frenos.join(', ')}): hay que mirarla allá`);
  }
  if (foto.cantidad === null) return no('sin_cantidad', 'Mercado Libre no dijo cuántas hay publicadas');
  if (foto.cantidad !== de) {
    return no(
      'cambio',
      `Mercado Libre muestra ${foto.cantidad} y al revisar había ${de}: cambió desde que lo miraste`,
    );
  }
  return null;
}

const mismoPrecio = (a: number | null, b: number | null) =>
  a === b || (a !== null && b !== null && Math.abs(a - b) < 0.005);

/**
 * Después de escribir: ¿cambió algo más que la cantidad? Lo único esperado es
 * que una pausada por falta de stock deje de figurar agotada: Mercado Libre la
 * vuelve a activar solo, y puede tardar un momento en pasar de una cosa a la
 * otra. Null: nada más.
 */
export function otraCosaCambio(antes: FotoDeStock, despues: FotoDeStock): string | null {
  if (!mismoPrecio(antes.precio, despues.precio)) {
    return `el precio pasó de ${antes.precio} a ${despues.precio}`;
  }
  const subs = (f: FotoDeStock) => [...f.subEstados].sort().join(',');
  const igual = antes.estado === despues.estado && subs(antes) === subs(despues);
  const dejoDeEstarAgotada =
    antes.estado === 'paused' &&
    antes.subEstados.includes('out_of_stock') &&
    (despues.estado === 'active' || despues.estado === 'paused') &&
    despues.subEstados.every((s) => antes.subEstados.includes(s));
  if (!igual && !dejoDeEstarAgotada) {
    const como = (f: FotoDeStock) =>
      `${f.estado ?? 'sin estado'}${f.subEstados.length ? ` (${subs(f)})` : ''}`;
    return `el estado pasó de ${como(antes)} a ${como(despues)}`;
  }
  return null;
}

/* -------------------------------------------------------------- resultados */

/**
 * Los mismos nombres que en precios. `ya_aplicado`: Mercado Libre ya muestra el
 * número pedido; no se escribe y cuenta como hecho.
 */
export type EstadoDeCambio =
  | 'simulado'
  | 'cambiado'
  | 'ya_aplicado'
  | 'no_se_toca'
  | 'fallo'
  | 'no_intentado';

export type EstadoDeLaWeb = 'actualizada' | 'pendiente' | 'no_esta_en_la_web';

export type ResultadoDeStock = {
  itemId: string;
  variationId: string | null;
  estado: EstadoDeCambio;
  /** Para decirle al mostrador por qué no, o qué mirar. */
  motivo: string | null;
  /** El motivo en una palabra, para que la óptica lo reconozca. */
  codigo: string | null;
  antes: FotoDeStock | null;
  despues: FotoDeStock | null;
  /** Se volvió a leer y quedó el número pedido, sin que cambiara nada más. */
  verificado: boolean;
  /** Cómo quedó la web. Null: no se escribió nada (o es un simulacro). */
  web: EstadoDeLaWeb | null;
};

/** Una variante de la web atada a la publicación. */
export type VarianteDeLaWeb = {
  /** `mercadolibre_variation_code`. Null: la publicación no tiene colores. */
  codigo: string | null;
  stock: number;
  /** Tiene un aviso de stock hacia Mercado Libre sin terminar, o se movió recién. */
  enCamino: boolean;
};

export type DependenciasDeStock = {
  /** La publicación tal como la devuelve Mercado Libre, o el motivo si no se pudo. */
  leer(itemId: string): Promise<{ ok: true; item: unknown } | { ok: false; motivo: string }>;
  /** La ÚNICA escritura: `available_quantity` de la publicación o de un color. */
  escribir(
    itemId: string,
    variationId: string | null,
    cantidad: number,
  ): Promise<{ ok: true } | { ok: false; motivo: string }>;
  esperar(ms: number): Promise<void>;
  /** Las variantes de la web de esa publicación. Null: no se pudo saber. */
  variantesDeLaWeb(itemId: string): Promise<VarianteDeLaWeb[] | null>;
  /** Corre la copia Mercado Libre -> web de siempre y devuelve cómo quedaron. */
  copiarALaWeb(itemId: string): Promise<VarianteDeLaWeb[] | null>;
  /** `ML_STOCK_ESCRITURA=1`. Sin esto no se escribe, pase lo que pase. */
  escrituraEncendida: boolean;
  /** El reloj, para las pruebas. */
  ahora?(): number;
};

/** Lo que tarda Mercado Libre en reflejar un cambio recién hecho. */
export const ESPERA_DESPUES_DE_ESCRIBIR_MS = 4_000;
/** Pasado este tiempo no se empieza otro cambio: el pedido muere a los 60 s. */
export const MAXIMO_PARA_EMPEZAR_OTRO_MS = 20_000;
/** Pasado este tiempo no se corre la copia a la web: queda para la de cada hora. */
export const MAXIMO_PARA_LA_WEB_MS = 42_000;

const varianteDe = (web: VarianteDeLaWeb[], u: UnidadLeida) =>
  web.find((v) => (u.conColores ? v.codigo !== null && u.codigos.includes(v.codigo) : v.codigo === null));

type EnCurso = {
  cambio: CambioDeStock;
  resultado: ResultadoDeStock;
  /** Lo que hace falta para comprobar después. Null: no se escribió. */
  escrito: { antes: FotoDeStock; unidad: UnidadLeida; dudoso: string | null } | null;
  /** La unidad tal como se la vio al final, para comparar con la web. */
  unidad: UnidadLeida | null;
};

/**
 * Procesa el pedido. Primero mira y escribe de a uno; después espera una sola
 * vez y vuelve a leer todo lo escrito; al final corre la copia a la web.
 *
 * Frena al primer problema: los que faltan quedan como `no_intentado`. Uno que
 * "no se toca" no frena a los demás: es una decisión, no un problema.
 */
export async function sumarStock(
  deps: DependenciasDeStock,
  pedido: PedidoDeStock,
): Promise<ResultadoDeStock[]> {
  if (pedido.modo === 'aplicar' && !deps.escrituraEncendida) throw new EscrituraApagada();

  const reloj = () => deps.ahora?.() ?? Date.now();
  const empezo = reloj();
  const transcurrido = () => reloj() - empezo;
  const aplicar = pedido.modo === 'aplicar';

  const enCurso: EnCurso[] = [];
  /** Los stocks compartidos a los que este pedido ya les apuntó. */
  const productos = new Set<string>();
  let frenado: string | null = null;

  for (const [n, c] of pedido.cambios.entries()) {
    const base: ResultadoDeStock = {
      itemId: c.itemId,
      variationId: c.variationId,
      estado: 'fallo',
      motivo: null,
      codigo: null,
      antes: null,
      despues: null,
      verificado: false,
      web: null,
    };
    const anotar = (r: Partial<ResultadoDeStock>, extra: Partial<EnCurso> = {}) =>
      enCurso.push({ cambio: c, resultado: { ...base, ...r }, escrito: null, unidad: null, ...extra });
    const negar = (x: Negativa, antes: FotoDeStock | null = null) =>
      anotar({ estado: 'no_se_toca', motivo: x.motivo, codigo: x.codigo, antes });

    if (!frenado && n > 0 && transcurrido() > MAXIMO_PARA_EMPEZAR_OTRO_MS) {
      frenado = 'No entró en esta vuelta: queda para la próxima.';
    }
    if (frenado) {
      anotar({ estado: 'no_intentado', motivo: frenado });
      continue;
    }

    const numeros = motivoDeLosNumeros(c);
    if (numeros) {
      negar(numeros);
      continue;
    }

    /*
     * La web se mira ANTES de leer Mercado Libre, y no después: así entre esa
     * lectura y la escritura no queda nada en el medio. Mercado Libre no tiene
     * "escribí sólo si sigue igual", de modo que una venta que entre justo en ese
     * instante no se ve; lo único que se puede hacer es que el instante sea corto.
     */
    const web = await deps.variantesDeLaWeb(c.itemId).catch(() => null);

    const leida = await deps.leer(c.itemId);
    if (!leida.ok) {
      if (leida.motivo === 'not_found') {
        negar(no('no_encontrada', 'Mercado Libre ya no la encuentra'));
        continue;
      }
      anotar({ motivo: `No se pudo leer: ${leida.motivo}`, codigo: 'no_se_pudo_leer' });
      frenado = 'Se frenó antes por un problema en la anterior.';
      continue;
    }

    const ubicada = unidadDe(leida.item, c.variationId);
    if (!ubicada.ok) {
      negar(ubicada.negativa);
      continue;
    }
    const { unidad } = ubicada;
    const antes = unidad.foto;

    const fondo = motivoDeFondo(leida.item);
    if (fondo) {
      negar(fondo, antes);
      continue;
    }

    // Dos cambios al mismo stock compartido sumarían dos veces: va uno solo.
    if (antes.producto && productos.has(antes.producto)) {
      negar(no('mismo_stock', 'comparte el stock con otra publicación de este mismo pedido'), antes);
      continue;
    }
    if (antes.producto) productos.add(antes.producto);

    // Ya muestra el número pedido: no es tocar, es comprobar.
    if (antes.cantidad === c.a) {
      anotar(
        {
          estado: 'ya_aplicado',
          motivo: 'Mercado Libre ya mostraba esa cantidad.',
          antes,
          despues: antes,
          verificado: true,
        },
        { unidad },
      );
      continue;
    }

    const hoy = motivoDeHoy(antes, c.de);
    if (hoy) {
      negar(hoy, antes);
      continue;
    }

    // La web está por avisarle su propio número a Mercado Libre: pisaría la suma.
    if (web === null) {
      negar(no('web_sin_dato', 'no se pudo saber si la página web tiene un aviso de stock en camino'), antes);
      continue;
    }
    if (varianteDe(web, unidad)?.enCamino) {
      negar(
        no(
          'web_pendiente',
          'la página web tiene un aviso de stock sin terminar hacia esta publicación y lo pisaría: probá de nuevo en un rato',
        ),
        antes,
      );
      continue;
    }

    if (!aplicar) {
      anotar({ estado: 'simulado', antes });
      continue;
    }

    const escrito = await deps.escribir(c.itemId, c.variationId, c.a);
    if (!escrito.ok && escrito.motivo !== 'network_error') {
      anotar({
        motivo: `Mercado Libre no aceptó el cambio: ${escrito.motivo}`,
        codigo: 'no_se_pudo_escribir',
        antes,
      });
      frenado = 'Se frenó antes por un problema en la anterior.';
      continue;
    }
    // Un corte a mitad de camino no dice si llegó a escribir: se comprueba leyendo.
    anotar({ antes }, { escrito: { antes, unidad, dudoso: escrito.ok ? null : escrito.motivo } });
    if (!escrito.ok) frenado = 'Se frenó antes por un problema en la anterior.';
  }

  /* Volver a leer todo lo escrito, después de una sola espera. */
  const porComprobar = enCurso.filter((e) => e.escrito);
  if (porComprobar.length > 0) await deps.esperar(ESPERA_DESPUES_DE_ESCRIBIR_MS);
  for (const e of porComprobar) {
    const { antes, dudoso } = e.escrito!;
    const c = e.cambio;
    const vuelta = await deps.leer(c.itemId);
    const ahora = vuelta.ok ? unidadDe(vuelta.item, c.variationId) : null;
    if (!ahora || !ahora.ok) {
      const porque = vuelta.ok ? 'el color ya no está' : vuelta.motivo;
      e.resultado = dudoso
        ? {
            ...e.resultado,
            motivo: `No se sabe si se escribió (${dudoso}) y no se pudo volver a mirar: ${porque}.`,
            codigo: 'no_se_pudo_comprobar',
          }
        : {
            ...e.resultado,
            estado: 'cambiado',
            motivo: `Mercado Libre aceptó el cambio, pero no se pudo volver a mirar para comprobarlo: ${porque}.`,
            codigo: 'no_se_pudo_comprobar',
          };
      continue;
    }
    const despues = ahora.unidad.foto;
    e.unidad = ahora.unidad;
    if (despues.cantidad === c.a) {
      const otra = otraCosaCambio(antes, despues);
      e.resultado = {
        ...e.resultado,
        estado: 'cambiado',
        despues,
        verificado: otra === null,
        motivo: otra ? `La cantidad quedó, pero ${otra}: revisala en Mercado Libre.` : null,
        codigo: otra ? 'cambio_otra_cosa' : null,
      };
    } else if (dudoso) {
      e.resultado = {
        ...e.resultado,
        despues,
        motivo: `Mercado Libre no aceptó el cambio: ${dudoso}`,
        codigo: 'no_se_pudo_escribir',
      };
    } else if (despues.cantidad === c.de) {
      // Dijo que sí y sigue mostrando lo de antes: no se da por hecho.
      e.resultado = {
        ...e.resultado,
        despues,
        motivo: `Mercado Libre aceptó el cambio pero sigue mostrando ${c.de}. Volvé a revisar en unos minutos antes de intentar de nuevo.`,
        codigo: 'sin_reflejar',
      };
    } else {
      e.resultado = {
        ...e.resultado,
        estado: 'cambiado',
        despues,
        motivo: `Se escribió ${c.a}, pero al volver a mirar Mercado Libre muestra ${despues.cantidad ?? 'un número que no se pudo leer'}: puede haber entrado una venta justo. Miralo allá.`,
        codigo: 'cantidad_distinta',
      };
    }
  }

  /* La web: un agregado. Pase lo que pase, la respuesta sale. */
  if (aplicar) {
    const copias = new Map<string, VarianteDeLaWeb[] | null>();
    for (const e of enCurso) {
      const r = e.resultado;
      if (r.estado !== 'cambiado' && r.estado !== 'ya_aplicado') continue;
      if (!copias.has(r.itemId)) {
        const copia =
          transcurrido() > MAXIMO_PARA_LA_WEB_MS
            ? null
            : await deps.copiarALaWeb(r.itemId).catch((err) => {
                console.error('stock ML: falló la copia a la web', err instanceof Error ? err.message : err);
                return null;
              });
        copias.set(r.itemId, copia);
      }
      const web = copias.get(r.itemId) ?? null;
      const suya = web && e.unidad ? varianteDe(web, e.unidad) : undefined;
      const esperado = r.despues?.cantidad ?? null;
      r.web =
        web === null || !e.unidad
          ? 'pendiente'
          : !suya
            ? 'no_esta_en_la_web'
            : esperado !== null && suya.stock === esperado
              ? 'actualizada'
              : 'pendiente';
    }
  }

  return enCurso.map((e) => e.resultado);
}

/* ------------------------------------------------------------------- ruta */

/**
 * Lo que hace `POST /api/optisys/ml/stock`, separado de la ruta para poder
 * probarlo con un Mercado Libre de mentira (`scripts/ml-stock-selftest.ts`).
 *
 * CONTRATO CON LA ÓPTICA (`lib/mercadolibre/stock-ml.ts` allá)
 *
 *   200 { ok: true, modo, escritura, resultados: [...] }
 *       `escritura` dice si este servidor tiene encendida la escritura de
 *       stock. La óptica lo usa para ofrecer o no el botón de sumar.
 *   400 pedido_invalido   el pedido está mal armado (con `detalle`).
 *   401 / 503             sin clave, o la tienda sin OPTISYS_TOKEN.
 *   403 escritura_apagada se pidió aplicar y la escritura está apagada.
 *
 * Un stock que no se pudo sumar NO es un error del pedido: vuelve dentro de
 * `resultados` con su estado, su código y su motivo.
 */
export async function atenderStock(request: Request, deps: DependenciasDeStock): Promise<Response> {
  const rechazo = autorizadoOptiSys(request);
  if (rechazo) return rechazo;

  let crudo: unknown;
  try {
    crudo = await request.json();
  } catch {
    return falla('pedido_invalido', 400, 'El cuerpo del pedido no es JSON.');
  }

  let pedido: PedidoDeStock;
  try {
    pedido = leerPedido(crudo);
  } catch (e) {
    if (e instanceof PedidoInvalido) return falla('pedido_invalido', 400, e.message);
    throw e;
  }

  try {
    const resultados = await sumarStock(deps, pedido);
    return responder(
      { ok: true, modo: pedido.modo, escritura: deps.escrituraEncendida, resultados },
      200,
    );
  } catch (e) {
    if (e instanceof EscrituraApagada) return falla('escritura_apagada', 403, e.message);
    // Sin volcar nada de la respuesta de Mercado Libre: alcanza con el motivo.
    console.error('stock ML: falló el pedido', e instanceof Error ? e.message : e);
    return falla('error_interno', 500);
  }
}

function responder(cuerpo: object, status: number) {
  return NextResponse.json(cuerpo, { status, headers: { 'Cache-Control': 'no-store' } });
}

function falla(error: string, status: number, detalle?: string) {
  return responder({ ok: false, error, ...(detalle ? { detalle } : {}) }, status);
}
