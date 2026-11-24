#!/usr/bin/env node
/**
 * Ogni pagina HTML del dist/ deve avere <meta name="robots" content="noindex…">
 * finché il sito non è lanciato (SPEC, pass bar). Esce ≠0 se ne manca anche una,
 * o se il dist/ è vuoto. Va lanciato dopo `npm run build`.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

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
const senza = pagine.filter((p) => !RE.test(readFileSync(p, 'utf8')));
console.log(`check:noindex · ${pagine.length - senza.length}/${pagine.length} pagine con noindex`);
if (senza.length) {
  for (const p of senza) console.error(`  ✗ ${relative(DIST, p)}`);
  process.exit(1);
}
