import { NextResponse } from 'next/server';
import { autorizadoOptiSys } from '@/lib/auth/optisys';
import {
  cambiarPrecios,
  EscrituraApagada,
  leerPedido,
  PedidoInvalido,
  type DependenciasDePrecios,
} from '@/lib/integrations/mercadolibre/precios';

/**
 * Lo que hace `POST /api/optisys/ml/precios`, separado de la ruta para poder
 * probarlo con un Mercado Libre de mentira (`scripts/ml-precios-selftest.ts`).
 *
 * CONTRATO CON LA ÓPTICA (`lib/mercadolibre/precios-ml.ts` allá)
 *
 *   200 { ok: true, modo, escritura, resultados: [...] }
 *       `escritura` dice si este servidor tiene encendida la escritura de
 *       precios. La óptica lo usa para mostrar o esconder el botón de aplicar.
 *   400 pedido_invalido   el pedido está mal armado (con `detalle`).
 *   401 / 503             sin clave, o la tienda sin OPTISYS_TOKEN.
 *   403 escritura_apagada se pidió aplicar y la escritura está apagada.
 *
 * Un precio que no se pudo cambiar NO es un error del pedido: vuelve dentro de
 * `resultados` con su estado y su motivo.
 */
export async function atenderPrecios(
  request: Request,
  deps: DependenciasDePrecios,
): Promise<Response> {
  const rechazo = autorizadoOptiSys(request);
  if (rechazo) return rechazo;

  let crudo: unknown;
  try {
    crudo = await request.json();
  } catch {
    return falla('pedido_invalido', 400, 'El cuerpo del pedido no es JSON.');
  }

  let pedido;
  try {
    pedido = leerPedido(crudo);
  } catch (e) {
    if (e instanceof PedidoInvalido) return falla('pedido_invalido', 400, e.message);
    throw e;
  }

  try {
    const resultados = await cambiarPrecios(deps, pedido);
    return responder(
      { ok: true, modo: pedido.modo, escritura: deps.escrituraEncendida, resultados },
      200,
    );
  } catch (e) {
    if (e instanceof EscrituraApagada) return falla('escritura_apagada', 403, e.message);
    // Sin volcar nada de la respuesta de Mercado Libre: alcanza con el motivo.
    console.error('precios ML: falló el pedido', e instanceof Error ? e.message : e);
    return falla('error_interno', 500);
  }
}

function responder(cuerpo: object, status: number) {
  return NextResponse.json(cuerpo, { status, headers: { 'Cache-Control': 'no-store' } });
}

function falla(error: string, status: number, detalle?: string) {
  return responder({ ok: false, error, ...(detalle ? { detalle } : {}) }, status);
}
