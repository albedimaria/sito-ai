// Il gate deve fallire sul vuoto e passare solo quando ogni soglia è rispettata. Le schede di "Capire" non contano.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('./check-content.mjs', import.meta.url));
const PACCHETTO = [
  'titolo: P', 'descrizione: d', 'lingua: it',
  'avvio:', '  formato: una sessione', '  listino: 350', '  lancio: 150',
  'progetto:', '  formato: tre sessioni', '  listinoMin: 900', '  listinoMax: 1200',
].join('\n');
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

const conPrezzi = (sost) => sost.reduce((s, [a, b]) => s.replace(a, b), PACCHETTO);

test('un prezzo non numerico fallisce', () => {
  const root = sitoCompleto();
  scrivi(root, 'pacchetto/it.md', conPrezzi([['  lancio: 150', '  lancio: TBD']]));
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /`avvio\.lancio` deve essere un numero/);
});

test('nell’Avvio un lancio non minore del listino fallisce', () => {
  const root = sitoCompleto();
  scrivi(root, 'pacchetto/it.md', conPrezzi([['  lancio: 150', '  lancio: 350']]));
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /in `avvio` il lancio \(350\) deve essere minore del listino \(350\)/);
});

test('nel Progetto una fascia al contrario o non più cara dell’Avvio fallisce', () => {
  const root = sitoCompleto();
  scrivi(root, 'pacchetto/it.md', conPrezzi([['  listinoMax: 1200', '  listinoMax: 800']]));
  let r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /in `progetto` la fascia è al contrario \(900 > 800\)/);

  scrivi(root, 'pacchetto/it.md', conPrezzi([['  listinoMin: 900', '  listinoMin: 350']]));
  r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /il Progetto parte da 350 €, deve costare più dell'Avvio a listino \(350 €\)/);
});

test('una formula senza `formato` fallisce', () => {
  const root = sitoCompleto();
  scrivi(root, 'pacchetto/it.md', conPrezzi([['  formato: tre sessioni\n', '']]));
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /in `progetto` manca `formato`/);
});

test('un caso con un link rotto a una lezione Design fallisce', () => {
  const root = sitoCompleto();
  scrivi(root, 'casi/it/c9.md', 'titolo: C9\ndescrizione: d\nlingua: it\nlezioni: [it/l0]\ndesign: [it/non-esiste]\nstato: pubblicato');
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /lezioni Design che non esistono/);
});

test('un caso con un link a una lezione Design pubblicata passa', () => {
  const root = sitoCompleto();
  scrivi(root, 'design/it/d1.md', 'titolo: D1\ndescrizione: d\nlingua: it\nordine: 1\nstato: pubblicato');
  scrivi(root, 'casi/it/c9.md', 'titolo: C9\ndescrizione: d\nlingua: it\nlezioni: [it/l0]\ndesign: [it/d1]\nstato: pubblicato');
  const r = gira(root);
  assert.equal(r.status, 0, r.stderr);
});

// Corsi a risultato (PERCORSI.md): le settimane puntano solo a pagine pubblicate, e un corso segnaposto non si pubblica.
const CORSO = (righe = {}) =>
  [
    'titolo: Corso', 'descrizione: d', 'lingua: it', 'stato: pubblicato',
    ...(righe.segnaposto ? ['segnaposto: true'] : []),
    'settimane:',
    '  - numero: 1', '    titolo: T', '    riga: r', `    lezioni: [${righe.lezione ?? 'it/l0'}]`, `    usi: [${righe.uso ?? 'it/u1'}]`,
    'gratis: { titolo: g, testo: t, bottone: b }',
    'revisione: { titolo: r, testo: t, bottone: b }',
    `prezzo: { listino: 350, lancio: ${righe.lancio ?? 190}, primi: 5 }`,
    'cohort: { inizio: 2027-02-01, posti: 12 }',
  ].join('\n');
const conUso = (root) =>
  scrivi(root, 'usi/it/u1.md', 'titolo: U\ndescrizione: d\nlingua: it\nordine: 1\nstato: pubblicato');

test('un corso valido passa', () => {
  const root = sitoCompleto();
  conUso(root);
  scrivi(root, 'corsi/it/c.md', CORSO());
  const r = gira(root);
  assert.equal(r.status, 0, r.stderr);
});

test('un corso che punta a una lezione inesistente fallisce', () => {
  const root = sitoCompleto();
  conUso(root);
  scrivi(root, 'corsi/it/c.md', CORSO({ lezione: 'it/non-esiste' }));
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /settimana 1 punta a pagine che non esistono o non sono pubblicate: it\/non-esiste/);
});

test('un corso che punta a un uso in bozza fallisce', () => {
  const root = sitoCompleto();
  scrivi(root, 'usi/it/u1.md', 'titolo: U\ndescrizione: d\nlingua: it\nordine: 1\nstato: bozza');
  scrivi(root, 'corsi/it/c.md', CORSO());
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /it\/u1/);
});

test('un corso segnaposto pubblicato fallisce', () => {
  const root = sitoCompleto();
  conUso(root);
  scrivi(root, 'corsi/it/c.md', CORSO({ segnaposto: true }));
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /ancora marcato `segnaposto: true`/);
});

test('un corso con il lancio non minore del listino fallisce', () => {
  const root = sitoCompleto();
  conUso(root);
  scrivi(root, 'corsi/it/c.md', CORSO({ lancio: 400 }));
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /lancio minore del listino/);
});

test('un corso senza nessuna strada fallisce, uno solo gratuito passa', () => {
  const root = sitoCompleto();
  conUso(root);
  const soloGratis = CORSO().split('\n').filter((r) => !/^(revisione|prezzo|cohort):/.test(r)).join('\n');
  scrivi(root, 'corsi/it/c.md', soloGratis);
  assert.equal(gira(root).status, 0);
  scrivi(root, 'corsi/it/c.md', soloGratis.split('\n').filter((r) => !r.startsWith('gratis:')).join('\n'));
  const r = gira(root);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /nessuna strada/);
});
