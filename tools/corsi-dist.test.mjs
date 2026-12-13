// Pagina del corso nel dist/ (PERCORSI.md, pass bar 3 e 4): prezzi letti dal frontmatter, niente
// urgenza né badge, e i dati per le mail. Gira dopo `npm run build`; senza dist/ si salta.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const DIST = join(process.cwd(), 'dist');
const CORSI = join(process.cwd(), 'src', 'content', 'corsi', 'it');
const corsi = existsSync(CORSI) ? readdirSync(CORSI).filter((f) => f.endsWith('.md')) : [];
const salta = !existsSync(join(DIST, 'it', 'corsi', 'index.html')) && 'dist/ assente: lancia prima npm run build';
const fm = (f) => parse(readFileSync(join(CORSI, f), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
const euro = (n) => `€ ${n.toLocaleString('it-IT', { useGrouping: 'always' })}`;
const VIETATE = [/fino al \d/i, /\bscade\b/i, /ultimi posti/i, /partner di anthropic/i, /solo per oggi/i];

for (const f of corsi) {
  const slug = f.replace(/\.md$/, '');
  const d = fm(f);
  if (d.stato !== 'pubblicato') continue;
  const pagina = join(DIST, 'it', 'corsi', slug, 'index.html');

  test(`${slug}: prezzi dal frontmatter, listino barrato`, { skip: salta || (!d.prezzo && 'corso senza revisione') }, () => {
    const html = readFileSync(pagina, 'utf8');
    assert.match(html, new RegExp(`<span class="price"[^>]*>${euro(d.prezzo.lancio)}</span>`));
    assert.match(html, new RegExp(`<s class="barrato"[^>]*>.*?${euro(d.prezzo.listino)}</s>`));
    assert.ok(html.includes(`per i primi ${d.prezzo.primi}`));
    assert.ok(html.includes(`${d.cohort.posti} posti`));
  });

  test(`${slug}: ogni tappa in pagina, e nei dati per le mail se il corso è per mail`, { skip: salta }, () => {
    const html = readFileSync(pagina, 'utf8');
    for (const s of d.settimane) assert.ok(html.includes(s.titolo.replace(/'/g, '&#39;')) || html.includes(s.titolo), s.titolo);
    // I dati per le mail esistono solo per i corsi con la strada gratuita.
    const file = join(DIST, 'it', 'corsi', slug, 'dati.json');
    assert.equal(existsSync(file), !!d.gratis);
    if (!d.gratis) return;
    const dati = JSON.parse(readFileSync(file, 'utf8'));
    assert.equal(dati.settimane.length, d.settimane.length);
    for (const s of d.settimane) {
      const nei = dati.settimane.find((x) => x.numero === s.numero);
      assert.equal(nei.pagine.length, (s.lezioni ?? []).length + (s.usi ?? []).length);
    }
  });
}

test('niente urgenza a scadenza né badge sulle pagine dei corsi e in home', { skip: salta }, () => {
  const pagine = [join(DIST, 'it', 'index.html'), join(DIST, 'it', 'corsi', 'index.html'),
    ...corsi.map((f) => join(DIST, 'it', 'corsi', f.replace(/\.md$/, ''), 'index.html'))].filter(existsSync);
  for (const p of pagine) {
    const testo = readFileSync(p, 'utf8').replace(/<[^>]+>/g, ' ');
    for (const re of VIETATE) assert.doesNotMatch(testo, re, `${p}: ${re}`);
  }
});
