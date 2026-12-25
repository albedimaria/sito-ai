#!/usr/bin/env node
/**
 * Gate del foglio di stile: esce ≠0 se il sito in dist/ uscirebbe senza stile o con uno stile a metà.
 * Nasce dal 24/12/2026: `global.css` era rimasto di sette righe e build e gate erano passati lo stesso.
 *
 *  - ogni pagina HTML del dist/ collega almeno un foglio di stile locale, e ogni file collegato
 *    esiste e non è vuoto (le pagine di solo rimando, con `http-equiv="refresh"`, sono escluse);
 *  - i fogli di ogni pagina, insieme, dichiarano i token dei colori e dei caratteri (`TOKEN`) con
 *    un valore, e hanno una regola con almeno una dichiarazione per i selettori di `SELETTORI`:
 *    layout, testo delle lezioni, card, tabelle;
 *  - i fogli di ogni pagina pesano insieme almeno `PESO_MINIMO` byte. Il peso affianca i
 *    selettori e da solo non basta: un foglio grosso può aver perso proprio le tabelle.
 *
 * Si controllano i nomi dei token, mai i valori: il gate vale uguale sui rami con altri colori.
 * Zero pagine, zero fogli, zero token o zero selettori cercati sono un errore.
 *
 * Va lanciato dopo `npm run build`. Uso: node tools/check-css.mjs [--root <dir>]
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

/* I nomi comuni a main e al ramo `biblioteca` (src/styles/global.css, blocco @theme). */
const TOKEN = [
  '--color-carta', '--color-foglio', '--color-inchiostro', '--color-grigio', '--color-linea',
  '--color-accento', '--color-su-accento',
  '--font-sans', '--font-titolo', '--font-mono',
];
/* Un selettore conta se una regola lo ha tale e quale nella sua lista e dichiara qualcosa. */
const SELETTORI = [
  'body',                                         // base
  '.wrap', '.sec', '.page-h',                     // layout
  '.testo', '.blk', '.toc', '.navlez',            // la pagina della lezione
  '.card', '.scala', '.btn',                      // card e pulsanti
  '.testo table', '.testo th', '.testo td',       // tabelle
];
/* Oggi il foglio pesa circa 36 KB; sotto 15 KB manca di sicuro più di metà. */
const PESO_MINIMO = 15000;

const iRoot = process.argv.indexOf('--root');
const ROOT = iRoot > -1 ? process.argv[iRoot + 1] : process.cwd();
const DIST = join(ROOT, 'dist');

const errori = [];
/* Con il foglio vuoto sbaglia ogni pagina: se ne elencano le prime, il resto si conta. */
const MAX_RIGHE = 12;
const fine = () => {
  for (const e of errori.slice(0, MAX_RIGHE)) console.error(`  ✗ ${e}`);
  if (errori.length > MAX_RIGHE) console.error(`  … e altri ${errori.length - MAX_RIGHE} errori`);
  process.exit(1);
};

if (TOKEN.length === 0 || SELETTORI.length === 0) {
  errori.push('la lista dei token o dei selettori da cercare è vuota');
  fine();
}

const pagine = [];
const giro = (dir) => {
  for (const nome of readdirSync(dir)) {
    const p = join(dir, nome);
    if (statSync(p).isDirectory()) giro(p);
    else if (nome.endsWith('.html')) pagine.push(p);
  }
};
if (existsSync(DIST)) giro(DIST);
if (pagine.length === 0) {
  console.error('check:css · nessuna pagina in dist/: lancia prima `npm run build`');
  process.exit(1);
}

/* Legge un foglio e restituisce i token dichiarati e i selettori che hanno almeno una dichiarazione.
   Scende dentro @media, @layer, @supports e nelle regole annidate. */
function leggi(css) {
  const pulito = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const token = new Set();
  for (const m of pulito.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;{}]+)/gi)) if (m[2].trim()) token.add(m[1]);
  const selettori = new Set();
  const scendi = (testo) => {
    let i = 0, inizio = 0;
    while (i < testo.length) {
      const c = testo[i];
      if (c === ';') { inizio = i + 1; i++; continue; }
      if (c !== '{') { i++; continue; }
      const preludio = testo.slice(inizio, i).trim();
      let j = i + 1, livello = 1;
      while (j < testo.length && livello > 0) {
        if (testo[j] === '{') livello++;
        else if (testo[j] === '}') livello--;
        j++;
      }
      const corpo = testo.slice(i + 1, j - 1);
      if (!preludio.startsWith('@')) {
        // Le dichiarazioni sono ciò che resta del corpo tolti i blocchi annidati.
        let proprie = '', k = 0, l = 0;
        for (; k < corpo.length; k++) {
          if (corpo[k] === '{') l++;
          else if (corpo[k] === '}') l--;
          else if (l === 0) proprie += corpo[k];
        }
        if (/[a-z-]+\s*:\s*[^;\s]/i.test(proprie)) {
          for (const s of preludio.split(',')) selettori.add(s.trim().replace(/\s+/g, ' '));
        }
      }
      scendi(corpo);
      i = j; inizio = j;
    }
  };
  scendi(pulito);
  return { token, selettori };
}

const RE_LINK = /<link\b[^>]*>/gi;
const fogli = new Map();      // percorso → { peso, token, selettori } oppure null se manca
const insiemi = new Map();    // elenco dei fogli di una pagina → esito, per non ripetere il conto
let controllate = 0;

for (const pagina of pagine) {
  const html = readFileSync(pagina, 'utf8');
  const nome = relative(DIST, pagina).replaceAll('\\', '/');
  const locali = [];
  for (const tag of html.match(RE_LINK) ?? []) {
    if (!/\brel=["']?stylesheet\b/i.test(tag)) continue;
    const href = tag.match(/\bhref=["']?([^"'\s>]+)/i)?.[1];
    if (!href || /^(https?:)?\/\//i.test(href) || href.startsWith('data:')) continue;
    const senza = href.split(/[?#]/)[0];
    locali.push(senza.startsWith('/') ? join(DIST, senza) : join(dirname(pagina), senza));
  }
  if (locali.length === 0) {
    if (/http-equiv=["']?refresh/i.test(html)) continue; // pagina di solo rimando
    errori.push(`${nome}: nessun foglio di stile locale collegato`);
    continue;
  }
  controllate++;
  for (const f of locali) {
    if (!fogli.has(f)) {
      if (!existsSync(f) || !statSync(f).isFile()) fogli.set(f, null);
      else {
        const css = readFileSync(f, 'utf8');
        fogli.set(f, { peso: Buffer.byteLength(css), ...leggi(css) });
      }
    }
    const dato = fogli.get(f);
    const breve = relative(DIST, f).replaceAll('\\', '/');
    if (dato === null) errori.push(`${nome}: il foglio collegato ${breve} non esiste`);
    else if (dato.peso === 0) errori.push(`${nome}: il foglio collegato ${breve} è vuoto`);
  }
  const chiave = [...new Set(locali)].sort().join('|');
  if (!insiemi.has(chiave)) {
    const presenti = [...new Set(locali)].map((f) => fogli.get(f)).filter(Boolean);
    const peso = presenti.reduce((s, d) => s + d.peso, 0);
    const ha = (campo, voce) => presenti.some((d) => d[campo].has(voce));
    insiemi.set(chiave, {
      esempio: nome,
      peso,
      token: TOKEN.filter((t) => !ha('token', t)),
      selettori: SELETTORI.filter((s) => !ha('selettori', s)),
      pagine: 0,
    });
  }
  insiemi.get(chiave).pagine++;
}

// Gli errori sull'insieme dei fogli vanno in cima: dicono che cosa manca, le pagine dicono dove.
const perPagina = errori.splice(0);
for (const e of insiemi.values()) {
  const dove = `${e.pagine} pagine (per esempio ${e.esempio})`;
  if (e.peso < PESO_MINIMO) errori.push(`${dove}: i fogli pesano ${e.peso} byte, meno della soglia di ${PESO_MINIMO}`);
  if (e.token.length) errori.push(`${dove}: mancano i token ${e.token.join(', ')}`);
  if (e.selettori.length) errori.push(`${dove}: mancano le regole per ${e.selettori.join(', ')}`);
}
const esistenti = [...fogli.values()].filter(Boolean);
errori.push(...perPagina);
if (controllate === 0 || esistenti.length === 0) errori.unshift('nessun foglio di stile trovato in tutto il dist/');

const pesoMax = Math.max(0, ...[...insiemi.values()].map((e) => e.peso));
console.log(`check:css · ${controllate} pagine, ${esistenti.length} fogli (${pesoMax} byte), ${TOKEN.length} token e ${SELETTORI.length} selettori cercati`);
if (errori.length) fine();
