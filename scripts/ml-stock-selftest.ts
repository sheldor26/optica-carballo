/**
 * Script: ml-stock-selftest
 *
 * Prueba, sin red, sin base y sin credenciales, la suma de stock a una
 * publicación de Mercado Libre: el pedido, cada motivo para NO tocar, el candado
 * de la escritura, la comprobación de después, la copia a la web y la ruta
 * completa. Mercado Libre y la web son objetos en memoria que además saben
 * portarse mal (ignorar el cambio, cambiar otra cosa, rechazar, cortarse, vender
 * justo) para ver que las salvaguardas frenan.
 *
 * NADA de esto sale de la computadora: no hay ningún `fetch`.
 *
 * Uso:  pnpm exec tsx --conditions=react-server scripts/ml-stock-selftest.ts
 * Sale con código 1 si algo falla.
 */
import assert from 'node:assert/strict';
import {
  atenderStock,
  EscrituraApagada,
  leerPedido,
  MAX_POR_LOTE,
  motivoDeFondo,
  motivoDeHoy,
  motivoDeLosNumeros,
  otraCosaCambio,
  PedidoInvalido,
  sumarStock,
  unidadDe,
  type DependenciasDeStock,
  type PedidoDeStock,
  type VarianteDeLaWeb,
} from '../lib/integrations/mercadolibre/stock-optisys';

let pasaron = 0;
async function caso(nombre: string, fn: () => void | Promise<void>) {
  try {
    await fn();
    pasaron += 1;
    console.log(`  ok   ${nombre}`);
  } catch (err) {
    console.error(`  FALLA ${nombre}\n       ${(err as Error).message}`);
    process.exitCode = 1;
  }
}

type VariacionML = { id: number; available_quantity: number | null; [campo: string]: unknown };
type ItemML = {
  id: string;
  status: string;
  sub_status: string[];
  price: number | null;
  available_quantity: number | null;
  variations: VariacionML[];
  [campo: string]: unknown;
};

/** Con la forma de `/items/{id}?include_attributes=all`, todo inventado. */
const item = (extra: Record<string, unknown> = {}): ItemML => ({
  id: 'MLA1000000001',
  status: 'active',
  sub_status: [],
  currency_id: 'ARS',
  price: 104885,
  available_quantity: 2,
  catalog_listing: false,
  user_product_id: 'MLAU1',
  title: 'Anteojo de sol Rusty And Now',
  shipping: { mode: 'me2', free_shipping: true, logistic_type: 'xd_drop_off' },
  variations: [],
  ...extra,
});

const NEGRO = 111111;
const AZUL = 222222;
const conColores = (extra: Record<string, unknown> = {}): ItemML =>
  item({
    id: 'MLA1000000002',
    available_quantity: 5,
    user_product_id: null,
    variations: [
      { id: NEGRO, price: 104885, available_quantity: 1, user_product_id: 'MLAU10', seller_custom_field: 'RYAN-NEGRO', attribute_combinations: [{ id: 'COLOR', value_name: 'Negro' }] },
      { id: AZUL, price: 104885, available_quantity: 4, user_product_id: 'MLAU11', seller_custom_field: null, attribute_combinations: [{ id: 'COLOR', value_name: 'Azul - espejado' }] },
    ],
    ...extra,
  });

type Conducta = {
  /** Mercado Libre contesta que sí pero no cambia la cantidad. */
  ignora?: Set<string>;
  /** Cambia la cantidad y además el precio. */
  tocaElPrecio?: Set<string>;
  /** Rechaza la escritura. */
  rechaza?: Set<string>;
  /** La escritura llega, pero la respuesta se corta. */
  seCortaPeroEscribe?: Set<string>;
  /** La escritura se corta y no llega. */
  seCorta?: Set<string>;
  /** No se deja leer. */
  noLee?: Set<string>;
  /** Entra una venta apenas se escribe. */
  vendeJusto?: Set<string>;
  /** La copia a la web revienta. */
  laWebRevienta?: boolean;
  /** No se puede consultar la web. */
  laWebNoContesta?: boolean;
  /** La copia a la web corre pero no llega a pisar el stock. */
  laWebNoCopia?: boolean;
};

type FilaWeb = { itemId: string; codigo: string | null; stock: number; enCamino?: boolean };

/** Un Mercado Libre y una web en memoria, con contadores de lo que les pasó. */
function mundo(items: ItemML[], conducta: Conducta = {}, escrituraEncendida = true, web: FilaWeb[] = []) {
  const tienda = new Map(items.map((i) => [i.id, structuredClone(i)]));
  const filas = web.map((f) => ({ ...f }));
  const cuentas = {
    lecturas: 0,
    escrituras: [] as { id: string; variacion: string | null; cantidad: number }[],
    pausas: 0,
    copias: [] as string[],
    consultasWeb: 0,
  };
  const deLaWeb = (itemId: string): VarianteDeLaWeb[] =>
    filas.filter((f) => f.itemId === itemId).map((f) => ({ codigo: f.codigo, stock: f.stock, enCamino: f.enCamino === true }));
  const poner = (i: ItemML, variacion: string | null, cantidad: number) => {
    if (variacion === null) i.available_quantity = cantidad;
    else i.variations.find((v) => String(v.id) === variacion)!.available_quantity = cantidad;
  };
  const deps: DependenciasDeStock = {
    escrituraEncendida,
    esperar: async () => void (cuentas.pausas += 1),
    leer: async (id) => {
      cuentas.lecturas += 1;
      if (conducta.noLee?.has(id)) return { ok: false, motivo: 'rate_limited' };
      const i = tienda.get(id);
      return i ? { ok: true, item: structuredClone(i) } : { ok: false, motivo: 'not_found' };
    },
    escribir: async (id, variacion, cantidad) => {
      cuentas.escrituras.push({ id, variacion, cantidad });
      if (conducta.rechaza?.has(id)) return { ok: false, motivo: 'unknown' };
      if (conducta.seCorta?.has(id)) return { ok: false, motivo: 'network_error' };
      const i = tienda.get(id)!;
      if (!conducta.ignora?.has(id)) {
        poner(i, variacion, conducta.vendeJusto?.has(id) ? cantidad - 1 : cantidad);
        // A una agotada Mercado Libre la reactiva sola cuando recibe stock.
        if (i.status === 'paused' && i.sub_status.includes('out_of_stock')) {
          i.status = 'active';
          i.sub_status = [];
        }
      }
      if (conducta.tocaElPrecio?.has(id)) i.price = 1;
      return conducta.seCortaPeroEscribe?.has(id) ? { ok: false, motivo: 'network_error' } : { ok: true };
    },
    variantesDeLaWeb: async (id) => {
      cuentas.consultasWeb += 1;
      return conducta.laWebNoContesta ? null : deLaWeb(id);
    },
    copiarALaWeb: async (id) => {
      cuentas.copias.push(id);
      if (conducta.laWebRevienta) throw new Error('clave secreta abc123 en el mensaje');
      if (!conducta.laWebNoCopia) {
        // La copia de siempre: el stock de la web pasa a ser el de Mercado Libre.
        const i = tienda.get(id)!;
        for (const f of filas.filter((x) => x.itemId === id)) {
          const v = i.variations.find((x) => [String(x.id), x.seller_custom_field].includes(f.codigo));
          const hoy = f.codigo === null ? i.available_quantity : v?.available_quantity;
          if (typeof hoy === 'number') f.stock = hoy;
        }
      }
      return deLaWeb(id);
    },
  };
  return { deps, tienda, cuentas, filas };
}

const pedido = (
  modo: 'simular' | 'aplicar',
  ...cambios: [string, string | number | null, number, number][]
): PedidoDeStock => ({
  modo,
  cambios: cambios.map(([itemId, v, de, a]) => ({ itemId, variationId: v === null ? null : String(v), de, a })),
});

const UNA = 'MLA1000000001';
const DOS = 'MLA1000000002';

async function main() {
  console.log('Suma de stock en Mercado Libre (sin red):');

  /* ------------------------------------------------------------ el pedido */

  await caso('el pedido: lo válido pasa y por omisión es simulacro', () => {
    const p = leerPedido({ cambios: [{ itemId: ' mla1000000001 ', de: 2, a: 5 }] });
    assert.deepEqual(p, { modo: 'simular', cambios: [{ itemId: UNA, variationId: null, de: 2, a: 5 }] });
    const q = leerPedido({ modo: 'aplicar', cambios: [{ itemId: DOS, variationId: '111111', de: 1, a: 2 }, { itemId: DOS, variationId: '222222', de: 4, a: 6 }] });
    assert.equal(q.modo, 'aplicar');
    assert.deepEqual(q.cambios.map((c) => c.variationId), ['111111', '222222']);
  });

  await caso('el pedido: lo mal armado se rechaza con motivo', () => {
    const mal = (crudo: unknown, que: RegExp) =>
      assert.throws(() => leerPedido(crudo), (e) => e instanceof PedidoInvalido && que.test(e.message));
    const c = (extra: object = {}) => ({ itemId: UNA, variationId: null, de: 2, a: 5, ...extra });
    mal(null, /no es un objeto/);
    mal([], /no es un objeto/);
    mal({ modo: 'borrar', cambios: [c()] }, /modo/);
    mal({ cambios: [] }, /ningún cambio/);
    mal({}, /ningún cambio/);
    mal({ cambios: Array.from({ length: MAX_POR_LOTE + 1 }, (_, i) => c({ itemId: `MLA10000000${10 + i}` })) }, /máximo/);
    mal({ cambios: [c({ itemId: 'MLA12' })] }, /publicación válida/);
    mal({ cambios: [c({ itemId: '../etc' })] }, /publicación válida/);
    mal({ cambios: [c(), c()] }, /repetida/);
    mal({ cambios: [c({ variationId: '1' }), c({ variationId: '1' })] }, /repetida/);
    mal({ cambios: [c({ variationId: 'azul' })] }, /color/);
    mal({ cambios: [c({ variationId: 111 })] }, /color/);
    mal({ cambios: [c({ a: '5' })] }, /números/);
    mal({ cambios: [c({ de: null })] }, /números/);
    mal({ cambios: [5] }, /no es un objeto/);
  });

  /* -------------------------------------------- cada motivo, uno por uno */

  await caso('los números: enteros, sin negativos y sólo para sumar', () => {
    const n = (de: number, a: number) => motivoDeLosNumeros({ itemId: UNA, variationId: null, de, a })?.codigo ?? null;
    assert.equal(n(2, 5), null);
    assert.equal(n(0, 1), null);
    assert.equal(n(2, 4.5), 'cantidad_invalida');
    assert.equal(n(1.5, 4), 'cantidad_invalida');
    assert.equal(n(2, Number.NaN), 'cantidad_invalida');
    assert.equal(n(2, Number.POSITIVE_INFINITY), 'cantidad_invalida');
    assert.equal(n(2, 100_000), 'cantidad_invalida');
    assert.equal(n(2, -1), 'negativo');
    assert.equal(n(-1, 3), 'negativo');
    assert.equal(n(5, 2), 'no_suma');
    assert.equal(n(5, 5), 'no_suma');
  });

  await caso('lo que no se toca nunca: catálogo, Full y sin saber cómo se envía', () => {
    assert.equal(motivoDeFondo(item()), null);
    assert.equal(motivoDeFondo(item({ catalog_listing: true }))?.codigo, 'catalogo');
    assert.equal(motivoDeFondo(item({ shipping: { logistic_type: 'fulfillment' } }))?.codigo, 'full');
    assert.equal(motivoDeFondo(item({ shipping: {} }))?.codigo, 'logistica_sin_dato');
    assert.equal(motivoDeFondo(item({ shipping: null }))?.codigo, 'logistica_sin_dato');
    assert.equal(motivoDeFondo({})?.codigo, 'logistica_sin_dato');
  });

  await caso('el estado y el número de hoy', () => {
    const foto = (extra: Record<string, unknown> = {}) => {
      const u = unidadDe(item(extra), null);
      assert.ok(u.ok);
      return u.unidad.foto;
    };
    assert.equal(motivoDeHoy(foto(), 2), null);
    // Pausada por falta de stock, y pausada a mano: se les suma.
    assert.equal(motivoDeHoy(foto({ status: 'paused', sub_status: ['out_of_stock'], available_quantity: 0 }), 0), null);
    assert.equal(motivoDeHoy(foto({ status: 'paused', sub_status: [] }), 2), null);
    assert.equal(motivoDeHoy(foto({ status: 'paused', sub_status: ['out_of_stock', 'suspended'] }), 2)?.codigo, 'frenada');
    assert.equal(motivoDeHoy(foto({ status: 'closed' }), 2)?.codigo, 'cerrada');
    assert.equal(motivoDeHoy(foto({ status: 'under_review' }), 2)?.codigo, 'cerrada');
    assert.equal(motivoDeHoy(foto({ status: undefined }), 2)?.codigo, 'cerrada');
    assert.equal(motivoDeHoy(foto({ available_quantity: null }), 2)?.codigo, 'sin_cantidad');
    // Cambió desde que se miró: una venta, o alguien lo movió.
    assert.equal(motivoDeHoy(foto({ available_quantity: 1 }), 2)?.codigo, 'cambio');
    assert.match(motivoDeHoy(foto({ available_quantity: 3 }), 2)!.motivo, /muestra 3 y al revisar había 2/);
  });

  await caso('con colores: hay que decir cuál, y tiene que estar', () => {
    const sinDecir = unidadDe(conColores(), null);
    assert.equal(!sinDecir.ok && sinDecir.negativa.codigo, 'falta_variacion');
    const otro = unidadDe(conColores(), '999');
    assert.equal(!otro.ok && otro.negativa.codigo, 'variacion_inexistente');
    const sinColores = unidadDe(item(), String(NEGRO));
    assert.equal(!sinColores.ok && sinColores.negativa.codigo, 'variacion_inexistente');
    const azul = unidadDe(conColores(), String(AZUL));
    assert.ok(azul.ok);
    assert.deepEqual([azul.unidad.foto.cantidad, azul.unidad.foto.producto], [4, 'MLAU11']);
    // Los códigos con los que la web puede tener anotado el color.
    assert.deepEqual(azul.unidad.codigos, [String(AZUL), 'Azul']);
    const negro = unidadDe(conColores(), String(NEGRO));
    assert.ok(negro.ok);
    assert.deepEqual(negro.unidad.codigos, [String(NEGRO), 'RYAN-NEGRO', 'Negro']);
  });

  await caso('después de escribir: lo único que puede cambiar es que una agotada se reactive', () => {
    const f = (extra: object = {}) => ({ estado: 'active', subEstados: [] as string[], precio: 100, cantidad: 2, producto: null, ...extra });
    assert.equal(otraCosaCambio(f(), f({ cantidad: 5 })), null);
    assert.equal(otraCosaCambio(f({ estado: 'paused', subEstados: ['out_of_stock'] }), f()), null);
    // Todavía no la reactivó, pero ya no figura agotada: también es lo esperado.
    assert.equal(otraCosaCambio(f({ estado: 'paused', subEstados: ['out_of_stock'] }), f({ estado: 'paused' })), null);
    // Pero no si aparece un freno que antes no estaba, ni si se cierra.
    assert.match(otraCosaCambio(f({ estado: 'paused', subEstados: ['out_of_stock'] }), f({ estado: 'paused', subEstados: ['suspended'] }))!, /estado pasó de paused \(out_of_stock\) a paused \(suspended\)/);
    assert.match(otraCosaCambio(f({ estado: 'paused', subEstados: ['out_of_stock'] }), f({ estado: 'closed' }))!, /estado/);
    assert.match(otraCosaCambio(f(), f({ subEstados: ['suspended'] }))!, /estado pasó de active a active \(suspended\)/);
    assert.equal(otraCosaCambio(f({ estado: 'paused' }), f({ estado: 'paused' })), null);
    assert.match(otraCosaCambio(f({ estado: 'paused' }), f())!, /estado/);
    assert.match(otraCosaCambio(f(), f({ estado: 'paused' }))!, /estado/);
    assert.match(otraCosaCambio(f(), f({ precio: 90 }))!, /precio/);
    assert.equal(otraCosaCambio(f(), f({ precio: 100.004 })), null);
  });

  /* --------------------------------------------------------- el simulacro */

  await caso('simulacro: lee y dice qué haría, sin escribir ni copiar a la web', async () => {
    const m = mundo([item(), conColores()], {}, false, [{ itemId: UNA, codigo: null, stock: 2 }]);
    const r = await sumarStock(m.deps, pedido('simular', [UNA, null, 2, 5], [DOS, AZUL, 4, 6]));
    assert.deepEqual(r.map((x) => x.estado), ['simulado', 'simulado']);
    assert.deepEqual(r.map((x) => [x.antes?.cantidad, x.despues, x.verificado, x.web]), [[2, null, false, null], [4, null, false, null]]);
    assert.equal(m.cuentas.escrituras.length, 0, 'un simulacro no escribe');
    assert.equal(m.cuentas.copias.length, 0, 'ni copia nada a la web');
    assert.equal(m.tienda.get(UNA)!.available_quantity, 2);
    assert.equal(m.filas[0]!.stock, 2);
  });

  await caso('simulacro: cada negativa sale con su código y no frena a las demás', async () => {
    const m = mundo([
      item({ id: 'MLA1000000011', catalog_listing: true }),
      item({ id: 'MLA1000000012', shipping: { logistic_type: 'fulfillment' }, user_product_id: 'MLAU2' }),
      item({ id: 'MLA1000000013', status: 'closed', user_product_id: 'MLAU3' }),
      item({ id: 'MLA1000000014', available_quantity: 1, user_product_id: 'MLAU4' }),
      item({ id: 'MLA1000000015', user_product_id: 'MLAU5' }),
    ]);
    const r = await sumarStock(
      m.deps,
      pedido('simular', ['MLA1000000011', null, 2, 5], ['MLA1000000012', null, 2, 5], ['MLA1000000013', null, 2, 5], ['MLA1000000014', null, 2, 5], ['MLA1000000015', null, 2, 5]),
    );
    assert.deepEqual(r.map((x) => [x.estado, x.codigo]), [
      ['no_se_toca', 'catalogo'],
      ['no_se_toca', 'full'],
      ['no_se_toca', 'cerrada'],
      ['no_se_toca', 'cambio'],
      ['simulado', null],
    ]);
    assert.ok(r.slice(0, 4).every((x) => typeof x.motivo === 'string' && x.motivo.length > 0));
  });

  await caso('las demás negativas: no existe, números, colores, sin cantidad', async () => {
    const m = mundo([item(), conColores(), item({ id: 'MLA1000000003', available_quantity: null, user_product_id: 'MLAU3' })]);
    const r = await sumarStock(
      m.deps,
      pedido('aplicar', ['MLA1999999999', null, 2, 5], [UNA, null, 5, 2], [DOS, null, 4, 6], [DOS, 999, 4, 6], ['MLA1000000003', null, 2, 5]),
    );
    assert.deepEqual(r.map((x) => [x.estado, x.codigo]), [
      ['no_se_toca', 'no_encontrada'],
      ['no_se_toca', 'no_suma'],
      ['no_se_toca', 'falta_variacion'],
      ['no_se_toca', 'variacion_inexistente'],
      ['no_se_toca', 'sin_cantidad'],
    ]);
    assert.equal(m.cuentas.escrituras.length, 0);
    // Los números malos ni siquiera salen a leer.
    const n = mundo([item()]);
    const rn = await sumarStock(n.deps, pedido('aplicar', [UNA, null, 2, 4.5], [UNA + '1', null, 2, -3]));
    assert.deepEqual(rn.map((x) => x.codigo), ['cantidad_invalida', 'negativo']);
    assert.equal(n.cuentas.lecturas, 0);
  });

  await caso('frenada por Mercado Libre: no se toca', async () => {
    const m = mundo([item({ status: 'paused', sub_status: ['suspended'] })]);
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5]));
    assert.deepEqual([r[0]!.estado, r[0]!.codigo], ['no_se_toca', 'frenada']);
    assert.equal(m.cuentas.escrituras.length, 0);
  });

  /* ------------------------------------------------------------ el candado */

  await caso('EL CANDADO: aplicar con la escritura apagada no lee ni escribe nada', async () => {
    const m = mundo([item()], {}, false);
    await assert.rejects(sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5])), (e) => e instanceof EscrituraApagada);
    assert.deepEqual([m.cuentas.lecturas, m.cuentas.escrituras.length, m.cuentas.consultasWeb], [0, 0, 0]);
    assert.equal(m.tienda.get(UNA)!.available_quantity, 2);
  });

  /* -------------------------------------------------------------- aplicar */

  await caso('aplicar: escribe el número entero, vuelve a leer y comprueba (sin colores y con colores)', async () => {
    const m = mundo([item(), conColores()]);
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5], [DOS, AZUL, 4, 6]));
    assert.deepEqual(r.map((x) => [x.estado, x.verificado, x.antes?.cantidad, x.despues?.cantidad]), [
      ['cambiado', true, 2, 5],
      ['cambiado', true, 4, 6],
    ]);
    assert.deepEqual(m.cuentas.escrituras, [
      { id: UNA, variacion: null, cantidad: 5 },
      { id: DOS, variacion: String(AZUL), cantidad: 6 },
    ]);
    // El otro color no se tocó.
    assert.deepEqual(m.tienda.get(DOS)!.variations.map((v) => v.available_quantity), [1, 6]);
    // Dos lecturas por cambio (antes y después) y UNA sola espera para todos.
    assert.deepEqual([m.cuentas.lecturas, m.cuentas.pausas], [4, 1]);
    assert.deepEqual(r.map((x) => x.motivo), [null, null]);
  });

  await caso('aplicar: entre leer Mercado Libre y escribir no hay nada en el medio (la web se mira antes)', async () => {
    const m = mundo([item()]);
    const pasos: string[] = [];
    const anotando = <A extends unknown[], R>(nombre: string, fn: (...a: A) => R) => (...a: A): R => {
      pasos.push(nombre);
      return fn(...a);
    };
    const deps: DependenciasDeStock = {
      ...m.deps,
      variantesDeLaWeb: anotando('web', m.deps.variantesDeLaWeb),
      leer: anotando('leer', m.deps.leer),
      escribir: anotando('escribir', m.deps.escribir),
      copiarALaWeb: anotando('copiar', m.deps.copiarALaWeb),
    };
    const r = await sumarStock(deps, pedido('aplicar', [UNA, null, 2, 5]));
    assert.deepEqual(r.map((x) => x.estado), ['cambiado']);
    // Una venta que entre entre «leer» y «escribir» no se ve: por eso van pegados.
    assert.deepEqual(pasos, ['web', 'leer', 'escribir', 'leer', 'copiar']);
  });

  await caso('reintentos seguros: lo que ya muestra el número pedido no se vuelve a escribir', async () => {
    // Un pedido anterior se cortó después de que Mercado Libre aceptó: ya muestra 5.
    const m = mundo([item({ available_quantity: 5 }), conColores()]);
    const lote = pedido('aplicar', [UNA, null, 2, 5], [DOS, AZUL, 4, 6]);
    const r = await sumarStock(m.deps, lote);
    assert.deepEqual(r.map((x) => x.estado), ['ya_aplicado', 'cambiado']);
    assert.equal(m.cuentas.escrituras.length, 1, 'sólo se escribió el que faltaba');
    assert.deepEqual([r[0]!.antes?.cantidad, r[0]!.despues?.cantidad, r[0]!.verificado], [5, 5, true]);
    // Repetir todo el lote no suma nada más: ésa es la garantía.
    const otra = await sumarStock(m.deps, lote);
    assert.deepEqual(otra.map((x) => x.estado), ['ya_aplicado', 'ya_aplicado']);
    assert.equal(m.cuentas.escrituras.length, 1);
    assert.deepEqual([m.tienda.get(UNA)!.available_quantity, m.tienda.get(DOS)!.variations[1]!.available_quantity], [5, 6]);
    // En un simulacro también se ve, sin escribir.
    const sim = await sumarStock(m.deps, { ...lote, modo: 'simular' });
    assert.deepEqual(sim.map((x) => x.estado), ['ya_aplicado', 'ya_aplicado']);
    assert.equal(m.cuentas.escrituras.length, 1);
  });

  await caso('si Mercado Libre ya no muestra lo que se vio, no se toca (y no es «ya aplicado»)', async () => {
    // Se vio 2, entró una venta y quedó 1: sumar a ciegas pondría una de más.
    const m = mundo([item({ available_quantity: 1 })]);
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5]));
    assert.deepEqual([r[0]!.estado, r[0]!.codigo, r[0]!.antes?.cantidad], ['no_se_toca', 'cambio', 1]);
    assert.equal(m.cuentas.escrituras.length, 0);
    assert.equal(m.tienda.get(UNA)!.available_quantity, 1);
  });

  await caso('dos publicaciones que comparten el stock: una sola escritura por pedido', async () => {
    const m = mundo([item({ user_product_id: 'MLAU9' }), item({ id: 'MLA1000000003', user_product_id: 'MLAU9' })]);
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5], ['MLA1000000003', null, 2, 5]));
    assert.deepEqual(r.map((x) => [x.estado, x.codigo]), [['cambiado', null], ['no_se_toca', 'mismo_stock']]);
    assert.equal(m.cuentas.escrituras.length, 1);
  });

  await caso('pausadas: se escribe el stock y NO se cambia el estado; la agotada la reactiva Mercado Libre', async () => {
    const m = mundo([
      item({ status: 'paused', sub_status: ['out_of_stock'], available_quantity: 0 }),
      item({ id: 'MLA1000000003', status: 'paused', sub_status: [], user_product_id: 'MLAU3' }),
    ]);
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 0, 3], ['MLA1000000003', null, 2, 5]));
    assert.deepEqual(r.map((x) => [x.estado, x.verificado, x.antes?.estado, x.despues?.estado]), [
      ['cambiado', true, 'paused', 'active'],
      ['cambiado', true, 'paused', 'paused'],
    ]);
    // Lo único que se mandó fue la cantidad.
    assert.deepEqual(m.cuentas.escrituras.map((e) => e.cantidad), [3, 5]);
  });

  /* -------------------------------------------- la comprobación de después */

  await caso('comprobación: Mercado Libre dice que sí y no cambia -> fallo, no se da por hecho', async () => {
    const m = mundo([item()], { ignora: new Set([UNA]) });
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5]));
    assert.deepEqual([r[0]!.estado, r[0]!.codigo, r[0]!.verificado, r[0]!.despues?.cantidad], ['fallo', 'sin_reflejar', false, 2]);
    assert.equal(r[0]!.web, null);
    assert.equal(m.cuentas.copias.length, 0);
  });

  await caso('comprobación: queda otro número (una venta justo) -> cambiado, pero sin verificar y con aviso', async () => {
    const m = mundo([item()], { vendeJusto: new Set([UNA]) });
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5]));
    assert.deepEqual([r[0]!.estado, r[0]!.codigo, r[0]!.verificado, r[0]!.despues?.cantidad], ['cambiado', 'cantidad_distinta', false, 4]);
    assert.match(r[0]!.motivo!, /muestra 4/);
  });

  await caso('comprobación: además de la cantidad cambió el precio -> cambiado, sin verificar', async () => {
    const m = mundo([item()], { tocaElPrecio: new Set([UNA]) });
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5]));
    assert.deepEqual([r[0]!.estado, r[0]!.codigo, r[0]!.verificado], ['cambiado', 'cambio_otra_cosa', false]);
    assert.match(r[0]!.motivo!, /precio/);
  });

  await caso('comprobación: no se puede volver a leer -> cambiado sin verificar', async () => {
    const m = mundo([item()]);
    const leer = m.deps.leer;
    let veces = 0;
    m.deps.leer = async (id) => ((veces += 1) > 1 ? { ok: false, motivo: 'rate_limited' } : leer(id));
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5]));
    assert.deepEqual([r[0]!.estado, r[0]!.codigo, r[0]!.verificado, r[0]!.web], ['cambiado', 'no_se_pudo_comprobar', false, 'pendiente']);
  });

  await caso('rechazo: Mercado Libre no acepta -> fallo, y las que siguen no se intentan', async () => {
    const m = mundo(
      [item(), item({ id: 'MLA1000000003', user_product_id: 'MLAU3' }), item({ id: 'MLA1000000004', user_product_id: 'MLAU4' })],
      { rechaza: new Set(['MLA1000000003']) },
    );
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5], ['MLA1000000003', null, 2, 5], ['MLA1000000004', null, 2, 5]));
    assert.deepEqual(r.map((x) => [x.estado, x.codigo]), [['cambiado', null], ['fallo', 'no_se_pudo_escribir'], ['no_intentado', null]]);
    assert.equal(m.tienda.get('MLA1000000004')!.available_quantity, 2);
    assert.equal(r[0]!.verificado, true, 'lo que se escribió antes igual se comprueba');
  });

  await caso('corte al escribir: se mira qué quedó en vez de adivinar', async () => {
    // La respuesta se cortó pero el cambio llegó: cuenta como hecho.
    const llego = mundo([item()], { seCortaPeroEscribe: new Set([UNA]) });
    const a = await sumarStock(llego.deps, pedido('aplicar', [UNA, null, 2, 5]));
    assert.deepEqual([a[0]!.estado, a[0]!.verificado, a[0]!.despues?.cantidad], ['cambiado', true, 5]);
    // Se cortó y no llegó: fallo, sin haber sumado nada.
    const noLlego = mundo([item()], { seCorta: new Set([UNA]) });
    const b = await sumarStock(noLlego.deps, pedido('aplicar', [UNA, null, 2, 5]));
    assert.deepEqual([b[0]!.estado, b[0]!.codigo, b[0]!.despues?.cantidad], ['fallo', 'no_se_pudo_escribir', 2]);
  });

  await caso('no se puede leer: fallo y frena', async () => {
    const m = mundo([item(), item({ id: 'MLA1000000003' })], { noLee: new Set([UNA]) });
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5], ['MLA1000000003', null, 2, 5]));
    assert.deepEqual(r.map((x) => [x.estado, x.codigo]), [['fallo', 'no_se_pudo_leer'], ['no_intentado', null]]);
    assert.equal(m.cuentas.escrituras.length, 0);
  });

  await caso('sin tiempo: lo que no entra en esta vuelta queda sin intentar', async () => {
    const m = mundo([item(), item({ id: 'MLA1000000003', user_product_id: 'MLAU3' })]);
    // Cada vez que se mira el reloj pasaron 25 segundos.
    let t = 0;
    m.deps.ahora = () => (t += 25_000);
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5], ['MLA1000000003', null, 2, 5]));
    assert.deepEqual(r.map((x) => x.estado), ['cambiado', 'no_intentado']);
    assert.equal(m.cuentas.escrituras.length, 1);
    // Y tampoco se corre la copia a la web: queda para la de cada hora.
    assert.deepEqual([r[0]!.web, m.cuentas.copias.length], ['pendiente', 0]);
  });

  /* ---------------------------------------------------------------- la web */

  await caso('la web: después de escribir se copia, y dice cómo quedó', async () => {
    const m = mundo([item(), conColores(), item({ id: 'MLA1000000003', user_product_id: 'MLAU3' })], {}, true, [
      { itemId: UNA, codigo: null, stock: 2 },
      // En la web sólo está el negro, anotado por su SKU.
      { itemId: DOS, codigo: 'RYAN-NEGRO', stock: 1 },
    ]);
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5], [DOS, NEGRO, 1, 2], [DOS, AZUL, 4, 6], ['MLA1000000003', null, 2, 3]));
    assert.deepEqual(r.map((x) => [x.estado, x.web]), [
      ['cambiado', 'actualizada'],
      ['cambiado', 'actualizada'],
      ['cambiado', 'no_esta_en_la_web'],
      ['cambiado', 'no_esta_en_la_web'],
    ]);
    assert.deepEqual(m.filas.map((f) => f.stock), [5, 2]);
    // Una copia por publicación, no por color.
    assert.deepEqual(m.cuentas.copias, [UNA, DOS, 'MLA1000000003']);
  });

  await caso('la web: un «ya aplicado» también se copia (el pedido anterior se pudo cortar antes)', async () => {
    const m = mundo([item({ available_quantity: 5 })], {}, true, [{ itemId: UNA, codigo: null, stock: 2 }]);
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5]));
    assert.deepEqual([r[0]!.estado, r[0]!.web, m.filas[0]!.stock], ['ya_aplicado', 'actualizada', 5]);
  });

  await caso('la web: si la copia no pisa o revienta, queda «pendiente» y la respuesta sale igual', async () => {
    const lenta = mundo([item()], { laWebNoCopia: true }, true, [{ itemId: UNA, codigo: null, stock: 2 }]);
    const a = await sumarStock(lenta.deps, pedido('aplicar', [UNA, null, 2, 5]));
    assert.deepEqual([a[0]!.estado, a[0]!.verificado, a[0]!.web], ['cambiado', true, 'pendiente']);
    const rota = mundo([item()], { laWebRevienta: true }, true, [{ itemId: UNA, codigo: null, stock: 2 }]);
    const error = console.error;
    console.error = () => {};
    const b = await sumarStock(rota.deps, pedido('aplicar', [UNA, null, 2, 5]));
    console.error = error;
    assert.deepEqual([b[0]!.estado, b[0]!.verificado, b[0]!.web], ['cambiado', true, 'pendiente']);
    assert.equal(rota.tienda.get(UNA)!.available_quantity, 5);
  });

  await caso('la web: con un aviso de stock en camino hacia esa publicación, NO se escribe', async () => {
    // La copia Mercado Libre -> web reintenta ese aviso y pisaría la suma con el número viejo.
    const m = mundo([item(), conColores()], {}, true, [
      { itemId: UNA, codigo: null, stock: 1, enCamino: true },
      { itemId: DOS, codigo: 'RYAN-NEGRO', stock: 1, enCamino: true },
    ]);
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5], [DOS, AZUL, 4, 6]));
    // El aviso del negro no frena al azul: es otro stock.
    assert.deepEqual(r.map((x) => [x.estado, x.codigo]), [['no_se_toca', 'web_pendiente'], ['cambiado', null]]);
    assert.deepEqual(m.cuentas.escrituras.map((e) => e.id), [DOS]);
    // Y en un simulacro se avisa lo mismo.
    const sim = await sumarStock(m.deps, pedido('simular', [UNA, null, 2, 5]));
    assert.deepEqual([sim[0]!.estado, sim[0]!.codigo], ['no_se_toca', 'web_pendiente']);
  });

  await caso('la web: si no se puede consultar, tampoco se escribe', async () => {
    const m = mundo([item()], { laWebNoContesta: true });
    const r = await sumarStock(m.deps, pedido('aplicar', [UNA, null, 2, 5]));
    assert.deepEqual([r[0]!.estado, r[0]!.codigo], ['no_se_toca', 'web_sin_dato']);
    assert.equal(m.cuentas.escrituras.length, 0);
    // Y si la consulta revienta, lo mismo.
    const n = mundo([item()]);
    n.deps.variantesDeLaWeb = async () => {
      throw new Error('sin base');
    };
    const rn = await sumarStock(n.deps, pedido('aplicar', [UNA, null, 2, 5]));
    assert.deepEqual([rn[0]!.codigo, n.cuentas.escrituras.length], ['web_sin_dato', 0]);
  });

  /* --------------------------------------------------------------- la ruta */

  const TOKEN = 'x'.repeat(40);
  Object.assign(process.env, { OPTISYS_TOKEN: TOKEN });
  const post = (cuerpo: unknown, clave: string | null = TOKEN, crudo = false) =>
    new Request('http://localhost/api/optisys/ml/stock', {
      method: 'POST',
      headers: { ...(clave ? { authorization: `Bearer ${clave}` } : {}), 'content-type': 'application/json' },
      body: crudo ? String(cuerpo) : JSON.stringify(cuerpo),
    });
  const valido = { cambios: [{ itemId: UNA, variationId: null, de: 2, a: 5 }] };

  await caso('la ruta: sin clave o con otra clave no entra, y sin nada configurado tampoco', async () => {
    const m = mundo([item()]);
    assert.equal((await atenderStock(post(valido, null), m.deps)).status, 401);
    assert.equal((await atenderStock(post(valido, 'y'.repeat(40)), m.deps)).status, 401);
    const guardado = process.env.OPTISYS_TOKEN;
    delete process.env.OPTISYS_TOKEN;
    assert.equal((await atenderStock(post(valido), m.deps)).status, 503);
    process.env.OPTISYS_TOKEN = guardado;
    assert.equal(m.cuentas.lecturas, 0, 'sin clave no se sale a Mercado Libre');
  });

  await caso('la ruta: pedidos mal armados dan 400 con el detalle', async () => {
    const m = mundo([item()]);
    const sinJson = await atenderStock(post('esto no es json', TOKEN, true), m.deps);
    assert.equal(sinJson.status, 400);
    const vacio = await atenderStock(post({ cambios: [] }), m.deps);
    assert.equal(vacio.status, 400);
    const cuerpo = (await vacio.json()) as { ok: boolean; error: string; detalle: string };
    assert.deepEqual([cuerpo.ok, cuerpo.error], [false, 'pedido_invalido']);
    assert.match(cuerpo.detalle, /ningún cambio/);
    assert.equal(m.cuentas.lecturas, 0);
  });

  await caso('la ruta: simulacro por omisión, dice que la escritura está apagada y no escribe', async () => {
    const m = mundo([item()], {}, false);
    const r = await atenderStock(post(valido), m.deps);
    assert.equal(r.status, 200);
    assert.equal(r.headers.get('cache-control'), 'no-store');
    const cuerpo = (await r.json()) as { ok: boolean; modo: string; escritura: boolean; resultados: Record<string, unknown>[] };
    assert.deepEqual([cuerpo.ok, cuerpo.modo, cuerpo.escritura], [true, 'simular', false]);
    assert.deepEqual(Object.keys(cuerpo.resultados[0]!).sort(), ['antes', 'codigo', 'despues', 'estado', 'itemId', 'motivo', 'variationId', 'verificado', 'web']);
    assert.equal(cuerpo.resultados[0]!.estado, 'simulado');
    assert.equal(m.cuentas.escrituras.length, 0);
  });

  await caso('la ruta: aplicar con la escritura apagada es 403 y no toca nada', async () => {
    const m = mundo([item()], {}, false);
    const r = await atenderStock(post({ ...valido, modo: 'aplicar' }), m.deps);
    assert.equal(r.status, 403);
    assert.equal(((await r.json()) as { error: string }).error, 'escritura_apagada');
    assert.deepEqual([m.cuentas.lecturas, m.cuentas.escrituras.length], [0, 0]);
  });

  await caso('la ruta: aplicar con la escritura encendida suma y lo cuenta', async () => {
    const m = mundo([item()], {}, true, [{ itemId: UNA, codigo: null, stock: 2 }]);
    const r = await atenderStock(post({ ...valido, modo: 'aplicar' }), m.deps);
    assert.equal(r.status, 200);
    const cuerpo = (await r.json()) as { escritura: boolean; resultados: { estado: string; verificado: boolean; web: string; antes: { cantidad: number }; despues: { cantidad: number } }[] };
    assert.equal(cuerpo.escritura, true);
    const uno = cuerpo.resultados[0]!;
    assert.deepEqual([uno.estado, uno.verificado, uno.web, uno.antes.cantidad, uno.despues.cantidad], ['cambiado', true, 'actualizada', 2, 5]);
  });

  await caso('la ruta: un error inesperado da 500 sin filtrar detalles', async () => {
    const m = mundo([item()], {}, true);
    m.deps.leer = async () => {
      throw new Error('clave secreta abc123 en el mensaje');
    };
    const error = console.error;
    console.error = () => {};
    const r = await atenderStock(post(valido), m.deps);
    console.error = error;
    assert.equal(r.status, 500);
    assert.equal(JSON.stringify(await r.json()).includes('abc123'), false);
  });

  console.log(`\n${pasaron} casos pasaron${process.exitCode ? ', hay fallas' : ''}.`);
}

main();
