// Il gate del foglio di stile deve fallire sul vuoto, su un foglio a metà e su una pagina senza foglio.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('./check-css.mjs', import.meta.url));
const gira = (root) => spawnSync(process.execPath, [SCRIPT, '--root', root], { encoding: 'utf8' });

const TOKEN = ['carta', 'foglio', 'inchiostro', 'grigio', 'linea', 'accento', 'su-accento']
  .map((n) => `--color-${n}:#123456`)
  .concat(['sans', 'titolo', 'mono'].map((n) => `--font-${n}:"X", serif`));
const REGOLE = ['body', '.wrap', '.sec', '.page-h', '.testo', '.blk', '.toc', '.navlez', '.card', '.scala', '.btn', '.testo table', '.testo th,.testo td'];
const RIEMPITIVO = `.riempitivo{content:"${'x'.repeat(16000)}"}`;
// Il foglio com'è dopo la build: minificato, con i token in un @layer e una regola dentro @media.
const foglio = ({ token = TOKEN, regole = REGOLE, coda = RIEMPITIVO } = {}) =>
  `@layer theme{:root{${token.join(';')}}}@media (min-width:1px){${regole.slice(0, 2).map((s) => `${s}{margin:0}`).join('')}}${regole.slice(2).map((s) => `${s}{margin:0}`).join('')}${coda}`;

const PAGINA = '<!doctype html><html><head><link rel="stylesheet" href="/_astro/base.css"></head><body></body></html>';
function sito({ css = foglio(), pagine = { 'it/index.html': PAGINA } } = {}) {
  const root = mkdtempSync(join(tmpdir(), 'check-css-'));
  const scrivi = (file, testo) => {
    const p = join(root, 'dist', file);
    mkdirSync(join(p, '..'), { recursive: true });
    writeFileSync(p, testo);
  };
  for (const [file, testo] of Object.entries(pagine)) scrivi(file, testo);
  if (css !== null) scrivi('_astro/base.css', css);
  return root;
}

test('passa con un foglio completo', () => {
  const r = gira(sito());
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /1 pagine, 1 fogli/);
});

test('fallisce senza dist o senza pagine', () => {
  assert.equal(gira(mkdtempSync(join(tmpdir(), 'check-css-'))).status, 1);
  assert.equal(gira(sito({ pagine: {} })).status, 1);
});

test('fallisce se il foglio è vuoto', () => {
  const r = gira(sito({ css: '' }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /è vuoto/);
});

test('fallisce se il foglio ha solo le ultime righe, come il 24/12/2026', () => {
  const r = gira(sito({ css: '.salti{display:flex}.gruppo{scroll-margin-top:16px}' }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /mancano i token/);
  assert.match(r.stderr, /mancano le regole/);
  assert.match(r.stderr, /meno della soglia/);
});

test('fallisce se il file collegato non esiste', () => {
  const r = gira(sito({ css: null }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /non esiste/);
});

test('fallisce se una pagina non collega nessun foglio locale', () => {
  const pagine = {
    'it/index.html': PAGINA,
    'it/nuda/index.html': '<!doctype html><html><head><link rel="stylesheet" href="https://altrove.example/a.css"></head><body></body></html>',
  };
  const r = gira(sito({ pagine }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /it\/nuda\/index\.html: nessun foglio di stile locale/);
});

test('la pagina di solo rimando può stare senza foglio, ma da sola non basta', () => {
  const rimando = '<!doctype html><html><head><meta http-equiv="refresh" content="0; url=/it/"></head><body></body></html>';
  assert.equal(gira(sito({ pagine: { 'index.html': rimando, 'it/index.html': PAGINA } })).status, 0);
  const r = gira(sito({ pagine: { 'index.html': rimando } }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /nessun foglio di stile trovato/);
});

test('fallisce se manca la regola di un solo selettore, anche con un foglio pesante', () => {
  const r = gira(sito({ css: foglio({ regole: REGOLE.filter((s) => s !== '.testo table') }) }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /mancano le regole per \.testo table\n/);
});

test('una regola senza dichiarazioni non conta', () => {
  const r = gira(sito({ css: foglio({ regole: REGOLE.filter((s) => s !== '.card'), coda: `.card{}${RIEMPITIVO}` }) }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /mancano le regole per \.card\n/);
});

test('fallisce se manca un token, e il valore non conta', () => {
  const r = gira(sito({ css: foglio({ token: TOKEN.filter((t) => !t.startsWith('--font-mono')) }) }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /mancano i token --font-mono\n/);
  const altri = TOKEN.map((t) => t.replace('#123456', '#f4efe3'));
  assert.equal(gira(sito({ css: foglio({ token: altri }) })).status, 0);
});

test('fallisce sotto la soglia di peso anche con tutte le regole', () => {
  const r = gira(sito({ css: foglio({ coda: '' }) }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /meno della soglia/);
});
