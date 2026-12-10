/**
 * Script: ml-precios-selftest
 *
 * Prueba, sin red, sin base y sin credenciales, el cambio de precio de una
 * publicación de Mercado Libre: las reglas de cuándo NO tocar, el pedido, el
 * candado de la escritura y la ruta completa. Mercado Libre es un objeto en
 * memoria que además sabe portarse mal (ignorar el cambio, cambiar otra cosa,
 * rechazar, no dejarse leer) para ver que las salvaguardas frenan.
 *
 * NADA de esto sale de la computadora: no hay ningún `fetch`.
 *
 * Uso:  pnpm exec tsx --conditions=react-server scripts/ml-precios-selftest.ts
 * Sale con código 1 si algo falla.
 */
import assert from 'node:assert/strict';
import {
  cambiarPrecios,
  condiciones,
  cuerpoDelCambio,
  EscrituraApagada,
  fotoDelItem,
  leerPedido,
  MAX_POR_LOTE,
  motivoParaNoTocar,
  PedidoInvalido,
  quedoElPrecio,
  type DependenciasDePrecios,
  type Pedido,
} from '../lib/integrations/mercadolibre/precios';
import { atenderPrecios } from '../lib/integrations/mercadolibre/precios-ruta';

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

/** Lo que usan las pruebas de una publicación; el resto de los campos va libre. */
type ItemML = {
  id: string;
  price: number | null;
  title: string;
  variations: { id: number; price: number }[];
  [campo: string]: unknown;
};

/** Con la forma de `/items/{id}?include_attributes=all`, todo inventado. */
const item = (extra: Record<string, unknown> = {}): ItemML => ({
  id: 'MLA1000000001',
  status: 'active',
  sub_status: [],
  currency_id: 'ARS',
  price: 104885,
  original_price: null,
  catalog_listing: false,
  item_relations: [],
  title: 'Anteojo de sol Rusty And Now',
  listing_type_id: 'gold_special',
  category_id: 'MLA3',
  shipping: { mode: 'me2', free_shipping: true, logistic_type: 'xd_drop_off' },
  sale_terms: [{ id: 'WARRANTY_TYPE', value_name: 'Garantía del vendedor' }],
  tags: ['good_quality_thumbnail'],
  variations: [],
  ...extra,
});

const conColores = (precio: number) =>
  item({
    price: precio,
    variations: [
      { id: 111, price: precio, attribute_combinations: [{ value_name: 'Negro' }] },
      { id: 222, price: precio, attribute_combinations: [{ value_name: 'Azul' }] },
    ],
  });

type Conducta = {
  /** Mercado Libre contesta que sí pero no cambia el precio. */
  ignora?: Set<string>;
  /** Cambia el precio y además el título. */
  tocaOtraCosa?: Set<string>;
  /** Rechaza la escritura. */
  rechaza?: Set<string>;
  /** No se deja leer. */
  noLee?: Set<string>;
};

/** Un Mercado Libre en memoria, con contadores de lo que le pasó. */
function mercadoLibre(items: ItemML[], conducta: Conducta = {}, escrituraEncendida = true) {
  const tienda = new Map(items.map((i) => [i.id as string, structuredClone(i)]));
  const cuentas = { lecturas: 0, escrituras: 0, cuerpos: [] as { id: string; cuerpo: Record<string, unknown> }[], pausas: 0 };
  const deps: DependenciasDePrecios = {
    escrituraEncendida,
    esperar: async () => void (cuentas.pausas += 1),
    leer: async (id) => {
      cuentas.lecturas += 1;
      if (conducta.noLee?.has(id)) return { ok: false, motivo: 'rate_limited' };
      const i = tienda.get(id);
      return i ? { ok: true, item: structuredClone(i) } : { ok: false, motivo: 'not_found' };
    },
    escribir: async (id, cuerpo) => {
      cuentas.escrituras += 1;
      cuentas.cuerpos.push({ id, cuerpo: structuredClone(cuerpo) });
      if (conducta.rechaza?.has(id)) return { ok: false, motivo: 'unknown' };
      const i = tienda.get(id)!;
      if (!conducta.ignora?.has(id)) {
        if (typeof cuerpo.price === 'number') i.price = cuerpo.price;
        if (Array.isArray(cuerpo.variations)) {
          for (const v of cuerpo.variations as { id: number; price: number }[]) {
            const propia = (i.variations as { id: number; price: number }[]).find((x) => x.id === v.id);
            if (propia) propia.price = v.price;
          }
          // Con colores, el precio de la publicación es el de sus colores.
          i.price = cuerpo.variations[0].price;
        }
      }
      if (conducta.tocaOtraCosa?.has(id)) i.title = 'OTRO TÍTULO';
      return { ok: true };
    },
  };
  return { deps, tienda, cuentas };
}

const pedido = (modo: 'simular' | 'aplicar', ...cambios: [string, number, number][]): Pedido => ({
  modo,
  cambios: cambios.map(([itemId, de, a]) => ({ itemId, de, a })),
});

async function main() {
  console.log('Cambio de precio en Mercado Libre (sin red):');

  await caso('el pedido: lo válido pasa y por omisión es simulacro', () => {
    const p = leerPedido({ cambios: [{ itemId: ' mla1000000001 ', de: 100, a: 110.5 }] });
    assert.deepEqual(p, { modo: 'simular', cambios: [{ itemId: 'MLA1000000001', de: 100, a: 110.5 }] });
    assert.equal(leerPedido({ modo: 'aplicar', cambios: [{ itemId: 'MLA1000000001', de: 1, a: 2 }] }).modo, 'aplicar');
  });

  await caso('el pedido: lo mal armado se rechaza con motivo', () => {
    const mal = (crudo: unknown, que: RegExp) =>
      assert.throws(() => leerPedido(crudo), (e) => e instanceof PedidoInvalido && que.test(e.message));
    const c = (extra: object = {}) => ({ itemId: 'MLA1000000001', de: 100, a: 110, ...extra });
    mal(null, /no es un objeto/);
    mal([], /no es un objeto/);
    mal({ modo: 'borrar', cambios: [c()] }, /modo/);
    mal({ cambios: [] }, /ningún cambio/);
    mal({}, /ningún cambio/);
    mal({ cambios: Array.from({ length: MAX_POR_LOTE + 1 }, (_, i) => c({ itemId: `MLA10000000${10 + i}` })) }, /máximo/);
    mal({ cambios: [c({ itemId: 'MLA12' })] }, /publicación válida/);
    mal({ cambios: [c({ itemId: '../etc' })] }, /publicación válida/);
    mal({ cambios: [c(), c()] }, /repetida/);
    mal({ cambios: [c({ a: 0 })] }, /mayores que cero/);
    mal({ cambios: [c({ a: -5 })] }, /mayores que cero/);
    mal({ cambios: [c({ a: '110' })] }, /mayores que cero/);
    mal({ cambios: [c({ a: Number.NaN })] }, /mayores que cero/);
    mal({ cambios: [c({ a: 1e12 })] }, /mayores que cero/);
    mal({ cambios: [c({ a: 100 })] }, /igual al de hoy/);
    mal({ cambios: [5] }, /no es un objeto/);
  });

  await caso('cuándo NO tocar: una por una', () => {
    assert.equal(motivoParaNoTocar(item(), 104885), null);
    // Pausada por falta de stock: sí (se acordó el 01/12).
    assert.equal(motivoParaNoTocar(item({ status: 'paused', sub_status: ['out_of_stock'] }), 104885), null);
    assert.match(motivoParaNoTocar(item({ status: 'paused', sub_status: ['other'] }), 104885)!, /no está activa/);
    assert.match(motivoParaNoTocar(item({ status: 'closed' }), 104885)!, /no está activa/);
    assert.match(motivoParaNoTocar(item({ catalog_listing: true }), 104885)!, /catálogo/);
    assert.match(motivoParaNoTocar(item({ currency_id: 'USD' }), 104885)!, /moneda/);
    assert.match(motivoParaNoTocar(item({ original_price: 130000 }), 104885)!, /tachado/);
    assert.match(motivoParaNoTocar(item({ item_relations: [{ id: 'MLA9' }] }), 104885)!, /atada/);
    assert.equal(motivoParaNoTocar(item({ item_relations: [{ id: 'MLA2000000001' }] }), 104885), null);
    // Varias o por colores se aceptan acá: cada una de catálogo se revisa aparte.
    assert.equal(motivoParaNoTocar(item({ item_relations: [{ id: 'MLA2000000001' }, { id: 'MLA2000000002' }] }), 104885), null);
    assert.equal(motivoParaNoTocar({ ...conColores(104885), item_relations: [{ id: 'MLA2000000001' }] }, 104885), null);
    assert.match(motivoParaNoTocar(item({ item_relations: [{ id: null }] }), 104885)!, /no se puede identificar/);
    assert.match(motivoParaNoTocar(item({ price: null }), 104885)!, /no se pudo leer/);
    // Cambió desde que Juan lo miró.
    assert.match(motivoParaNoTocar(item({ price: 99000 }), 104885)!, /cambió desde que lo miraste/);
    // Medio centavo no es un cambio.
    assert.equal(motivoParaNoTocar(item({ price: 104885.004 }), 104885), null);
    // Colores con otro precio: no se sabe a cuál ajustar.
    const desparejo = conColores(104885);
    desparejo.variations[1]!.price = 90000;
    assert.match(motivoParaNoTocar(desparejo, 104885)!, /colores con otro precio/);
    assert.equal(motivoParaNoTocar(conColores(104885), 104885), null);
    assert.match(motivoParaNoTocar({}, 1)!, /no está activa/);
  });

  await caso('lo que se manda: sólo el precio; con colores, todos con su id', () => {
    assert.deepEqual(cuerpoDelCambio(item(), 110129.25), { price: 110129.25 });
    assert.deepEqual(cuerpoDelCambio(conColores(104885), 110000), {
      variations: [
        { id: 111, price: 110000 },
        { id: 222, price: 110000 },
      ],
    });
  });

  await caso('condiciones: cambia con cualquier otra cosa menos con el precio', () => {
    const base = condiciones(item());
    assert.equal(condiciones(item({ price: 1 })), base);
    for (const otra of [
      { title: 'otro' },
      { status: 'paused' },
      { shipping: { mode: 'me2', free_shipping: false, logistic_type: 'xd_drop_off' } },
      { tags: ['installments_campaign'] },
      { listing_type_id: 'gold_pro' },
      { sale_terms: [] },
    ]) {
      assert.notEqual(condiciones(item(otra)), base, JSON.stringify(otra));
    }
    assert.notEqual(condiciones(conColores(1)), base);
    assert.equal(quedoElPrecio(item({ price: 5 }), 5), true);
    assert.equal(quedoElPrecio(item({ price: 5 }), 6), false);
    const mitad = conColores(5);
    mitad.variations[1]!.price = 4;
    assert.equal(quedoElPrecio(mitad, 5), false);
    assert.deepEqual(fotoDelItem(conColores(7)).variaciones, [
      { id: '111', precio: 7 },
      { id: '222', precio: 7 },
    ]);
  });

  await caso('simulacro: lee y dice qué mandaría, sin escribir nunca', async () => {
    const ml = mercadoLibre([item(), conColores(90000)].map((x, i) => ({ ...x, id: `MLA100000000${i + 1}` })), {}, false);
    const r = await cambiarPrecios(ml.deps, pedido('simular', ['MLA1000000001', 104885, 110129.25], ['MLA1000000002', 90000, 95000]));
    assert.deepEqual(r.map((x) => x.estado), ['simulado', 'simulado']);
    assert.deepEqual(r[0]!.cuerpo, { price: 110129.25 });
    assert.equal(r[0]!.antes?.precio, 104885);
    assert.equal(r[0]!.despues, null);
    assert.equal(ml.cuentas.escrituras, 0, 'un simulacro no escribe');
    assert.equal(ml.tienda.get('MLA1000000001')!.price, 104885, 'y no cambia nada');
  });

  await caso('simulacro: una que no se toca no frena a las demás', async () => {
    const ml = mercadoLibre([
      item({ id: 'MLA1000000001', catalog_listing: true }),
      item({ id: 'MLA1000000002' }),
    ]);
    const r = await cambiarPrecios(ml.deps, pedido('simular', ['MLA1000000001', 104885, 110000], ['MLA1000000002', 104885, 110000]));
    assert.deepEqual(r.map((x) => x.estado), ['no_se_toca', 'simulado']);
    assert.match(r[0]!.motivo!, /catálogo/);
  });

  await caso('EL CANDADO: aplicar con la escritura apagada no lee ni escribe nada', async () => {
    const ml = mercadoLibre([item()], {}, false);
    await assert.rejects(
      cambiarPrecios(ml.deps, pedido('aplicar', ['MLA1000000001', 104885, 110000])),
      (e) => e instanceof EscrituraApagada,
    );
    assert.equal(ml.cuentas.lecturas, 0);
    assert.equal(ml.cuentas.escrituras, 0);
    assert.equal(ml.tienda.get('MLA1000000001')!.price, 104885);
  });

  await caso('aplicar: cambia, vuelve a leer y comprueba (sin colores y con colores)', async () => {
    const ml = mercadoLibre([item({ id: 'MLA1000000001' }), { ...conColores(90000), id: 'MLA1000000002' }]);
    const r = await cambiarPrecios(ml.deps, pedido('aplicar', ['MLA1000000001', 104885, 110129.25], ['MLA1000000002', 90000, 95000]));
    assert.deepEqual(r.map((x) => x.estado), ['cambiado', 'cambiado']);
    assert.equal(r[0]!.antes?.precio, 104885);
    assert.equal(r[0]!.despues?.precio, 110129.25);
    assert.equal(ml.tienda.get('MLA1000000001')!.price, 110129.25);
    assert.deepEqual(ml.tienda.get('MLA1000000002')!.variations.map((v) => v.price), [95000, 95000]);
    // Lo único que se mandó fue el precio.
    assert.deepEqual(ml.cuentas.cuerpos[0]!.cuerpo, { price: 110129.25 });
    assert.deepEqual(Object.keys(ml.cuentas.cuerpos[1]!.cuerpo), ['variations']);
    // Dos lecturas por publicación (antes y después) y una espera de cortesía de cada lado.
    assert.equal(ml.cuentas.lecturas, 4);
    assert.ok(ml.cuentas.pausas >= 3);
    // Deshacer es el mismo pedido al revés: sirve porque comprueba el precio de hoy.
    const vuelta = await cambiarPrecios(ml.deps, pedido('aplicar', ['MLA1000000001', 110129.25, 104885]));
    assert.equal(vuelta[0]!.estado, 'cambiado');
    assert.equal(ml.tienda.get('MLA1000000001')!.price, 104885);
  });

  await caso('reintentos seguros: lo que ya está en el precio nuevo no se vuelve a escribir', async () => {
    // Un pedido anterior se cortó después de que Mercado Libre aceptó el cambio:
    // la publicación ya está en 110000 pero a la óptica nunca le llegó la respuesta.
    const ml = mercadoLibre([item({ id: 'MLA1000000001', price: 110000 }), item({ id: 'MLA1000000002' })]);
    const otra = pedido('aplicar', ['MLA1000000001', 104885, 110000], ['MLA1000000002', 104885, 110000]);
    const r = await cambiarPrecios(ml.deps, otra);
    assert.deepEqual(r.map((x) => x.estado), ['ya_aplicado', 'cambiado']);
    assert.equal(ml.cuentas.escrituras, 1, 'sólo se escribió la que faltaba');
    assert.equal(ml.cuentas.cuerpos[0]!.id, 'MLA1000000002');
    assert.equal(r[0]!.despues?.precio, 110000);
    // Y repetir todo el lote otra vez no cambia nada más.
    const de_nuevo = await cambiarPrecios(ml.deps, otra);
    assert.deepEqual(de_nuevo.map((x) => x.estado), ['ya_aplicado', 'ya_aplicado']);
    assert.equal(ml.cuentas.escrituras, 1);
    // En un simulacro también se ve, sin escribir.
    const sim = await cambiarPrecios(ml.deps, { ...otra, modo: 'simular' });
    assert.deepEqual(sim.map((x) => x.estado), ['ya_aplicado', 'ya_aplicado']);
    // Con colores a medias (uno ya en el precio nuevo y otro no) no se da por aplicado: se mira a mano.
    const mitad = { ...conColores(110000), id: 'MLA1000000003' };
    mitad.variations[1]!.price = 104885;
    const m = mercadoLibre([mitad]);
    const rm = await cambiarPrecios(m.deps, pedido('aplicar', ['MLA1000000003', 104885, 110000]));
    assert.equal(rm[0]!.estado, 'no_se_toca');
    assert.equal(m.cuentas.escrituras, 0);
  });

  await caso('lote parcial: lo hecho queda hecho y el resto se sigue en otro pedido', async () => {
    // Un lote donde la tercera se frena: las dos primeras quedan cambiadas.
    const ml = mercadoLibre(
      [item({ id: 'MLA1000000001' }), item({ id: 'MLA1000000002' }), item({ id: 'MLA1000000003' }), item({ id: 'MLA1000000004' })],
      { rechaza: new Set(['MLA1000000003']) },
    );
    const lote = pedido('aplicar', ['MLA1000000001', 104885, 110000], ['MLA1000000002', 104885, 110000], ['MLA1000000003', 104885, 110000], ['MLA1000000004', 104885, 110000]);
    const r = await cambiarPrecios(ml.deps, lote);
    assert.deepEqual(r.map((x) => x.estado), ['cambiado', 'cambiado', 'fallo', 'no_intentado']);
    // Se arregla lo de la tercera y se vuelve a pedir TODO el lote: las dos primeras no se tocan.
    ml.deps.escribir = async (id, cuerpo) => {
      ml.cuentas.escrituras += 1;
      ml.tienda.get(id)!.price = cuerpo.price as number;
      return { ok: true };
    };
    const antesDeReintentar = ml.cuentas.escrituras;
    const otra = await cambiarPrecios(ml.deps, lote);
    assert.deepEqual(otra.map((x) => x.estado), ['ya_aplicado', 'ya_aplicado', 'cambiado', 'cambiado']);
    assert.equal(ml.cuentas.escrituras - antesDeReintentar, 2);
  });

  await caso('aplicar: si el precio de hoy no es el que Juan vio, no se toca', async () => {
    const ml = mercadoLibre([item({ price: 99000 })]);
    const r = await cambiarPrecios(ml.deps, pedido('aplicar', ['MLA1000000001', 104885, 110000]));
    assert.equal(r[0]!.estado, 'no_se_toca');
    assert.equal(ml.cuentas.escrituras, 0);
  });

  await caso('aplicar: Mercado Libre ignora el cambio → fallo y frena (la siguiente no se intenta)', async () => {
    const ml = mercadoLibre(
      [item({ id: 'MLA1000000001' }), item({ id: 'MLA1000000002' })],
      { ignora: new Set(['MLA1000000001']) },
    );
    const r = await cambiarPrecios(ml.deps, pedido('aplicar', ['MLA1000000001', 104885, 110000], ['MLA1000000002', 104885, 110000]));
    assert.deepEqual(r.map((x) => x.estado), ['fallo', 'no_intentado']);
    assert.match(r[0]!.motivo!, /quedó en 104885/);
    assert.equal(ml.tienda.get('MLA1000000002')!.price, 104885, 'la que seguía no se tocó');
  });

  await caso('aplicar: si además del precio cambió otra cosa → fallo', async () => {
    const ml = mercadoLibre([item()], { tocaOtraCosa: new Set(['MLA1000000001']) });
    const r = await cambiarPrecios(ml.deps, pedido('aplicar', ['MLA1000000001', 104885, 110000]));
    assert.equal(r[0]!.estado, 'fallo');
    assert.match(r[0]!.motivo!, /cambió otra cosa/);
    assert.equal(r[0]!.antes?.precio, 104885, 'queda cómo estaba antes, para poder volver');
  });

  await caso('aplicar: Mercado Libre rechaza → fallo con lo que se quiso mandar, y frena', async () => {
    const ml = mercadoLibre(
      [item({ id: 'MLA1000000001' }), item({ id: 'MLA1000000002' })],
      { rechaza: new Set(['MLA1000000001']) },
    );
    const r = await cambiarPrecios(ml.deps, pedido('aplicar', ['MLA1000000001', 104885, 110000], ['MLA1000000002', 104885, 110000]));
    assert.deepEqual(r.map((x) => x.estado), ['fallo', 'no_intentado']);
    assert.deepEqual(r[0]!.cuerpo, { price: 110000 });
    assert.equal(ml.cuentas.escrituras, 1);
  });

  await caso('aplicar: no se deja leer → fallo y frena, sin escribir', async () => {
    const ml = mercadoLibre(
      [item({ id: 'MLA1000000001' }), item({ id: 'MLA1000000002' })],
      { noLee: new Set(['MLA1000000001']) },
    );
    const r = await cambiarPrecios(ml.deps, pedido('aplicar', ['MLA1000000001', 104885, 110000], ['MLA1000000002', 104885, 110000]));
    assert.deepEqual(r.map((x) => x.estado), ['fallo', 'no_intentado']);
    assert.equal(ml.cuentas.escrituras, 0);
  });

  await caso('aplicar: una publicación que no existe → fallo', async () => {
    const ml = mercadoLibre([]);
    const r = await cambiarPrecios(ml.deps, pedido('aplicar', ['MLA1000000009', 100, 110]));
    assert.equal(r[0]!.estado, 'fallo');
    assert.match(r[0]!.motivo!, /not_found/);
  });

  /* ------------------------------------------- la gemela de catálogo */

  const T = 'MLA1000000001';
  const G = 'MLA2000000001';
  const par = (extraT: object = {}, extraG: object = {}) => [
    item({ id: T, item_relations: [{ id: G, variation_id: null, stock_relation: 1 }], ...extraT }),
    item({ id: G, catalog_listing: true, title: 'De catálogo', item_relations: [{ id: T, variation_id: null, stock_relation: 1 }], ...extraG }),
  ];
  const subir = pedido('aplicar', [T, 104885, 110000]);
  const precios = (ml: ReturnType<typeof mercadoLibre>) => [ml.tienda.get(T)!.price, ml.tienda.get(G)!.price];

  await caso('gemela: se cambian las dos, la tradicional primero, y deshacer las devuelve', async () => {
    const ml = mercadoLibre(par());
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'cambiado', r[0]!.motivo ?? '');
    assert.deepEqual(precios(ml), [110000, 110000]);
    assert.deepEqual(ml.cuentas.cuerpos.map((x) => [x.id, x.cuerpo]), [[T, { price: 110000 }], [G, { price: 110000 }]]);
    assert.deepEqual([r[0]!.antes?.precio, r[0]!.despues?.precio, r[0]!.gemelas?.[0]?.antes?.precio, r[0]!.gemelas?.[0]?.despues?.precio], [104885, 110000, 104885, 110000]);
    const vuelta = await cambiarPrecios(ml.deps, pedido('aplicar', [T, 110000, 104885]));
    assert.equal(vuelta[0]!.estado, 'cambiado');
    assert.deepEqual(precios(ml), [104885, 104885]);
  });

  await caso('gemela: si Mercado Libre ya la movió sola, no se le escribe', async () => {
    const ml = mercadoLibre(par());
    const original = ml.deps.escribir;
    ml.deps.escribir = async (id, cuerpo) => {
      const r = await original(id, cuerpo);
      ml.tienda.get(G)!.price = cuerpo.price as number;
      return r;
    };
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'cambiado');
    assert.equal(ml.cuentas.escrituras, 1);
  });

  await caso('gemela: si algo no cierra en la de catálogo, no se escribe ninguna', async () => {
    for (const [extra, que] of [
      [{ catalog_listing: false }, /no es una publicación de catálogo/],
      [{ item_relations: [] }, /no está atada solamente/],
      [{ item_relations: [{ id: 'MLA1000000009' }] }, /no está atada solamente/],
      [{ item_relations: [{ id: T }, { id: 'MLA1000000009' }] }, /no está atada solamente/],
      [{ price: 99000 }, /99000/],
      [{ original_price: 150000 }, /tachado/],
      [{ status: 'closed' }, /no está activa/],
      [{ currency_id: 'USD' }, /moneda/],
    ] as const) {
      const ml = mercadoLibre(par({}, extra));
      const r = await cambiarPrecios(ml.deps, subir);
      assert.equal(r[0]!.estado, 'no_se_toca', JSON.stringify(extra));
      assert.match(r[0]!.motivo!, que);
      assert.equal(ml.cuentas.escrituras, 0, JSON.stringify(extra));
    }
  });

  await caso('gemela: pedir el cambio sobre la de catálogo no se acepta', async () => {
    const ml = mercadoLibre(par());
    const r = await cambiarPrecios(ml.deps, pedido('aplicar', [G, 104885, 110000]));
    assert.equal(r[0]!.estado, 'no_se_toca');
    assert.match(r[0]!.motivo!, /catálogo/);
    assert.equal(ml.cuentas.escrituras, 0);
  });

  await caso('gemela: simulacro no escribe', async () => {
    const ml = mercadoLibre(par(), {}, false);
    const r = await cambiarPrecios(ml.deps, { ...subir, modo: 'simular' });
    assert.equal(r[0]!.estado, 'simulado');
    assert.equal(r[0]!.gemelas?.[0]?.id, G);
    assert.equal(ml.cuentas.escrituras, 0);
  });

  await caso('gemela: si la segunda escritura falla se avisa, y reintentar completa sólo esa', async () => {
    for (const conducta of [{ rechaza: new Set([G]) }, { ignora: new Set([G]) }, { tocaOtraCosa: new Set([G]) }]) {
      const ml = mercadoLibre(par(), conducta);
      const r = await cambiarPrecios(ml.deps, subir);
      assert.equal(r[0]!.estado, 'fallo');
      assert.match(r[0]!.motivo!, /La publicación quedó en 110000.*MLA2000000001/);
      assert.equal(ml.tienda.get(T)!.price, 110000);
    }
    const conducta: Conducta = { rechaza: new Set([G]) };
    const ml = mercadoLibre(par(), conducta);
    await cambiarPrecios(ml.deps, subir);
    conducta.rechaza!.clear();
    const antes = ml.cuentas.escrituras;
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'cambiado', r[0]!.motivo ?? '');
    assert.equal(ml.cuentas.escrituras - antes, 1);
    assert.equal(ml.cuentas.cuerpos.at(-1)!.id, G);
    assert.deepEqual(precios(ml), [110000, 110000]);
    const tercera = await cambiarPrecios(ml.deps, subir);
    assert.equal(tercera[0]!.estado, 'ya_aplicado');
  });

  await caso('gemela: con la tradicional ya cambiada y la otra en un precio ajeno, no se toca', async () => {
    const ml = mercadoLibre(par({ price: 110000 }, { price: 99000 }));
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'no_se_toca');
    assert.match(r[0]!.motivo!, /Ya tiene el precio nuevo/);
    assert.equal(ml.cuentas.escrituras, 0);
  });

  await caso('gemela: si no se deja leer, no se escribe nada', async () => {
    const ml = mercadoLibre(par(), { noLee: new Set([G]) });
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'fallo');
    assert.equal(ml.cuentas.escrituras, 0);
  });

  await caso('tiempo: pasado el margen no se empieza otra; queda para la próxima', async () => {
    const ml = mercadoLibre([item({ id: 'MLA1000000001' }), item({ id: 'MLA1000000002' }), item({ id: 'MLA1000000003' })]);
    let t = 0;
    ml.deps.ahora = () => t;
    ml.deps.esperar = async (ms) => void (t += ms === 4000 ? 12000 : ms);
    const r = await cambiarPrecios(ml.deps, pedido('aplicar', ['MLA1000000001', 104885, 110000], ['MLA1000000002', 104885, 110000], ['MLA1000000003', 104885, 110000]));
    assert.deepEqual(r.map((x) => x.estado), ['cambiado', 'cambiado', 'no_intentado']);
    assert.match(r[2]!.motivo!, /próxima/);
  });

  await caso('catálogo pedido directo y ya en el precio nuevo: tampoco se da por hecho', async () => {
    const ml = mercadoLibre(par({}, { price: 110000 }));
    const r = await cambiarPrecios(ml.deps, pedido('aplicar', [G, 104885, 110000]));
    assert.equal(r[0]!.estado, 'no_se_toca');
    assert.equal(ml.cuentas.escrituras, 0);
  });

  await caso('gemela: las dos en el precio nuevo pero mal atadas no se dan por hechas', async () => {
    const ml = mercadoLibre(par({ price: 110000 }, { price: 110000, item_relations: [] }));
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'no_se_toca');
    assert.equal(ml.cuentas.escrituras, 0);
  });

  await caso('gemela: si se acaba el tiempo no se le escribe, y al reintentar se completa', async () => {
    const ml = mercadoLibre(par());
    let t = 0;
    ml.deps.ahora = () => t;
    ml.deps.esperar = async (ms) => void (t += ms === 4000 ? 31000 : ms);
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'fallo');
    assert.match(r[0]!.motivo!, /no alcanzó el tiempo/);
    assert.equal(ml.cuentas.escrituras, 1);
    t = 0;
    ml.deps.esperar = async () => {};
    const otra = await cambiarPrecios(ml.deps, subir);
    assert.equal(otra[0]!.estado, 'cambiado');
    assert.deepEqual(precios(ml), [110000, 110000]);
  });

  await caso('gemela: una mitad también se puede deshacer', async () => {
    const ml = mercadoLibre(par({ price: 110000 }));
    const r = await cambiarPrecios(ml.deps, pedido('aplicar', [T, 110000, 104885]));
    assert.equal(r[0]!.estado, 'cambiado', r[0]!.motivo ?? '');
    assert.deepEqual(precios(ml), [104885, 104885]);
    assert.equal(ml.cuentas.escrituras, 1);
  });

  /* ------------------------------------- una de catálogo por cada color */

  const COLORES = [11, 12, 13];
  const CAT = COLORES.map((n) => `MLA30000000${n}`);
  /** Como las publicaciones reales: la atadura está en cada color, y la de catálogo dice a cuál. */
  const unaPorColor = (extraCat: Record<number, object> = {}, precio = 104885) => [
    item({
      id: T,
      price: precio,
      variations: COLORES.map((n, i) => ({ id: n, price: precio, item_relations: [{ id: CAT[i], variation_id: null, stock_relation: 1 }] })),
    }),
    ...COLORES.map((n, i) =>
      item({ id: CAT[i]!, price: precio, catalog_listing: true, item_relations: [{ id: T, variation_id: n, stock_relation: 1 }], ...extraCat[i] }),
    ),
  ];
  const todos = (ml: ReturnType<typeof mercadoLibre>) => [T, ...CAT].map((id) => ml.tienda.get(id)!.price);

  await caso('colores: se cambia la publicación y cada una de catálogo, y deshacer las devuelve', async () => {
    const ml = mercadoLibre(unaPorColor());
    const esperas: number[] = [];
    const esperar = ml.deps.esperar;
    ml.deps.esperar = async (ms) => {
      esperas.push(ms);
      await esperar(ms);
    };
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'cambiado', r[0]!.motivo ?? '');
    assert.deepEqual(todos(ml), [110000, 110000, 110000, 110000]);
    assert.deepEqual(ml.cuentas.cuerpos.map((x) => x.id), [T, ...CAT]);
    assert.deepEqual(r[0]!.gemelas?.map((g) => [g.id, g.antes?.precio, g.despues?.precio]), CAT.map((id) => [id, 104885, 110000]));
    assert.deepEqual(esperas, [4000, 4000], 'una espera por la publicación y una sola por todas las de catálogo');
    const vuelta = await cambiarPrecios(ml.deps, pedido('aplicar', [T, 110000, 104885]));
    assert.equal(vuelta[0]!.estado, 'cambiado', vuelta[0]!.motivo ?? '');
    assert.deepEqual(todos(ml), [104885, 104885, 104885, 104885]);
  });

  await caso('colores: si una de catálogo no cierra, no se escribe ninguna', async () => {
    for (const [extra, que] of [
      [{ price: 99000 }, /99000/],
      [{ original_price: 150000 }, /tachado/],
      [{ status: 'closed' }, /no está activa/],
      [{ catalog_listing: false }, /no es una publicación de catálogo/],
      [{ item_relations: [{ id: 'MLA1000000009', variation_id: 13 }] }, /no está atada solamente/],
      [{ item_relations: [{ id: T, variation_id: 99 }] }, /no está atada solamente/],
    ] as const) {
      const ml = mercadoLibre(unaPorColor({ 2: extra }));
      const r = await cambiarPrecios(ml.deps, subir);
      assert.equal(r[0]!.estado, 'no_se_toca', JSON.stringify(extra));
      assert.match(r[0]!.motivo!, que);
      assert.match(r[0]!.motivo!, /MLA3000000013/);
      assert.equal(ml.cuentas.escrituras, 0, JSON.stringify(extra));
    }
  });

  await caso('colores: una pausada sin stock se cambia igual', async () => {
    const ml = mercadoLibre(unaPorColor({ 1: { status: 'paused', sub_status: ['out_of_stock'] } }));
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'cambiado', r[0]!.motivo ?? '');
    assert.deepEqual(todos(ml), [110000, 110000, 110000, 110000]);
  });

  await caso('colores: si falla la del medio se avisa, y reintentar completa sólo las que faltan', async () => {
    const conducta: Conducta = { rechaza: new Set([CAT[1]!]) };
    const ml = mercadoLibre(unaPorColor(), conducta);
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'fallo');
    assert.match(r[0]!.motivo!, /quedó en 110000.*MLA3000000012.*quedan otras 1/);
    assert.deepEqual(todos(ml), [110000, 110000, 104885, 104885]);
    conducta.rechaza!.clear();
    const antes = ml.cuentas.escrituras;
    const otra = await cambiarPrecios(ml.deps, subir);
    assert.equal(otra[0]!.estado, 'cambiado', otra[0]!.motivo ?? '');
    assert.equal(ml.cuentas.escrituras - antes, 2);
    assert.deepEqual(todos(ml), [110000, 110000, 110000, 110000]);
    assert.equal((await cambiarPrecios(ml.deps, subir))[0]!.estado, 'ya_aplicado');
  });

  await caso('colores: si Mercado Libre ignora una escritura o toca otra cosa, es fallo', async () => {
    for (const [conducta, que] of [
      [{ ignora: new Set([CAT[2]!]) }, /quedó en 104885/],
      [{ tocaOtraCosa: new Set([CAT[2]!]) }, /cambió otra cosa/],
    ] as const) {
      const ml = mercadoLibre(unaPorColor(), conducta);
      const r = await cambiarPrecios(ml.deps, subir);
      assert.equal(r[0]!.estado, 'fallo');
      assert.match(r[0]!.motivo!, /MLA3000000013/);
      assert.match(r[0]!.motivo!, que);
    }
  });

  await caso('colores: simulacro lee todas y no escribe ninguna', async () => {
    const ml = mercadoLibre(unaPorColor(), {}, false);
    const r = await cambiarPrecios(ml.deps, { ...subir, modo: 'simular' });
    assert.equal(r[0]!.estado, 'simulado', r[0]!.motivo ?? '');
    assert.equal(r[0]!.gemelas?.length, 3);
    assert.equal(ml.cuentas.escrituras, 0);
  });

  await caso('colores: más de diez atadas no se toca', async () => {
    const muchas = Array.from({ length: 11 }, (_, i) => ({ id: `MLA40000000${10 + i}` }));
    const ml = mercadoLibre([item({ id: T, item_relations: muchas })]);
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'no_se_toca');
    assert.match(r[0]!.motivo!, /más de 10/);
    assert.equal(ml.cuentas.escrituras, 0);
  });

  /* ------------------------------------------- «va muy seguido» (429) */

  /** Las primeras `veces` escrituras sobre `id` contestan `rate_limited`. */
  const conLimite = (id: string, veces: number, alLimitar?: (ml: ReturnType<typeof mercadoLibre>) => void) => {
    const ml = mercadoLibre(par());
    const original = ml.deps.escribir;
    let van = 0;
    let t = 0;
    const intentos: string[] = [];
    ml.deps.ahora = () => t;
    ml.deps.esperar = async (ms) => void (t += ms);
    ml.deps.escribir = async (quien, cuerpo) => {
      intentos.push(quien);
      if (quien === id && van < veces) {
        van += 1;
        alLimitar?.(ml);
        return { ok: false, motivo: 'rate_limited' };
      }
      return original(quien, cuerpo);
    };
    return { ml, intentos, reloj: () => t };
  };

  await caso('límite: si rechaza una vez, espera y reintenta (en cualquiera de las dos)', async () => {
    for (const id of [T, G]) {
      const { ml, intentos } = conLimite(id, 1);
      const r = await cambiarPrecios(ml.deps, subir);
      assert.equal(r[0]!.estado, 'cambiado', r[0]!.motivo ?? '');
      assert.deepEqual(precios(ml), [110000, 110000]);
      assert.equal(intentos.filter((x) => x === id).length, 2);
    }
  });

  await caso('límite: si mientras tanto la de catálogo ya quedó, no se le vuelve a escribir', async () => {
    const { ml, intentos } = conLimite(G, 9, (m) => void (m.tienda.get(G)!.price = 110000));
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'cambiado', r[0]!.motivo ?? '');
    assert.deepEqual(intentos, [T, G]);
  });

  await caso('límite: si insiste, reintenta dos veces, avisa y no se pasa del tiempo', async () => {
    const { ml, intentos, reloj } = conLimite(T, 9);
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'fallo');
    assert.match(r[0]!.motivo!, /rate_limited/);
    assert.deepEqual(intentos, [T, T, T]);
    assert.deepEqual(precios(ml), [104885, 104885]);
    assert.ok(reloj() <= 25_000, String(reloj()));
  });

  await caso('límite: si en la espera el precio cambió a otra cosa, no se insiste', async () => {
    const { ml, intentos } = conLimite(T, 1, (m) => void (m.tienda.get(T)!.price = 99000));
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'fallo');
    assert.match(r[0]!.motivo!, /99000/);
    assert.deepEqual(intentos, [T]);
  });

  await caso('límite: con el tiempo ya gastado no espera', async () => {
    const { ml, intentos } = conLimite(T, 1);
    let primera = true;
    ml.deps.ahora = () => (primera ? ((primera = false), 0) : 24_000);
    const r = await cambiarPrecios(ml.deps, subir);
    assert.equal(r[0]!.estado, 'fallo');
    assert.deepEqual(intentos, [T]);
  });

  /* ------------------------------------------------------------- la ruta */

  const TOKEN = 'x'.repeat(40);
  Object.assign(process.env, { OPTISYS_TOKEN: TOKEN });
  const post = (cuerpo: unknown, clave: string | null = TOKEN, crudo = false) =>
    new Request('http://localhost/api/optisys/ml/precios', {
      method: 'POST',
      headers: { ...(clave ? { authorization: `Bearer ${clave}` } : {}), 'content-type': 'application/json' },
      body: crudo ? String(cuerpo) : JSON.stringify(cuerpo),
    });
  const valido = { cambios: [{ itemId: 'MLA1000000001', de: 104885, a: 110000 }] };

  await caso('la ruta: sin clave o con otra clave no entra, y sin nada configurado tampoco', async () => {
    const ml = mercadoLibre([item()]);
    assert.equal((await atenderPrecios(post(valido, null), ml.deps)).status, 401);
    assert.equal((await atenderPrecios(post(valido, 'y'.repeat(40)), ml.deps)).status, 401);
    const guardado = process.env.OPTISYS_TOKEN;
    delete process.env.OPTISYS_TOKEN;
    assert.equal((await atenderPrecios(post(valido), ml.deps)).status, 503);
    process.env.OPTISYS_TOKEN = guardado;
    assert.equal(ml.cuentas.lecturas, 0, 'sin clave no se sale a Mercado Libre');
  });

  await caso('la ruta: pedidos mal armados dan 400 con el detalle', async () => {
    const ml = mercadoLibre([item()]);
    const sinJson = await atenderPrecios(post('esto no es json', TOKEN, true), ml.deps);
    assert.equal(sinJson.status, 400);
    const vacio = await atenderPrecios(post({ cambios: [] }), ml.deps);
    assert.equal(vacio.status, 400);
    const cuerpo = (await vacio.json()) as { ok: boolean; error: string; detalle: string };
    assert.deepEqual([cuerpo.ok, cuerpo.error], [false, 'pedido_invalido']);
    assert.match(cuerpo.detalle, /ningún cambio/);
    assert.equal(ml.cuentas.lecturas, 0);
  });

  await caso('la ruta: simular contesta 200 con `escritura` y no escribe', async () => {
    const ml = mercadoLibre([item()], {}, false);
    const r = await atenderPrecios(post(valido), ml.deps);
    assert.equal(r.status, 200);
    assert.equal(r.headers.get('cache-control'), 'no-store');
    const cuerpo = (await r.json()) as { ok: boolean; modo: string; escritura: boolean; resultados: { estado: string }[] };
    assert.deepEqual([cuerpo.ok, cuerpo.modo, cuerpo.escritura], [true, 'simular', false]);
    assert.equal(cuerpo.resultados[0]!.estado, 'simulado');
    assert.equal(ml.cuentas.escrituras, 0);
  });

  await caso('la ruta: aplicar con la escritura apagada es 403 y no toca nada', async () => {
    const ml = mercadoLibre([item()], {}, false);
    const r = await atenderPrecios(post({ ...valido, modo: 'aplicar' }), ml.deps);
    assert.equal(r.status, 403);
    assert.equal(((await r.json()) as { error: string }).error, 'escritura_apagada');
    assert.deepEqual([ml.cuentas.lecturas, ml.cuentas.escrituras], [0, 0]);
  });

  await caso('la ruta: aplicar con la escritura encendida cambia y lo cuenta', async () => {
    const ml = mercadoLibre([item()], {}, true);
    const r = await atenderPrecios(post({ ...valido, modo: 'aplicar' }), ml.deps);
    assert.equal(r.status, 200);
    const cuerpo = (await r.json()) as { escritura: boolean; resultados: { estado: string; antes: { precio: number }; despues: { precio: number } }[] };
    assert.equal(cuerpo.escritura, true);
    assert.deepEqual([cuerpo.resultados[0]!.estado, cuerpo.resultados[0]!.antes.precio, cuerpo.resultados[0]!.despues.precio], ['cambiado', 104885, 110000]);
  });

  await caso('la ruta: un error inesperado da 500 sin filtrar detalles', async () => {
    const ml = mercadoLibre([item()], {}, true);
    ml.deps.leer = async () => {
      throw new Error('clave secreta abc123 en el mensaje');
    };
    const r = await atenderPrecios(post(valido), ml.deps);
    assert.equal(r.status, 500);
    const texto = JSON.stringify(await r.json());
    assert.equal(texto.includes('abc123'), false);
  });

  console.log(`\n${pasaron} casos pasaron${process.exitCode ? ', hay fallas' : ''}.`);
}

main();
