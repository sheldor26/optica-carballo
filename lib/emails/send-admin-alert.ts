import 'server-only';
import { getAdminEmail, getFromAddress, getResendClient } from './client';

/**
 * Aviso interno a la óptica cuando algo del cobro necesita una mano (pago sin
 * stock, pago sobre un pedido cancelado, subpago). Best-effort: nunca tira
 * excepción (el webhook de Mercado Pago no debe devolver error por un mail).
 */
export async function sendAdminAlert(args: {
  subject: string;
  lines: string[];
}): Promise<void> {
  try {
    const to = getAdminEmail();
    if (!to) {
      console.error('[admin-alert] sin mail de admin configurado:', args.subject);
      return;
    }
    const resend = getResendClient();
    const text = args.lines.join('\n');
    const sent = await resend.emails.send({
      from: getFromAddress(),
      to,
      subject: `[Revisar] ${args.subject}`,
      text,
      html: `<pre style="font-family:inherit;white-space:pre-wrap">${text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')}</pre>`,
    });
    if (sent.error) {
      console.error('[admin-alert] Resend devolvió error:', sent.error.message);
    }
  } catch (err) {
    console.error('[admin-alert] no se pudo enviar:', err);
  }
}
