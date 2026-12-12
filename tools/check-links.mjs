#!/usr/bin/env node
/**
 * Ogni link interno del dist/ porta a un file che esiste, e nessun link punta più a
 * /percorso/ (dal 12/12/2026 il percorso delle lezioni sta in /lezioni/, PERCORSI.md).
 * Si saltano /api/ (il Worker) e i link esterni. Va lanciato dopo `npm run build`.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = join(process.cwd(), 'dist');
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
  console.error('check:links · nessuna pagina in dist/: lancia prima `npm run build`');
  process.exit(1);
}

const esiste = (percorso) => {
  const p = decodeURIComponent(percorso.split(/[?#]/)[0]);
  if (p.endsWith('/')) return existsSync(join(DIST, p, 'index.html'));
  return existsSync(join(DIST, p)) || existsSync(join(DIST, p, 'index.html'));
};

const errori = [];
let contati = 0;
for (const pagina of pagine) {
  const html = readFileSync(pagina, 'utf8');
  for (const [, href] of html.matchAll(/\s(?:href|action)="(\/[^"]*)"/g)) {
    if (href.startsWith('//') || href.startsWith('/api/')) continue;
    contati++;
    if (/^\/(it|es|en)\/percorso\//.test(href)) errori.push(`${relative(DIST, pagina)}: link al vecchio indirizzo ${href}`);
    else if (!esiste(href)) errori.push(`${relative(DIST, pagina)}: link rotto ${href}`);
  }
}
console.log(`check:links · ${contati} link interni in ${pagine.length} pagine`);
if (errori.length) {
  for (const e of [...new Set(errori)]) console.error(`  ✗ ${e}`);
  process.exit(1);
}
