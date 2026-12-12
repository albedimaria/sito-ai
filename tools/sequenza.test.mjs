// La logica del Worker dei corsi (worker/sequenza.mjs): quando parte ogni mail della sequenza,
// con una data finta (PERCORSI.md, pass bar 5), e i controlli sui campi dei moduli.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GIORNO, SETTIMANA, mailDovuta, mailValida, puoiRimandare, scaduta, slugValido } from '../worker/sequenza.mjs';
import { mailSettimana, mailConferma } from '../worker/mail.mjs';

const confermato = '2027-01-04T09:00:00.000Z';
const dopo = (ms) => new Date(new Date(confermato).getTime() + ms);
const totale = 6;

test('la settimana 0 parte alla conferma (inviate 0) e poi una ogni sette giorni', () => {
  assert.equal(mailDovuta({ confermato, inviate: 0, totale, ora: dopo(0) }), 0);
  for (let k = 1; k < totale; k++) {
    assert.equal(mailDovuta({ confermato, inviate: k, totale, ora: dopo(k * SETTIMANA - 1000) }), null, `settimana ${k} in anticipo`);
    assert.equal(mailDovuta({ confermato, inviate: k, totale, ora: dopo(k * SETTIMANA) }), k, `settimana ${k}`);
  }
});

test('dopo l\'ultima settimana non parte più niente', () => {
  assert.equal(mailDovuta({ confermato, inviate: totale, totale, ora: dopo(30 * SETTIMANA) }), null);
});

test('un cron saltato manda una settimana alla volta, mai due insieme', () => {
  assert.equal(mailDovuta({ confermato, inviate: 2, totale, ora: dopo(5 * SETTIMANA) }), 2);
});

test('senza conferma la sequenza non parte', () => {
  assert.equal(mailDovuta({ confermato: null, inviate: 0, totale, ora: dopo(SETTIMANA) }), null);
});

test('iscrizioni scadute dopo sette giorni e conferme rimandate dopo dieci minuti', () => {
  assert.equal(scaduta(confermato, dopo(6 * GIORNO)), false);
  assert.equal(scaduta(confermato, dopo(8 * GIORNO)), true);
  assert.equal(puoiRimandare(confermato, dopo(5 * 60 * 1000)), false);
  assert.equal(puoiRimandare(confermato, dopo(11 * 60 * 1000)), true);
});

test('campi dei moduli', () => {
  assert.ok(mailValida('nome@esempio.it'));
  for (const m of ['', 'senza-chiocciola', 'a@b', 'a b@c.it', '<x>@y.it']) assert.ok(!mailValida(m), m);
  assert.ok(slugValido('claude-sul-tuo-lavoro'));
  for (const s of ['../x', 'A', 'a/b', '']) assert.ok(!slugValido(s), s);
});

const corso = {
  slug: 'c', titolo: 'Corso <b>', url: '/it/corsi/c/',
  settimane: [{ numero: 0, titolo: 'T0', riga: 'R0', pagine: [{ titolo: 'L1', url: '/it/lezioni/l1/' }] }],
};

test('la mail della settimana ha i link assoluti, la disiscrizione e il testo scappato', () => {
  const m = mailSettimana({ corso, indice: 0, sito: 'https://esempio.it', lingua: 'it', linkDisiscrizione: 'https://esempio.it/api/disiscrizione?t=x' });
  assert.equal(m.oggetto, 'Settimana 0: T0');
  assert.match(m.html, /https:\/\/esempio\.it\/it\/lezioni\/l1\//);
  assert.match(m.html, /api\/disiscrizione\?t=x/);
  assert.match(m.testo, /https:\/\/esempio\.it\/it\/corsi\/c\//);
  const c = mailConferma({ corso, lingua: 'it', linkConferma: 'https://esempio.it/api/conferma?t=y' });
  assert.doesNotMatch(c.html, /<b>/);
});
