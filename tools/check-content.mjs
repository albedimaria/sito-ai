#!/usr/bin/env node
/**
 * Gate dei contenuti (SPEC, pass bar v1): esce ≠0 se manca anche una sola soglia.
 *
 *  - ≥ 6 lezioni IT pubblicate, almeno 2 per gradino (chiedere, affidare, costruire);
 *  - ≥ 2 casi studio IT pubblicati, ognuno con almeno 1 link a una lezione IT pubblicata;
 *  - pacchetto IT con le due formule a prezzo fisso (`avvio`, `progetto`; SPEC, «Business»,
 *    07/12/2026) a prezzi numerici > 0: nell'Avvio il lancio minore del listino, nel Progetto
 *    la fascia in ordine (`listinoMin` ≤ `listinoMax`) e più cara dell'Avvio a listino, e
 *    nessun segnaposto (`TBD`, `XX`, `€?`) nel file;
 *  - `CAL_URL` in src/config/sito.mjs è un link https vero, senza `[…]` segnaposto.
 *  - ogni corso IT pubblicato (PERCORSI.md) punta solo a lezioni e usi IT pubblicati, ha almeno
 *    una strada (gratis o con revisione) e, se ha la revisione, prezzi numerici con il lancio
 *    minore del listino, posti e `primi` > 0 e una data d'inizio valida; non è marcato
 *    `segnaposto: true`: un corso segnaposto non si pubblica.
 *
 * Le schede della sezione "Capire" restano fuori dal gate di lancio (SPEC, 24/11/2026):
 * qui non si leggono, e quante siano non cambia l'esito.
 *
 * Gli elementi con `segnaposto: true` non contano MAI: sono gli esempi dello scheletro.
 * Con 0 elementi il gate fallisce, perché ogni soglia è un minimo > 0.
 *
 * Legge i file markdown direttamente (frontmatter YAML), senza passare da Astro, così
 * gira in un secondo e anche senza build. Uso: node tools/check-content.mjs [--root <dir>]
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parse } from 'yaml';

const SOGLIE = { lezioni: 6, perGradino: 2, casi: 2 };
const GRADINI = ['chiedere', 'affidare', 'costruire'];
const SEGNAPOSTO = [/\bTBD\b/i, /\bXX\b/i, /€\s*\?/];

const iRoot = process.argv.indexOf('--root');
const ROOT = iRoot > -1 ? process.argv[iRoot + 1] : process.cwd();
const CONTENT = join(ROOT, 'src', 'content');

/** Tutti i .md sotto una cartella, con id "<lingua>/<slug>" come in Astro. */
function leggi(collezione) {
  const base = join(CONTENT, collezione);
  if (!existsSync(base)) return [];
  const out = [];
  const giro = (dir) => {
    for (const nome of readdirSync(dir)) {
      const p = join(dir, nome);
      if (statSync(p).isDirectory()) giro(p);
      else if (nome.endsWith('.md')) {
        const testo = readFileSync(p, 'utf8');
        const m = testo.match(/^---\r?\n([\s\S]*?)\r?\n---/);
        let data = {};
        try {
          data = (m && parse(m[1])) || {};
        } catch (e) {
          errori.push(`${relative(ROOT, p)}: frontmatter non valido (${e.message.split('\n')[0]})`);
        }
        const id = relative(base, p).split(sep).join('/').replace(/\.md$/, '');
        out.push({ id, file: relative(ROOT, p), testo, data });
      }
    }
  };
  giro(base);
  return out;
}

const errori = [];
const note = [];
const vero = (x) => x.data.segnaposto !== true;
const pubblicato = (x) => x.data.stato === 'pubblicato';
const it = (x) => x.data.lingua === 'it';

// Lezioni
const tutteLezioni = leggi('lezioni');
const lezioni = tutteLezioni.filter((l) => it(l) && pubblicato(l) && vero(l));
if (lezioni.length < SOGLIE.lezioni)
  errori.push(`lezioni IT pubblicate: ${lezioni.length}, ne servono almeno ${SOGLIE.lezioni}`);
for (const g of GRADINI) {
  const n = lezioni.filter((l) => l.data.gradino === g).length;
  if (n < SOGLIE.perGradino) errori.push(`lezioni IT nel gradino ${g}: ${n}, ne servono almeno ${SOGLIE.perGradino}`);
}
const idLezioni = new Set(lezioni.map((l) => l.id));

// Lezioni della sezione Design: fuori dalle soglie, servono solo a controllare i link dei casi.
const idDesign = new Set(leggi('design').filter((d) => it(d) && pubblicato(d)).map((d) => d.id));

// Casi studio
const tuttiCasi = leggi('casi');
const casi = tuttiCasi.filter((c) => it(c) && pubblicato(c) && vero(c));
if (casi.length < SOGLIE.casi) errori.push(`casi studio IT pubblicati: ${casi.length}, ne servono almeno ${SOGLIE.casi}`);
for (const c of casi) {
  const link = Array.isArray(c.data.lezioni) ? c.data.lezioni : [];
  const validi = link.filter((id) => idLezioni.has(id));
  const rotti = link.filter((id) => !idLezioni.has(id));
  if (rotti.length) errori.push(`${c.file}: link a lezioni che non esistono o non sono pubblicate: ${rotti.join(', ')}`);
  if (validi.length === 0) errori.push(`${c.file}: nessun link a una lezione IT pubblicata`);
  const linkDesign = Array.isArray(c.data.design) ? c.data.design : [];
  const rottiDesign = linkDesign.filter((id) => !idDesign.has(id));
  if (rottiDesign.length)
    errori.push(`${c.file}: link a lezioni Design che non esistono o non sono pubblicate: ${rottiDesign.join(', ')}`);
}

// Pacchetto
const pacchetto = leggi('pacchetto').find(it);
if (!pacchetto) {
  errori.push('pacchetto IT mancante (src/content/pacchetto/it.md)');
} else {
  const avvio = pacchetto.data.avvio ?? {};
  const prog = pacchetto.data.progetto ?? {};
  const campi = { 'avvio.listino': avvio.listino, 'avvio.lancio': avvio.lancio,
    'progetto.listinoMin': prog.listinoMin, 'progetto.listinoMax': prog.listinoMax };
  let numeri = true;
  for (const [campo, v] of Object.entries(campi)) {
    if (typeof v !== 'number' || !(v > 0)) {
      numeri = false;
      errori.push(`${pacchetto.file}: \`${campo}\` deve essere un numero > 0, ora è ${JSON.stringify(v ?? null)}`);
    }
  }
  if (numeri) {
    if (!(avvio.lancio < avvio.listino))
      errori.push(`${pacchetto.file}: in \`avvio\` il lancio (${avvio.lancio}) deve essere minore del listino (${avvio.listino})`);
    if (!(prog.listinoMin <= prog.listinoMax))
      errori.push(`${pacchetto.file}: in \`progetto\` la fascia è al contrario (${prog.listinoMin} > ${prog.listinoMax})`);
    // Il Progetto sono più sessioni: a listino deve costare più dell'Avvio (SPEC).
    if (!(prog.listinoMin > avvio.listino))
      errori.push(`${pacchetto.file}: il Progetto parte da ${prog.listinoMin} €, deve costare più dell'Avvio a listino (${avvio.listino} €)`);
  }
  for (const nome of ['avvio', 'progetto'])
    if (typeof pacchetto.data[nome]?.formato !== 'string' || !pacchetto.data[nome].formato.trim())
      errori.push(`${pacchetto.file}: in \`${nome}\` manca \`formato\``);
  if (!vero(pacchetto)) errori.push(`${pacchetto.file}: è ancora marcato \`segnaposto: true\``);
  // I commenti YAML si tolgono solo dal frontmatter: nel corpo una riga con `#` è un titolo.
  const testoSenzaCommenti = pacchetto.testo.replace(/^---\r?\n[\s\S]*?\r?\n---/, (fm) =>
    fm.replace(/^\s*#.*$/gm, ''),
  );
  for (const re of SEGNAPOSTO) {
    const m = testoSenzaCommenti.match(re);
    if (m) errori.push(`${pacchetto.file}: contiene il segnaposto «${m[0]}»`);
  }
}

// Corsi a risultato (PERCORSI.md): fuori dalle soglie, ma un corso pubblicato deve reggere.
const idUsi = new Set(leggi('usi').filter((u) => it(u) && pubblicato(u)).map((u) => u.id));
for (const c of leggi('corsi').filter((c) => it(c) && pubblicato(c))) {
  if (!vero(c)) errori.push(`${c.file}: è pubblicato ma ancora marcato \`segnaposto: true\``);
  const settimane = Array.isArray(c.data.settimane) ? c.data.settimane : [];
  if (settimane.length === 0) errori.push(`${c.file}: nessuna settimana`);
  for (const s of settimane) {
    const rotti = [
      ...(s.lezioni ?? []).filter((id) => !idLezioni.has(id)),
      ...(s.usi ?? []).filter((id) => !idUsi.has(id)),
    ];
    if (rotti.length)
      errori.push(`${c.file}: la settimana ${s.numero} punta a pagine che non esistono o non sono pubblicate: ${rotti.join(', ')}`);
    if (!(s.lezioni ?? []).length && !(s.usi ?? []).length)
      errori.push(`${c.file}: la settimana ${s.numero} non punta a nessuna lezione`);
  }
  if (!c.data.gratis && !c.data.revisione) errori.push(`${c.file}: nessuna strada, serve \`gratis\` o \`revisione\``);
  if (!c.data.revisione) continue;
  const p = c.data.prezzo ?? {};
  if (typeof p.listino !== 'number' || typeof p.lancio !== 'number' || !(p.lancio > 0) || !(p.lancio < p.listino))
    errori.push(`${c.file}: \`prezzo\` vuole listino e lancio numerici, con il lancio minore del listino`);
  if (!Number.isInteger(p.primi) || p.primi <= 0) errori.push(`${c.file}: \`prezzo.primi\` deve essere un intero > 0`);
  const co = c.data.cohort ?? {};
  if (!Number.isInteger(co.posti) || co.posti <= 0) errori.push(`${c.file}: \`cohort.posti\` deve essere un intero > 0`);
  if (Number.isNaN(new Date(co.inizio).getTime())) errori.push(`${c.file}: \`cohort.inizio\` non è una data`);
}

// Prenotazione: l'unico link dei bottoni «Prenota», in src/config/sito.mjs.
// Si legge con una regex invece di importare il modulo, così il gate non esegue codice.
const CONFIG = join(ROOT, 'src', 'config', 'sito.mjs');
const cal = existsSync(CONFIG) ? readFileSync(CONFIG, 'utf8').match(/export const CAL_URL\s*=\s*['"`]([^'"`]*)['"`]/) : null;
if (!cal) errori.push('src/config/sito.mjs: `CAL_URL` mancante');
else if (!/^https:\/\/\S+$/.test(cal[1]) || /\[[^\]]*\]/.test(cal[1]))
  errori.push(`src/config/sito.mjs: \`CAL_URL\` è ancora un segnaposto («${cal[1]}»)`);

const esclusi = [tutteLezioni, tuttiCasi].flat().filter((x) => !vero(x)).length;
if (esclusi) note.push(`${esclusi} elementi segnaposto esclusi dal conteggio`);

console.log(`check:content · lezioni ${lezioni.length}/${SOGLIE.lezioni} · casi ${casi.length}/${SOGLIE.casi}`);
for (const n of note) console.log(`  nota: ${n}`);
if (errori.length) {
  console.error(`\nFALLITO, ${errori.length} requisiti mancanti:`);
  for (const e of errori) console.error(`  ✗ ${e}`);
  process.exit(1);
}
console.log('OK: tutte le soglie della SPEC sono rispettate.');
