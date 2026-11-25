// Il gate deve fallire sul vuoto e passare solo quando ogni soglia è rispettata. Le schede di "Capire" non contano.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('./check-content.mjs', import.meta.url));
const PACCHETTO = 'titolo: P\ndescrizione: d\nlingua: it\nprezzoOraListino: 60\nprezzoOraLancio: 40\nsessioni: 4\nminutiSessione: 90';
const gira = (root) => spawnSync(process.execPath, [SCRIPT, '--root', root], { encoding: 'utf8' });

const scrivi = (root, file, fm, corpo = 'testo') => {
  const p = join(root, 'src', 'content', file);
  mkdirSync(join(p, '..'), { recursive: true });
  writeFileSync(p, `---\n${fm}\n---\n\n${corpo}\n`);
};

function sitoCompleto() {
  const root = mkdtempSync(join(tmpdir(), 'check-content-'));
  const gradini = ['chiedere', 'chiedere', 'affidare', 'affidare', 'costruire', 'costruire'];
  gradini.forEach((g, i) =>
    scrivi(root, `lezioni/it/l${i}.md`, `titolo: L${i}\ndescrizione: d\nlingua: it\ngradino: ${g}\nordine: ${i + 1}\nstato: pubblicato`),
  );
  for (const i of [1, 2])
    scrivi(root, `casi/it/c${i}.md`, `titolo: C${i}\ndescrizione: d\nlingua: it\nlezioni: [it/l0]\nstato: pubblicato`);
  scrivi(root, 'pacchetto/it.md', PACCHETTO);
  scriviCal(root, 'https://cal.com/esempio');
  return root;
}

function scriviCal(root, valore) {
  const p = join(root, 'src', 'config', 'sito.mjs');
  mkdirSync(join(p, '..'), { recursive: true });
  writeFileSync(p, `export const CAL_URL = '${valore}';\n`);
}

test('un CAL_URL segnaposto fallisce', () => {
  const root = sitoCompleto();
  scriviCal(root, 'https://cal.com/[utente]');
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /`CAL_URL` è ancora un segnaposto/);
});

test('con 0 elementi fallisce', () => {
  const r = gira(mkdtempSync(join(tmpdir(), 'check-vuoto-')));
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /lezioni IT pubblicate: 0/);
  assert.match(r.stderr, /pacchetto IT mancante/);
});

test('con 0 schede e prezzi validi fallisce solo per lezioni, casi e CAL_URL', () => {
  const root = mkdtempSync(join(tmpdir(), 'check-senza-schede-'));
  scrivi(root, 'pacchetto/it.md', PACCHETTO);
  scriviCal(root, 'https://cal.com/[utente]');
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /lezioni IT pubblicate: 0/);
  assert.match(r.stderr, /casi studio IT pubblicati: 0/);
  assert.match(r.stderr, /CAL_URL/);
  assert.doesNotMatch(r.stderr, /pacchetto/);
  // "Capire" è fuori dal gate: nessun errore parla di schede o domande.
  assert.doesNotMatch(r.stderr, /schede|domande|quaderno/i);
});

test('con tutte le soglie e 0 schede passa', () => {
  const r = gira(sitoCompleto());
  assert.equal(r.status, 0, r.stderr);
});

test('i segnaposto non contano', () => {
  const root = sitoCompleto();
  scrivi(root, 'lezioni/it/l0.md', 'titolo: L0\ndescrizione: d\nlingua: it\ngradino: chiedere\nordine: 1\nstato: pubblicato\nsegnaposto: true');
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /gradino chiedere: 1/);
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
  scrivi(root, 'pacchetto/it.md', PACCHETTO, 'Il pacchetto costa € ?');
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /segnaposto «€ \?»/);
});

test('un segnaposto in un titolo del corpo fallisce', () => {
  const root = sitoCompleto();
  scrivi(root, 'pacchetto/it.md', '# commento\n' + PACCHETTO, '## Prezzo TBD');
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /segnaposto «TBD»/);
});

test('un prezzo orario non numerico fallisce', () => {
  const root = sitoCompleto();
  scrivi(root, 'pacchetto/it.md', PACCHETTO.replace('prezzoOraLancio: 40', 'prezzoOraLancio: TBD'));
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /`prezzoOraLancio` deve essere un numero/);
});

test('un lancio non minore del listino fallisce', () => {
  const root = sitoCompleto();
  scrivi(root, 'pacchetto/it.md', PACCHETTO.replace('prezzoOraLancio: 40', 'prezzoOraLancio: 60'));
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /lancio \(60\) deve essere minore del listino \(60\)/);
});
