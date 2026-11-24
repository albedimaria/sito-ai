#!/usr/bin/env node
/**
 * Gate dei contenuti (SPEC, pass bar v1): esce ≠0 se manca anche una sola soglia.
 *
 *  - ≥ 6 lezioni IT pubblicate, almeno 2 per gradino (claude-ai, cowork, claude-code);
 *  - ≥ 2 casi studio IT pubblicati, ognuno con almeno 1 link a una lezione IT pubblicata;
 *  - ≥ 20 domande IT pubblicate nel quaderno;
 *  - pacchetto IT con `prezzo` e `prezzoProva` numerici e nessun segnaposto
 *    (`TBD`, `XX`, `€?`) nel file.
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

const SOGLIE = { lezioni: 6, perGradino: 2, casi: 2, domande: 20 };
const GRADINI = ['claude-ai', 'cowork', 'claude-code'];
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
}

// Quaderno
const tutteDomande = leggi('domande');
const domande = tutteDomande.filter((d) => it(d) && pubblicato(d) && vero(d));
if (domande.length < SOGLIE.domande)
  errori.push(`domande IT pubblicate nel quaderno: ${domande.length}, ne servono almeno ${SOGLIE.domande}`);

// Pacchetto
const pacchetto = leggi('pacchetto').find(it);
if (!pacchetto) {
  errori.push('pacchetto IT mancante (src/content/pacchetto/it.md)');
} else {
  for (const campo of ['prezzo', 'prezzoProva']) {
    const v = pacchetto.data[campo];
    if (typeof v !== 'number' || !(v > 0))
      errori.push(`${pacchetto.file}: \`${campo}\` deve essere un numero > 0, ora è ${JSON.stringify(v ?? null)}`);
  }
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

const esclusi = [tutteLezioni, tuttiCasi, tutteDomande].flat().filter((x) => !vero(x)).length;
if (esclusi) note.push(`${esclusi} elementi segnaposto esclusi dal conteggio`);

console.log(
  `check:content · lezioni ${lezioni.length}/${SOGLIE.lezioni} · casi ${casi.length}/${SOGLIE.casi} · domande ${domande.length}/${SOGLIE.domande}`,
);
for (const n of note) console.log(`  nota: ${n}`);
if (errori.length) {
  console.error(`\nFALLITO, ${errori.length} requisiti mancanti:`);
  for (const e of errori) console.error(`  ✗ ${e}`);
  process.exit(1);
}
console.log('OK: tutte le soglie della SPEC sono rispettate.');
