#!/usr/bin/env node
/**
 * Finché il sito non è lanciato (`SITO.pubblico` false) ogni pagina HTML del dist/ deve
 * avere <meta name="robots" content="noindex…">; dopo il lancio nessuna deve averlo.
 * Esce ≠0 se una pagina è dalla parte sbagliata, o se il dist/ è vuoto.
 * Va lanciato dopo `npm run build`.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { SITO } from '../src/config/sito.mjs';

const DIST = join(process.cwd(), 'dist');
const RE = /<meta\s+name="robots"\s+content="[^"]*noindex/i;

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
  console.error('check:noindex · nessuna pagina in dist/: lancia prima `npm run build`');
  process.exit(1);
}
const conNoindex = (p) => RE.test(readFileSync(p, 'utf8'));
// Sito lanciato: il noindex non deve esserci (la 404 può averlo, ma oggi non ce l'ha).
const sbagliate = SITO.pubblico ? pagine.filter(conNoindex) : pagine.filter((p) => !conNoindex(p));
const verso = SITO.pubblico ? 'senza noindex (sito pubblico)' : 'con noindex';
console.log(`check:noindex · ${pagine.length - sbagliate.length}/${pagine.length} pagine ${verso}`);
if (sbagliate.length) {
  for (const p of sbagliate) console.error(`  ✗ ${relative(DIST, p)}`);
  process.exit(1);
}
