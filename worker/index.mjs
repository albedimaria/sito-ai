/**
 * Il Worker di Shannon: serve il sito statico (dist/) e, solo sotto /api/, i moduli dei corsi
 * a risultato (PERCORSI.md, SPEC del 12/12/2026).
 *
 *  - POST /api/iscrizione   iscrizione gratuita per mail: crea l'iscritto in attesa e manda la conferma;
 *  - GET  /api/conferma     link della mail: porta alla pagina con il bottone, perché i filtri della posta
 *                           aprono i link da soli e non devono confermare al posto della persona;
 *  - POST /api/conferma     il bottone di quella pagina: attiva l'iscritto e manda la settimana 0;
 *  - GET  /api/disiscrizione   link in fondo a ogni mail: porta alla pagina con il bottone, per lo stesso motivo;
 *  - POST /api/disiscrizione   il bottone, o la disiscrizione con un clic dei client (List-Unsubscribe-Post);
 *  - POST /api/riserva      riserva di un posto con revisione: mail ad Alberto e conferma a chi riserva;
 *  - cron giornaliero       manda la mail della settimana dovuta e cancella le iscrizioni scadute.
 *
 * I dati del corso (titoli, righe, lezioni) vengono da /<lingua>/corsi/<slug>/dati.json, generato
 * dalla build: le mail leggono lo stesso contenuto della pagina. Dopo un modulo o un link si torna
 * a /<lingua>/corsi/esito/?e=<esito>.
 */
import { manda, mailConferma, mailRiserva, mailSettimana } from './mail.mjs';
import { esc, linguaValida, mailDovuta, mailValida, nuovoToken, puoiRimandare, scaduta, slugValido } from './sequenza.mjs';
import { testi } from './testi.mjs';

const esito = (sito, lingua, e) => Response.redirect(new URL(`/${linguaValida(lingua) ? lingua : 'it'}/corsi/esito/?e=${e}`, sito).href, 303);

async function datiCorso(env, sito, lingua, slug) {
  if (!linguaValida(lingua) || !slugValido(slug)) return null;
  const r = await env.ASSETS.fetch(new Request(new URL(`/${lingua}/corsi/${slug}/dati.json`, sito)));
  return r.ok ? r.json() : null;
}

const link = (sito, percorso, token) => new URL(`${percorso}?t=${token}`, sito).href;
const tokenValido = (t) => typeof t === 'string' && /^[0-9a-f]{32}$/.test(t);
/** La pagina statica con il bottone che conferma o disiscrive (src/pages/[lang]/corsi/<azione>.astro). */
const pagina = (sito, lingua, azione, token) => Response.redirect(new URL(`/${linguaValida(lingua) ? lingua : 'it'}/corsi/${azione}/?t=${token}`, sito).href, 303);

async function iscrizione(request, env, sito) {
  const f = await request.formData();
  const lingua = String(f.get('lingua') ?? 'it');
  // Il campo esca è nascosto alle persone: se è pieno è un bot, e si risponde come se fosse andata.
  if (f.get('sito')) return esito(sito, lingua, 'inviata');
  const mail = String(f.get('mail') ?? '').trim().toLowerCase();
  if (!mailValida(mail) || !f.get('privacy')) return esito(sito, lingua, 'errore');
  const corso = await datiCorso(env, sito, lingua, String(f.get('corso') ?? ''));
  if (!corso) return esito(sito, lingua, 'errore');

  const ora = new Date();
  const c = await env.DB.prepare('SELECT stato, creato FROM iscritti WHERE mail = ? AND corso = ?').bind(mail, corso.slug).first();
  // Chi è già attivo, o ha appena ricevuto una conferma, vede lo stesso messaggio: il modulo non dice chi è iscritto.
  if (c && (c.stato === 'attivo' || !puoiRimandare(c.creato, ora))) return esito(sito, lingua, 'inviata');
  const token = nuovoToken();
  await env.DB.prepare(
    `INSERT INTO iscritti (mail, corso, lingua, token, creato) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT (mail, corso) DO UPDATE SET token = excluded.token, creato = excluded.creato, lingua = excluded.lingua`,
  ).bind(mail, corso.slug, lingua, token, ora.toISOString()).run();
  try {
    await manda(env, { a: mail, ...mailConferma({ corso, lingua, linkConferma: link(sito, '/api/conferma', token) }) });
  } catch (e) {
    console.error('iscrizione: mail di conferma non partita', String(e));
    // Senza mail partita, un nuovo tentativo deve poter rimandare subito la conferma.
    await env.DB.prepare("UPDATE iscritti SET creato = '1970-01-01T00:00:00.000Z' WHERE token = ? AND stato = 'attesa'").bind(token).run();
    return esito(sito, lingua, 'errore');
  }
  return esito(sito, lingua, 'inviata');
}

async function conferma(request, url, env, sito) {
  if (request.method === 'GET') {
    const token = url.searchParams.get('t') ?? '';
    const r = tokenValido(token) ? await env.DB.prepare('SELECT lingua FROM iscritti WHERE token = ?').bind(token).first() : null;
    return r ? pagina(sito, r.lingua, 'conferma', token) : esito(sito, 'it', 'errore');
  }
  const token = String((await request.formData()).get('t') ?? '');
  if (!tokenValido(token)) return esito(sito, 'it', 'errore');
  const ora = new Date().toISOString();
  // Si prende la riga in un colpo solo: due clic insieme non mandano due volte la settimana 0.
  const r = await env.DB.prepare(
    "UPDATE iscritti SET stato = 'attivo', confermato = ?, inviate = 1 WHERE token = ? AND stato = 'attesa' RETURNING *",
  ).bind(ora, token).first();
  if (!r) {
    const gia = await env.DB.prepare('SELECT lingua FROM iscritti WHERE token = ?').bind(token).first();
    return esito(sito, gia?.lingua ?? 'it', gia ? 'confermata' : 'errore');
  }
  const corso = await datiCorso(env, sito, r.lingua, r.corso);
  try {
    if (!corso) throw new Error('corso non trovato');
    const out = link(sito, '/api/disiscrizione', token);
    await manda(env, { a: r.mail, disiscrizione: out, chiave: `settimana-${r.id}-0`, ...mailSettimana({ corso, indice: 0, sito, lingua: r.lingua, linkDisiscrizione: out }) });
  } catch (e) {
    console.error('conferma: settimana 0 non partita', String(e));
    await env.DB.prepare("UPDATE iscritti SET stato = 'attesa', confermato = NULL, inviate = 0 WHERE id = ?").bind(r.id).run();
    return esito(sito, r.lingua, 'errore');
  }
  return esito(sito, r.lingua, 'confermata');
}

async function disiscrizione(request, url, env, sito) {
  if (request.method === 'GET') {
    const token = url.searchParams.get('t') ?? '';
    const r = tokenValido(token) ? await env.DB.prepare('SELECT lingua FROM iscritti WHERE token = ?').bind(token).first() : null;
    // Un token che non c'è più è già una disiscrizione fatta.
    return r ? pagina(sito, r.lingua, 'disiscrizione', token) : esito(sito, 'it', 'disiscritto');
  }
  // Il bottone della pagina manda il token nel modulo; il client di posta lo lascia nell'indirizzo.
  const daModulo = (request.headers.get('content-type') ?? '').includes('form') ? (await request.formData()).get('t') : null;
  const token = String(url.searchParams.get('t') ?? daModulo ?? '');
  const r = tokenValido(token) ? await env.DB.prepare('DELETE FROM iscritti WHERE token = ? RETURNING lingua').bind(token).first() : null;
  if (url.searchParams.get('t')) return new Response(null, { status: 200 });
  return esito(sito, r?.lingua ?? 'it', 'disiscritto');
}

async function riserva(request, env, sito) {
  const f = await request.formData();
  const lingua = String(f.get('lingua') ?? 'it');
  if (f.get('sito')) return esito(sito, lingua, 'riserva');
  // Niente a capo né caratteri di controllo: il nome finisce nell'oggetto della mail ad Alberto.
  const nome = String(f.get('nome') ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, 120);
  const mail = String(f.get('mail') ?? '').trim().toLowerCase();
  if (!nome || !mailValida(mail) || !f.get('privacy')) return esito(sito, lingua, 'errore');
  const corso = await datiCorso(env, sito, lingua, String(f.get('corso') ?? ''));
  if (!corso) return esito(sito, lingua, 'errore');
  // La stessa richiesta ripetuta entro dieci minuti non rimanda le mail.
  const ultima = await env.DB.prepare('SELECT creato FROM riserve WHERE mail = ? AND corso = ? ORDER BY id DESC LIMIT 1').bind(mail, corso.slug).first();
  if (ultima && !puoiRimandare(ultima.creato, new Date())) return esito(sito, lingua, 'riserva');
  await env.DB.prepare('INSERT INTO riserve (nome, mail, corso, lingua, creato) VALUES (?, ?, ?, ?, ?)')
    .bind(nome, mail, corso.slug, lingua, new Date().toISOString()).run();
  try {
    const t = testi(lingua);
    const avviso = t.riservaAdmin(nome, mail, corso.titolo);
    await manda(env, { a: env.ADMIN_EMAIL, oggetto: avviso, html: `<p>${esc(avviso)}</p>`, testo: avviso, rispondiA: mail });
    await manda(env, { a: mail, ...mailRiserva({ corso, lingua }) });
  } catch (e) {
    console.error('riserva: mail non partita', String(e));
    return esito(sito, lingua, 'errore');
  }
  return esito(sito, lingua, 'riserva');
}

/** Il giro giornaliero: una mail per iscritto al massimo, poi la pulizia delle iscrizioni scadute. */
export async function giro(env, ora = new Date()) {
  const sito = env.SITE_URL;
  const corsi = new Map();
  let mandate = 0;
  // A pagine di 200 in ordine di id, così nessun iscritto resta fuori.
  for (let dopo = 0; ; ) {
    const { results } = await env.DB.prepare("SELECT * FROM iscritti WHERE stato = 'attivo' AND id > ? ORDER BY id LIMIT 200").bind(dopo).all();
    if (results.length === 0) break;
    dopo = results[results.length - 1].id;
    for (const r of results) {
      const chiave = `${r.lingua}/${r.corso}`;
      if (!corsi.has(chiave)) corsi.set(chiave, await datiCorso(env, sito, r.lingua, r.corso));
      const corso = corsi.get(chiave);
      if (!corso) continue;
      const indice = mailDovuta({ confermato: r.confermato, inviate: r.inviate, totale: corso.settimane.length, ora });
      if (indice === null) continue;
      // Prima si prende la settimana, poi si manda: due giri insieme non la mandano due volte.
      const preso = await env.DB.prepare('UPDATE iscritti SET inviate = ? WHERE id = ? AND inviate = ? RETURNING id').bind(indice + 1, r.id, indice).first();
      if (!preso) continue;
      try {
        const out = link(sito, '/api/disiscrizione', r.token);
        await manda(env, { a: r.mail, disiscrizione: out, chiave: `settimana-${r.id}-${indice}`, ...mailSettimana({ corso, indice, sito, lingua: r.lingua, linkDisiscrizione: out }) });
        mandate++;
      } catch (e) {
        console.error(`giro: settimana ${indice} non partita per l'iscritto ${r.id}`, String(e));
        await env.DB.prepare('UPDATE iscritti SET inviate = ? WHERE id = ? AND inviate = ?').bind(indice, r.id, indice + 1).run();
      }
    }
  }
  const attesa = await env.DB.prepare("SELECT id, creato FROM iscritti WHERE stato = 'attesa'").all();
  const vecchie = attesa.results.filter((r) => scaduta(r.creato, ora)).map((r) => r.id);
  for (const id of vecchie) await env.DB.prepare('DELETE FROM iscritti WHERE id = ?').bind(id).run();
  console.log(`giro: ${mandate} mail mandate, ${vecchie.length} iscrizioni scadute cancellate`);
  return { mandate, cancellate: vecchie.length };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    const sito = url.origin;
    try {
      if (url.pathname === '/api/iscrizione' && request.method === 'POST') return await iscrizione(request, env, sito);
      if (url.pathname === '/api/conferma' && ['GET', 'POST'].includes(request.method)) return await conferma(request, url, env, sito);
      if (url.pathname === '/api/disiscrizione' && ['GET', 'POST'].includes(request.method)) return await disiscrizione(request, url, env, sito);
      if (url.pathname === '/api/riserva' && request.method === 'POST') return await riserva(request, env, sito);
      // Solo in locale (.dev.vars): fa partire il giro senza aspettare il cron.
      if (url.pathname === '/api/giro' && env.MAIL_DEV === '1') {
        const ora = url.searchParams.get('ora');
        return Response.json(await giro({ ...env, SITE_URL: sito }, ora ? new Date(ora) : new Date()));
      }
    } catch (e) {
      console.error('api: errore', String(e));
      return esito(sito, 'it', 'errore');
    }
    return new Response('Not found', { status: 404 });
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(giro(env));
  },
};
