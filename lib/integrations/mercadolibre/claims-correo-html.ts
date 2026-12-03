/**
 * El diseño de los correos de reclamos. HTML para clientes de correo: tablas y
 * estilos en línea, sin JavaScript ni fuentes externas. Función pura.
 *
 * Todo lo que entra se escapa acá. SIN NOMBRES NI DIRECCIONES (ver
 * claims-avisos.ts).
 */

export type Tono = 'urgente' | 'atencion' | 'espera' | 'camino' | 'cerrado';

export type Tarjeta = {
  tono: Tono;
  etiqueta: string;
  producto: string;
  apodo: string;
  motivo: string;
  /** Renglones chicos: plazo, devolución, reputación. */
  datos: Array<{ texto: string; destacado?: boolean }>;
  foto?: string | null;
  enlace?: string | null;
};

export type Seccion = { titulo: string; tarjetas: Tarjeta[]; nota?: string };

/** Las imágenes de `public/correo/`: cada una ya trae su título dibujado. */
export type Banner =
  | 'resumen'
  | 'contestar'
  | 'nuevo'
  | 'reabierto'
  | 'mediacion'
  | 'devolucion'
  | 'novedad';

export type Contenido = {
  asunto: string;
  banner: Banner;
  titulo: string;
  bajada: string[];
  cifras?: Array<{ numero: number; rotulo: string; tono: Tono }>;
  alerta?: { titulo: string; lineas: string[] };
  secciones: Seccion[];
  pasos?: string[];
};

const TINTA = '#141414';
const GRIS = '#6b6862';
const RAYA = '#e4e0d8';
const PAPEL = '#ece8e1';
const LETRA = "'Helvetica Neue',Helvetica,Arial,sans-serif";
const SERIF = "Georgia,'Times New Roman',serif";
const ANGOSTA = "'Arial Narrow','Helvetica Neue Condensed',Impact,'Helvetica Neue',Arial,sans-serif";

const TONOS: Record<Tono, string> = {
  urgente: '#a52f27',
  atencion: '#9a6200',
  espera: '#2b4a75',
  camino: '#1f4d3a',
  cerrado: '#6b6862',
};

const sitio = () =>
  (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://opticacarballo.com.ar').replace(/\/+$/, '');

export function escaparHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const e = escaparHtml;

const tabla = (contenido: string, estilo = '') =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="${estilo}">${contenido}</table>`;

const fila = (contenido: string, estilo = '') =>
  `<tr><td style="${estilo}">${contenido}</td></tr>`;

const parrafo = (texto: string, estilo: string) =>
  `<p style="margin:0;${estilo}">${e(texto)}</p>`;

const versalita = (color: string) =>
  `font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:${color}`;

function foto(t: Tarjeta): string {
  const caja = 'width:128px;height:128px';
  return t.foto
    ? `<img src="${e(t.foto)}" width="128" height="128" alt="${e(t.producto)}" style="display:block;${caja};object-fit:contain;background:#ffffff;font-size:11px;color:${GRIS}">`
    : `<div style="${caja};background:${PAPEL};text-align:center;line-height:128px;font-size:11px;color:${GRIS}">Sin foto</div>`;
}

/**
 * Lleno cuando hay algo para hacer (te toca, mediación, devolución entregada) y
 * sólo con borde cuando es para mirar. En tabla con `bgcolor` para que Outlook
 * no lo deje en un enlace suelto; toda la caja es clicable.
 */
function botonDeVenta(enlace: string, tono: Tono): string {
  const color = TONOS[tono];
  const lleno = tono === 'urgente' || tono === 'atencion';
  const fondo = lleno ? color : '#ffffff';
  const letra = lleno ? '#ffffff' : color;
  return (
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:18px;border-collapse:separate"><tr>` +
    `<td bgcolor="${fondo}" style="background:${fondo};border:2px solid ${color};border-radius:6px">` +
    `<a href="${e(enlace)}" style="display:block;padding:16px 20px;text-decoration:none;color:${letra};font-size:16px;font-weight:700;line-height:20px;text-align:center">` +
    `Ver detalle de la venta&nbsp;&nbsp;&rarr;</a></td></tr></table>`
  );
}

function tarjeta(t: Tarjeta): string {
  const color = TONOS[t.tono];
  const datos = t.datos
    .map((d) =>
      parrafo(
        d.texto,
        `padding-top:5px;font-size:13px;line-height:1.45;color:${d.destacado ? TONOS.urgente : GRIS};font-weight:${d.destacado ? 700 : 400}`,
      ),
    )
    .join('');
  const boton = t.enlace ? botonDeVenta(t.enlace, t.tono) : '';
  return tabla(
    `<tr><td width="128" valign="top" style="width:128px;padding-right:18px">${foto(t)}</td><td valign="top">` +
      parrafo(t.etiqueta, versalita(color)) +
      parrafo(t.producto, `padding-top:7px;font-size:16px;font-weight:700;line-height:1.3;color:${TINTA}`) +
      parrafo(`Comprador: ${t.apodo}`, `padding-top:4px;font-size:13px;color:${GRIS}`) +
      `</td></tr>` +
      `<tr><td colspan="2" style="padding-top:14px">` +
      parrafo(t.motivo, `font-family:${SERIF};font-style:italic;font-size:18px;line-height:1.45;color:${TINTA}`) +
      datos +
      boton +
      `</td></tr>`,
    `border-top:1px solid ${RAYA};border-collapse:separate;padding:22px 0 24px`,
  );
}

function cifras(lista: NonNullable<Contenido['cifras']>): string {
  const ancho = Math.floor(100 / lista.length);
  return tabla(
    `<tr>${lista
      .map(
        (c, i) =>
          `<td width="${ancho}%" valign="top" align="center" style="padding:16px 4px;${i ? `border-left:1px solid ${RAYA}` : ''}"><div style="font-family:${ANGOSTA};font-size:46px;font-weight:700;line-height:1;color:${TONOS[c.tono]}">${c.numero}</div><div style="padding-top:6px;${versalita(GRIS)}">${e(c.rotulo)}</div></td>`,
      )
      .join('')}</tr>`,
    `margin:22px 0 0;border-top:3px solid ${TINTA};border-bottom:1px solid ${RAYA}`,
  );
}

export function armarHtml(c: Contenido): string {
  const alerta = c.alerta
    ? `<div style="margin:20px 0 0;background:#f6e7c4;padding:16px 18px">${parrafo(c.alerta.titulo, `font-size:14px;font-weight:700;color:${TINTA}`)}${c.alerta.lineas
        .map((l) => parrafo(l, `padding-top:5px;font-size:13px;line-height:1.5;color:${TINTA}`))
        .join('')}</div>`
    : '';
  const secciones = c.secciones
    .map(
      (s) =>
        (s.titulo
          ? `<h2 style="margin:34px 0 12px;font-family:${ANGOSTA};font-size:25px;line-height:1.15;text-transform:uppercase;color:${TINTA}">${e(s.titulo)}</h2>`
          : '<div style="height:22px;line-height:22px">&nbsp;</div>') +
        s.tarjetas.map(tarjeta).join('') +
        (s.nota ? parrafo(s.nota, `font-size:13px;color:${GRIS}`) : ''),
    )
    .join('');
  const pasos = c.pasos?.length
    ? `<div style="margin:6px 0 0;background:${PAPEL};padding:20px 22px">${parrafo('Qué hacer', versalita(TINTA))}${c.pasos
        .map((p) => parrafo(p, `padding-top:9px;font-family:${SERIF};font-size:16px;line-height:1.55;color:${TINTA}`))
        .join('')}</div>`
    : '';
  const banner = `<img src="${e(`${sitio()}/correo/${c.banner}.jpg`)}" width="600" alt="${e(c.titulo)}" style="display:block;width:100%;height:auto;border:0;font-family:${ANGOSTA};font-size:26px;font-weight:700;color:${TINTA}">`;

  return `<!doctype html>
<html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(c.asunto)}</title></head>
<body style="margin:0;padding:0;background:${PAPEL};font-family:${LETRA};color:${TINTA}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${e(c.bajada[0] ?? c.titulo)}</div>
${tabla(
  `<tr><td align="center" style="padding:20px 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff">` +
    fila(banner, 'padding:0;line-height:0') +
    fila(
      c.bajada.map((b) => parrafo(b, `padding-bottom:4px;font-family:${SERIF};font-size:20px;line-height:1.45;color:${TINTA}`)).join('') +
        (c.cifras?.length ? cifras(c.cifras) : '') +
        alerta +
        secciones +
        pasos,
      'padding:26px 24px 30px',
    ) +
    fila(
      parrafo('Óptica Carballo', versalita('#ffffff')) +
        parrafo('Aviso automático de la tienda.', 'padding-top:6px;font-size:12px;color:#a8a49d'),
      `background:${TINTA};padding:22px 24px`,
    ) +
    `</table></td></tr>`,
  `background:${PAPEL}`,
)}
</body></html>`;
}
