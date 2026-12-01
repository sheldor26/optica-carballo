/**
 * Script: ml-lectura-selftest
 *
 * Prueba, sin red y sin credenciales, las lecturas de "Mercado Libre hoy" y "Qué
 * cambiaría en Mercado Libre" del sistema de la óptica (`fetch` simulado: ningún
 * pedido sale de la computadora). Comprueba además que a Mercado Libre sólo se le
 * hagan GET.
 *
 * Uso:  pnpm exec tsx --conditions=react-server scripts/ml-lectura-selftest.ts
 * Sale con código 1 si algo falla.
 */
import assert from 'node:assert/strict';
import { createCipheriv, createHash, randomBytes } from 'node:crypto';
import {
  conOferta,
  leerCampanas,
  leerEnvio,
  leerEstadoDePublicacion,
  leerPedido,
  leerPlazo,
  type EnvioLeido,
  type PublicacionLeida,
} from '../lib/integrations/mercadolibre/lectura-optisys';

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

const ID = 'MLA1000000001';
const q = (s: string) => new URLSearchParams(s);

/** Datos inventados. */
const item = (id: string, extra: object = {}) => ({
  id,
  title: 'Anteojos De Sol Ejemplo',
  status: 'active',
  price: 100,
  currency_id: 'ARS',
  available_quantity: 2,
  permalink: `https://articulo.mercadolibre.com.ar/${id}`,
  user_product_id: 'MLAU1',
  shipping: { logistic_type: 'xd_drop_off' },
  seller_address: { city: { name: 'dato que no tiene que salir' } },
  ...extra,
});

async function main() {
  console.log('Pedidos');
  await caso('los tres modos', () => {
    assert.deepEqual(leerPedido(q('envios=44000000001,44000000001')), {
      modo: 'envios',
      ids: ['44000000001'],
    });
    assert.deepEqual(leerPedido(q('lista=salud')), { modo: 'lista', lista: 'salud' });
    assert.deepEqual(leerPedido(q(`publicaciones=${ID}&ofertas=1`)), {
      modo: 'publicaciones',
      ids: [ID],
      ofertas: true,
    });
  });
  await caso('lo mal armado no pasa', () => {
    const muchas = Array.from({ length: 21 }, (_, i) => `MLA${2000000000 + i}`).join(',');
    for (const malo of [
      '',
      'envios=',
      'envios=abc',
      'envios=1%2F2',
      'lista=otra',
      'lista=constructor',
      'lista=salud&envios=44000000001',
      'publicaciones=MLA1&ofertas=1',
      `publicaciones=${ID}&ofertas=2`,
      'lista=salud&ofertas=1',
      `publicaciones=${muchas}`,
    ]) {
      assert.equal(leerPedido(q(malo)), null, malo.slice(0, 60));
    }
  });

  console.log('Envíos');
  await caso('formato nuevo y viejo; sin estado no sirve', () => {
    assert.equal(leerEnvio({ status: 'ready_to_ship', logistic: { type: 'fulfillment' } }, '1')?.logistica, 'fulfillment');
    assert.equal(leerEnvio({ status: 'shipped', logistic_type: 'drop_off' }, '1')?.logistica, 'drop_off');
    assert.equal(leerEnvio({ message: 'x' }, '1'), null);
  });
  await caso('un plazo sin fecha queda sin saber', () => {
    assert.deepEqual(leerPlazo({ status: 'on_time' }), { plazo: null, plazoEstado: 'on_time' });
    assert.equal(leerPlazo({ expected_date: 'mañana' }).plazo, null);
    assert.equal(
      leerPlazo({ expected_date: '2026-12-01T18:00:00.000-03:00' }).plazo,
      '2026-12-01T18:00:00.000-03:00',
    );
  });

  console.log('Campañas y publicaciones');
  await caso('invitaciones y terminadas no cuentan; lo programado sí', () => {
    assert.deepEqual(leerCampanas([{ status: 'candidate' }, { status: 'finished' }]), []);
    assert.deepEqual(leerCampanas([{ status: 'pending', name: 'Navidad' }, { status: 'started', type: 'DEAL' }]), ['Navidad', 'DEAL']);
    assert.equal(leerCampanas([{ type: 'DEAL' }]), null);
    assert.equal(leerCampanas({ message: 'x' }), null);
  });
  await caso('sí, no y sin dato', () => {
    const p = leerEstadoDePublicacion(item(ID), ID) as PublicacionLeida;
    assert.equal(conOferta(p, item(ID), []).oferta, 'no');
    assert.equal(conOferta(p, item(ID), null).oferta, 'sin_dato');
    assert.equal(conOferta(p, item(ID), ['Navidad']).oferta, 'si');
    assert.equal(conOferta(p, item(ID, { original_price: 150 }), null).oferta, 'si');
    assert.equal(conOferta(p, item(ID, { deal_ids: ['MLA123'] }), []).oferta, 'si');
  });
  await caso('Full, producto compartido y nada de más', () => {
    const p = leerEstadoDePublicacion(
      item(ID, {
        shipping: { logistic_type: 'fulfillment' },
        variations: [{ id: 11, user_product_id: 'MLAU11', price: 90, available_quantity: 1 }],
      }),
      ID,
    ) as PublicacionLeida;
    assert.equal(p.full, true);
    assert.equal(p.producto, 'MLAU1');
    assert.deepEqual(p.variantes, [{ id: '11', color: null, precio: 90, stock: 1, producto: 'MLAU11' }]);
    assert.ok(!JSON.stringify(p).includes('dato que no tiene que salir'));
    assert.equal((leerEstadoDePublicacion(item(ID, { shipping: undefined }), ID) as PublicacionLeida).full, null);
  });

  console.log('La ruta, con fetch simulado');
  // Credenciales falsas, generadas acá. No se lee ningún .env.
  const clave = randomBytes(32).toString('hex');
  const llave = randomBytes(32).toString('hex');
  Object.assign(process.env, {
    OPTISYS_TOKEN: clave,
    APP_ENCRYPTION_KEY: llave,
    ML_CLIENT_ID: 'prueba',
    ML_CLIENT_SECRET: 'prueba',
    ML_REDIRECT_URI: 'https://example.invalid/cb',
    NEXT_PUBLIC_SUPABASE_URL: 'https://base.example.invalid',
    SUPABASE_SERVICE_ROLE_KEY: 'prueba',
  });
  const cifrar = (t: string) => {
    const k = /^[0-9a-f]{64}$/i.test(llave) ? Buffer.from(llave, 'hex') : createHash('sha256').update(llave).digest();
    const iv = randomBytes(12);
    const c = createCipheriv('aes-256-gcm', k, iv);
    const e = Buffer.concat([c.update(t, 'utf8'), c.final()]);
    return `${iv.toString('hex')}:${c.getAuthTag().toString('hex')}:${e.toString('hex')}`;
  };

  let pedidos: { metodo: string; url: string; formato: string | null }[] = [];
  /** Todo lo que se le pidió a Mercado Libre en la prueba entera. */
  const todos: { metodo: string; cuerpo: unknown }[] = [];
  let respuestaML: (url: string) => Response = () => Response.json({});
  globalThis.fetch = (async (entrada: RequestInfo | URL, init?: RequestInit) => {
    const url = entrada instanceof Request ? entrada.url : String(entrada);
    const metodo = init?.method ?? 'GET';
    pedidos.push({ metodo, url, formato: new Headers(init?.headers).get('x-format-new') });
    if (url.startsWith('https://api.mercadolibre.com/')) {
      todos.push({ metodo, cuerpo: init?.body });
      return respuestaML(url);
    }
    if (url.includes('/rest/v1/marketplace_integrations')) {
      const fila = {
        id: 'prueba',
        marketplace: 'mercadolibre',
        external_user_id: '77',
        access_token: cifrar('token-falso'),
        refresh_token: cifrar('refresh-falso'),
        token_expires_at: new Date(Date.now() + 3_600_000).toISOString(),
        status: 'active',
        metadata: {},
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      const unaSola = new Headers(init?.headers).get('accept')?.includes('pgrst.object');
      return Response.json(unaSola ? fila : [fila]);
    }
    if (url.includes('/rest/v1/marketplace_sync_errors')) return new Response(null, { status: 201 });
    throw new Error(`pedido no previsto: ${url}`);
  }) as typeof fetch;

  const { GET } = await import('../app/api/optisys/ml/lectura/route');
  const llamar = async (consulta: string, autorizacion = `Bearer ${clave}`) => {
    pedidos = [];
    const r = await GET(
      new Request(`https://prueba.invalid/x?${consulta}`, { headers: { authorization: autorizacion } }),
    );
    const cuerpo = (await r.json()) as {
      error?: string;
      ids: string[];
      total: number | null;
      completa: boolean;
      envios: EnvioLeido[];
      fallidos: string[];
      publicaciones: PublicacionLeida[];
      fallidas: string[];
      inexistentes: string[];
    };
    return { status: r.status, cuerpo };
  };
  const aML = () => pedidos.filter((x) => x.url.startsWith('https://api.mercadolibre.com/'));
  const mudo = () => new Response('x', { status: 500 });

  await caso('sin la clave: 401 y no sale ningún pedido', async () => {
    assert.equal((await llamar('lista=salud', 'Bearer otra')).status, 401);
    assert.equal(pedidos.length, 0);
  });
  await caso('mal armado (la sonda de la óptica): 400 sin tocar nada', async () => {
    const r = await llamar('lista=sonda');
    assert.deepEqual([r.status, r.cuerpo.error], [400, 'pedido_invalido']);
    assert.equal(pedidos.length, 0);
  });

  await caso('lista: recorre las páginas hasta el final', async () => {
    respuestaML = (url) => {
      const desde = Number(new URL(url).searchParams.get('offset'));
      const cuantos = desde === 0 ? 50 : 10;
      return Response.json({
        results: Array.from({ length: cuantos }, (_, i) => `MLA${3000000000 + desde + i}`),
        paging: { total: 60 },
      });
    };
    const r = await llamar('lista=sin_stock');
    assert.deepEqual([r.cuerpo.ids.length, r.cuerpo.total, r.cuerpo.completa], [60, 60, true]);
    assert.equal(aML()[0]!.url, 'https://api.mercadolibre.com/users/77/items/search?sub_status=out_of_stock&limit=50&offset=0');
    assert.equal(aML().length, 2);
  });
  await caso('lista cortada a la mitad: lo dice; sin la primera: error', async () => {
    respuestaML = (url) =>
      url.endsWith('offset=0')
        ? Response.json({ results: Array.from({ length: 50 }, (_, i) => `MLA${3000000000 + i}`), paging: { total: 90 } })
        : mudo();
    const media = await llamar('lista=salud');
    assert.deepEqual([media.status, media.cuerpo.completa], [200, false]);
    respuestaML = mudo;
    assert.equal((await llamar('lista=salud')).status, 502);
  });
  await caso('más de mil: no se la da por completa', async () => {
    respuestaML = () =>
      Response.json({ results: Array.from({ length: 50 }, () => ID), paging: { total: 5000 } });
    const r = await llamar('lista=sin_stock');
    assert.equal(r.cuerpo.completa, false);
    assert.equal(aML().length, 20);
  });

  await caso('envíos: plazo sólo para los que esperan despacho', async () => {
    respuestaML = (url) => {
      if (url.endsWith('/sla')) return Response.json({ status: 'on_time', expected_date: '2026-12-01T18:00:00.000-03:00' });
      if (url.endsWith('/shipments/44000000001')) return Response.json({ status: 'ready_to_ship', substatus: 'printed' });
      if (url.endsWith('/shipments/44000000002')) return Response.json({ status: 'delivered' });
      return mudo();
    };
    const r = await llamar('envios=44000000001,44000000002,44000000003');
    assert.equal(r.status, 200);
    const uno = r.cuerpo.envios.find((e) => e.id === '44000000001')!;
    assert.equal(uno.plazo, '2026-12-01T18:00:00.000-03:00');
    assert.equal(r.cuerpo.envios.length, 2);
    assert.deepEqual(r.cuerpo.fallidos, ['44000000003']);
    assert.equal(aML().filter((x) => x.url.endsWith('/sla')).length, 1);
    assert.equal(aML()[0]!.formato, 'true');
  });
  await caso('si el plazo no contesta, el envío sale sin plazo', async () => {
    respuestaML = (url) => (url.endsWith('/sla') ? mudo() : Response.json({ status: 'ready_to_ship' }));
    const r = await llamar('envios=44000000001');
    assert.deepEqual([r.cuerpo.envios.length, r.cuerpo.envios[0]!.plazo], [1, null]);
  });

  const ids = [1, 2, 3, 4, 5, 6, 7].map((n) => `MLA100000000${n}`);
  await caso('publicaciones: inexistentes aparte y sin preguntar campañas de más', async () => {
    respuestaML = (url) => {
      if (url.includes('/seller-promotions/')) return Response.json([]);
      if (url.includes(ids[1]!)) return new Response('x', { status: 404 });
      if (url.includes(ids[2]!)) return mudo();
      if (url.includes(ids[3]!)) return Response.json(item(ids[3]!, { shipping: { logistic_type: 'fulfillment' } }));
      return Response.json(item(ids[0]!));
    };
    const r = await llamar(`publicaciones=${ids.slice(0, 4).join(',')}&ofertas=1`);
    assert.deepEqual(r.cuerpo.inexistentes, [ids[1]]);
    assert.deepEqual(r.cuerpo.fallidas, [ids[2]]);
    assert.deepEqual(r.cuerpo.publicaciones.map((p) => [p.id, p.oferta]).sort(), [[ids[0], 'no'], [ids[3], 'sin_dato']]);
    assert.equal(aML().filter((x) => x.url.includes('/seller-promotions/')).length, 1);
  });
  await caso('sin ofertas=1 no se preguntan', async () => {
    respuestaML = () => Response.json(item(ID));
    const r = await llamar(`publicaciones=${ID}`);
    assert.equal(r.cuerpo.publicaciones[0]!.oferta, null);
    assert.equal(aML().length, 1);
  });
  await caso('las campañas no contestan: sin dato, y se deja de insistir', async () => {
    respuestaML = (url) => {
      if (url.includes('/seller-promotions/')) return new Response('x', { status: 403 });
      return Response.json(item(ids.find((i) => url.includes(i))!));
    };
    const r = await llamar(`publicaciones=${ids.join(',')}&ofertas=1`);
    assert.equal(r.cuerpo.publicaciones.length, 7);
    assert.ok(r.cuerpo.publicaciones.every((p) => p.oferta === 'sin_dato'));
    assert.ok(aML().filter((x) => x.url.includes('/seller-promotions/')).length < 7);
  });
  await caso('límite de Mercado Libre: error y no inventa nada', async () => {
    respuestaML = () => new Response('x', { status: 429 });
    const r = await llamar(`publicaciones=${ids.join(',')}`);
    assert.deepEqual([r.status, r.cuerpo.error], [429, 'rate_limited']);
    assert.equal(aML().length, 1);
  });

  await caso('a Mercado Libre sólo salieron GET sin cuerpo, y no viaja el token', async () => {
    assert.ok(todos.length > 30);
    assert.ok(todos.every((x) => x.metodo === 'GET' && x.cuerpo === undefined));
    respuestaML = () => Response.json(item(ID));
    assert.ok(!JSON.stringify((await llamar(`publicaciones=${ID}`)).cuerpo).includes('token-falso'));
  });

  console.log(`\n${pasaron} casos pasaron`);
}

void main();
