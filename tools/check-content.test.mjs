// Il gate deve fallire sul vuoto e passare solo quando ogni soglia è rispettata.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('./check-content.mjs', import.meta.url));
const gira = (root) => spawnSync(process.execPath, [SCRIPT, '--root', root], { encoding: 'utf8' });

const scrivi = (root, file, fm, corpo = 'testo') => {
  const p = join(root, 'src', 'content', file);
  mkdirSync(join(p, '..'), { recursive: true });
  writeFileSync(p, `---\n${fm}\n---\n\n${corpo}\n`);
};

function sitoCompleto() {
  const root = mkdtempSync(join(tmpdir(), 'check-content-'));
  const gradini = ['claude-ai', 'claude-ai', 'cowork', 'cowork', 'claude-code', 'claude-code'];
  gradini.forEach((g, i) =>
    scrivi(root, `lezioni/it/l${i}.md`, `titolo: L${i}\ndescrizione: d\nlingua: it\ngradino: ${g}\nordine: ${i + 1}\nstato: pubblicato`),
  );
  for (const i of [1, 2])
    scrivi(root, `casi/it/c${i}.md`, `titolo: C${i}\ndescrizione: d\nlingua: it\nlezioni: [it/l0]\nstato: pubblicato`);
  for (let i = 0; i < 20; i++) scrivi(root, `domande/it/d${i}.md`, `domanda: D${i}\nlingua: it\ntema: t\nstato: pubblicato`);
  scrivi(root, 'pacchetto/it.md', 'titolo: P\ndescrizione: d\nlingua: it\nprezzo: 480\nprezzoProva: 90');
  return root;
}

test('con 0 elementi fallisce', () => {
  const r = gira(mkdtempSync(join(tmpdir(), 'check-vuoto-')));
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /lezioni IT pubblicate: 0/);
  assert.match(r.stderr, /pacchetto IT mancante/);
});

test('con tutte le soglie passa', () => {
  const r = gira(sitoCompleto());
  assert.equal(r.status, 0, r.stderr);
});

test('i segnaposto non contano', () => {
  const root = sitoCompleto();
  scrivi(root, 'lezioni/it/l0.md', 'titolo: L0\ndescrizione: d\nlingua: it\ngradino: claude-ai\nordine: 1\nstato: pubblicato\nsegnaposto: true');
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /gradino claude-ai: 1/);
});

test('un caso con un link rotto fallisce', () => {
  const root = sitoCompleto();
  scrivi(root, 'casi/it/c1.md', 'titolo: C1\ndescrizione: d\nlingua: it\nlezioni: [it/non-esiste]\nstato: pubblicato');
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /it\/non-esiste/);
});

test('un prezzo segnaposto fallisce', () => {
  const root = sitoCompleto();
  scrivi(root, 'pacchetto/it.md', 'titolo: P\ndescrizione: d\nlingua: it\nprezzo: 480\nprezzoProva: 90', 'La prova costa € ?');
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /segnaposto «€ \?»/);
});

test('un segnaposto in un titolo del corpo fallisce', () => {
  const root = sitoCompleto();
  scrivi(root, 'pacchetto/it.md', '# commento\ntitolo: P\ndescrizione: d\nlingua: it\nprezzo: 480\nprezzoProva: 90', '## Prova a TBD');
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /segnaposto «TBD»/);
});
