/**
 * Il Worker di Shannon: serve il sito statico (dist/) e, solo sotto /api/, i moduli dei corsi
 * a risultato (PERCORSI.md, SPEC del 12/12/2026).
 *
 *  - POST /api/iscrizione   iscrizione gratuita per mail: crea l'iscritto in attesa e manda la conferma;
 *  - GET  /api/conferma     link della mail di conferma: attiva l'iscritto e manda la settimana 0;
 *  - GET|POST /api/disiscrizione   link in fondo a ogni mail (POST: disiscrizione con un clic dei client);
 *  - POST /api/riserva      riserva di un posto con revisione: mail ad Alberto e conferma a chi riserva;
 *  - cron giornaliero       manda la mail della settimana dovuta e cancella le iscrizioni scadute.
 *
 * I dati del corso (titoli, righe, lezioni) vengono da /<lingua>/corsi/<slug>/dati.json, generato
 * dalla build: le mail leggono lo stesso contenuto della pagina. Dopo un modulo o un link si torna
 * a /<lingua>/corsi/esito/?e=<esito>.
 */
import { manda, mailConferma, mailRiserva, mailSettimana } from './mail.mjs';
import { linguaValida, mailDovuta, mailValida, nuovoToken, puoiRimandare, scaduta, slugValido } from './sequenza.mjs';
import { testi } from './testi.mjs';

const esito = (sito, lingua, e) => Response.redirect(new URL(`/${linguaValida(lingua) ? lingua : 'it'}/corsi/esito/?e=${e}`, sito).href, 303);

async function datiCorso(env, sito, lingua, slug) {
  if (!linguaValida(lingua) || !slugValido(slug)) return null;
  const r = await env.ASSETS.fetch(new Request(new URL(`/${lingua}/corsi/${slug}/dati.json`, sito)));
  return r.ok ? r.json() : null;
}

const link = (sito, percorso, token) => new URL(`${percorso}?t=${token}`, sito).href;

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
    return esito(sito, lingua, 'errore');
  }
  return esito(sito, lingua, 'inviata');
}

async function conferma(url, env, sito) {
  const token = url.searchParams.get('t') ?? '';
  const r = await env.DB.prepare('SELECT * FROM iscritti WHERE token = ?').bind(token).first();
  if (!r) return esito(sito, 'it', 'errore');
  if (r.stato === 'attivo') return esito(sito, r.lingua, 'confermata');
  const corso = await datiCorso(env, sito, r.lingua, r.corso);
  if (!corso) return esito(sito, r.lingua, 'errore');
  const ora = new Date().toISOString();
  try {
    await manda(env, {
      a: r.mail,
      disiscrizione: link(sito, '/api/disiscrizione', token),
      ...mailSettimana({ corso, indice: 0, sito, lingua: r.lingua, linkDisiscrizione: link(sito, '/api/disiscrizione', token) }),
    });
  } catch (e) {
    console.error('conferma: settimana 0 non partita', String(e));
    return esito(sito, r.lingua, 'errore');
  }
  await env.DB.prepare("UPDATE iscritti SET stato = 'attivo', confermato = ?, inviate = 1 WHERE id = ?").bind(ora, r.id).run();
  return esito(sito, r.lingua, 'confermata');
}

async function disiscrizione(request, url, env, sito) {
  const token = url.searchParams.get('t') ?? '';
  const r = await env.DB.prepare('SELECT lingua FROM iscritti WHERE token = ?').bind(token).first();
  if (r) await env.DB.prepare('DELETE FROM iscritti WHERE token = ?').bind(token).run();
  // Il POST arriva dal client di posta (List-Unsubscribe-Post): basta un 200.
  if (request.method === 'POST') return new Response(null, { status: 200 });
  return esito(sito, r?.lingua ?? 'it', 'disiscritto');
}

async function riserva(request, env, sito) {
  const f = await request.formData();
  const lingua = String(f.get('lingua') ?? 'it');
  if (f.get('sito')) return esito(sito, lingua, 'riserva');
  const nome = String(f.get('nome') ?? '').trim().slice(0, 120);
  const mail = String(f.get('mail') ?? '').trim().toLowerCase();
  if (!nome || !mailValida(mail) || !f.get('privacy')) return esito(sito, lingua, 'errore');
  const corso = await datiCorso(env, sito, lingua, String(f.get('corso') ?? ''));
  if (!corso) return esito(sito, lingua, 'errore');
  await env.DB.prepare('INSERT INTO riserve (nome, mail, corso, lingua, creato) VALUES (?, ?, ?, ?, ?)')
    .bind(nome, mail, corso.slug, lingua, new Date().toISOString()).run();
  try {
    const t = testi(lingua);
    const avviso = t.riservaAdmin(nome, mail, corso.titolo);
    await manda(env, { a: env.ADMIN_EMAIL, oggetto: avviso, html: `<p>${avviso.replace(/</g, '&lt;')}</p>`, testo: avviso, rispondiA: mail });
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
  const { results } = await env.DB.prepare("SELECT * FROM iscritti WHERE stato = 'attivo' LIMIT 500").all();
  const corsi = new Map();
  let mandate = 0;
  for (const r of results) {
    const chiave = `${r.lingua}/${r.corso}`;
    if (!corsi.has(chiave)) corsi.set(chiave, await datiCorso(env, sito, r.lingua, r.corso));
    const corso = corsi.get(chiave);
    if (!corso) continue;
    const indice = mailDovuta({ confermato: r.confermato, inviate: r.inviate, totale: corso.settimane.length, ora });
    if (indice === null) continue;
    try {
      const out = link(sito, '/api/disiscrizione', r.token);
      await manda(env, { a: r.mail, disiscrizione: out, ...mailSettimana({ corso, indice, sito, lingua: r.lingua, linkDisiscrizione: out }) });
      await env.DB.prepare('UPDATE iscritti SET inviate = ? WHERE id = ?').bind(indice + 1, r.id).run();
      mandate++;
    } catch (e) {
      console.error(`giro: settimana ${indice} non partita per l'iscritto ${r.id}`, String(e));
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
      if (url.pathname === '/api/conferma' && request.method === 'GET') return await conferma(url, env, sito);
      if (url.pathname === '/api/disiscrizione') return await disiscrizione(request, url, env, sito);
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
