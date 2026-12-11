/**
 * Configurazione del sito in un posto solo.
 *
 * `nome` è l'UNICA fonte del nome del sito: testata, titoli, footer e meta lo leggono
 * da qui. «Shannon» dall'8/12/2026 (TODO.md); il dominio è ancora da verificare.
 */
export const SITO = {
  nome: 'Shannon',
  // Segnaposto: si cambia insieme al nome, quando il dominio .com è comprato.
  url: 'https://example.com',
  autore: 'Alberto Di Maria',
  // Collegamento in uscita per i casi studio (scheda cliente là, racconto del metodo qui).
  portfolio: 'https://albertodimaria.com',
};

/**
 * L'unico link di prenotazione del sito: tutti i bottoni «Prenota» puntano qui.
 * Cal.com serve solo per le disponibilità, senza pagamento online (SPEC, 24/11/2026).
 * Finché contiene `[utente]` è un segnaposto e `npm run check:content` fallisce.
 */
export const CAL_URL = 'https://cal.com/albertodimaria';

/** La mail di contatto: la apre il pulsante «Scrivimi per un preventivo» dell'offerta per aziende. */
export const MAIL_CONTATTO = 'ing.albertodimaria@gmail.com';
