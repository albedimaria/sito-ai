/** Le mail dei corsi: composizione (pura) e invio con Resend su fetch. Gli indirizzi non finiscono mai nei log. */
import { esc } from './sequenza.mjs';
import { testi } from './testi.mjs';

/* Palette B della direzione «biblioteca»: carta, foglio chiaro, inchiostro, rosso. Sul bottone il testo è color carta. */
const C = { carta: '#f4efe3', foglio: '#fbf8f1', inchiostro: '#1c1814', grigio: '#4a4238', accento: '#a3241c', linea: '#d8bd92' };

const guscio = (contenuto, piede = '') => `<!doctype html><html lang="it"><body style="margin:0;background:${C.carta};padding:32px 16px;font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:${C.inchiostro}">
<div style="max-width:560px;margin:0 auto;background:${C.foglio};border:1px solid ${C.linea};padding:32px">${contenuto}</div>
${piede ? `<p style="max-width:560px;margin:16px auto 0;font-size:13px;color:${C.grigio}">${piede}</p>` : ''}
</body></html>`;

const bottone = (href, testo) =>
  `<p style="margin:28px 0 0"><a href="${esc(href)}" style="display:inline-block;background:${C.accento};color:${C.carta};padding:12px 20px;text-decoration:none;font-weight:650">${esc(testo)}</a></p>`;

export function mailConferma({ corso, linkConferma, lingua }) {
  const t = testi(lingua);
  return {
    oggetto: t.confermaOggetto(corso.titolo),
    html: guscio(`<h1 style="font-size:24px;margin:0 0 12px">${esc(corso.titolo)}</h1><p>${esc(t.confermaTesto)}</p>${bottone(linkConferma, t.confermaBottone)}`, esc(t.confermaNota)),
    testo: `${corso.titolo}\n\n${t.confermaTesto}\n\n${t.confermaBottone}: ${linkConferma}\n\n${t.confermaNota}`,
  };
}

export function mailSettimana({ corso, indice, sito, linkDisiscrizione, lingua }) {
  const t = testi(lingua);
  const s = corso.settimane[indice];
  const pagine = s.pagine.map((p) => ({ titolo: p.titolo, url: new URL(p.url, sito).href }));
  const urlCorso = new URL(corso.url, sito).href;
  const lista = pagine.map((p) => `<li style="margin:6px 0"><a href="${esc(p.url)}" style="color:${C.accento}">${esc(p.titolo)}</a></li>`).join('');
  return {
    oggetto: t.settimanaOggetto(s.numero, s.titolo),
    html: guscio(
      `<p style="margin:0;color:${C.accento};font-size:13px;letter-spacing:.08em;text-transform:uppercase">${esc(t.settimana)} ${s.numero}</p>
<h1 style="font-size:26px;margin:8px 0 12px">${esc(s.titolo)}</h1><p>${esc(s.riga)}</p>
<p style="margin:24px 0 4px;font-weight:650">${esc(t.lezioni)}</p><ul style="padding-left:20px;margin:0">${lista}</ul>`,
      `<a href="${esc(urlCorso)}" style="color:${C.grigio}">${esc(t.corso)}</a> · <a href="${esc(linkDisiscrizione)}" style="color:${C.grigio}">${esc(t.disiscriviti)}</a>`,
    ),
    testo: `${t.settimana} ${s.numero}: ${s.titolo}\n${s.riga}\n\n${t.lezioni}:\n${pagine.map((p) => `- ${p.titolo}: ${p.url}`).join('\n')}\n\n${t.corso}: ${urlCorso}\n${t.disiscriviti}: ${linkDisiscrizione}`,
  };
}

export function mailRiserva({ corso, lingua }) {
  const t = testi(lingua);
  return { oggetto: t.riservaOggetto(corso.titolo), html: guscio(`<h1 style="font-size:24px;margin:0 0 12px">${esc(corso.titolo)}</h1><p>${esc(t.riservaTesto)}</p>`), testo: `${corso.titolo}\n\n${t.riservaTesto}` };
}

/**
 * Manda una mail con Resend. Senza `RESEND_API_KEY`: con `MAIL_DEV=1` (solo in .dev.vars) la
 * mail si scrive nel log senza destinatario e conta come mandata; altrimenti è un errore, così
 * in produzione un'iscrizione non sembra riuscita quando le mail non partono.
 */
export async function manda(env, { a, oggetto, html, testo, disiscrizione, rispondiA, chiave }) {
  if (!env.RESEND_API_KEY) {
    if (env.MAIL_DEV === '1') {
      console.log(`[mail dev] ${oggetto}\n${testo}`);
      return;
    }
    throw new Error('RESEND_API_KEY mancante');
  }
  const headers = disiscrizione ? { 'List-Unsubscribe': `<${disiscrizione}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' } : undefined;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    // `chiave`: Resend non manda due volte la stessa mail con la stessa Idempotency-Key (24 ore).
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json', ...(chiave ? { 'Idempotency-Key': chiave } : {}) },
    body: JSON.stringify({ from: env.MAIL_FROM, to: [a], subject: oggetto, html, text: testo, headers, reply_to: rispondiA }),
  });
  // Stato, nome e messaggio dell'errore di Resend, con gli indirizzi mascherati: nei log non vanno.
  if (!r.ok) {
    const corpo = await r.text().catch(() => '');
    let e = {};
    try { e = JSON.parse(corpo); } catch { e = { message: corpo }; }
    const msg = String(e.message ?? '').replace(/[^\s"'<>]+@[^\s"'<>]+/g, '<mail>').slice(0, 200);
    throw new Error(`Resend ${r.status} ${e.name ?? ''} ${msg}`.trim());
  }
}
