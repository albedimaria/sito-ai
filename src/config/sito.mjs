/**
 * Configurazione del sito in un posto solo.
 *
 * `nome` è l'UNICA fonte del nome del sito: testata, titoli, footer e meta lo leggono
 * da qui. Finché Alberto non sceglie nome e dominio resta `[nome]`.
 */
export const SITO = {
  nome: '[nome]',
  // Segnaposto: si cambia insieme al nome, quando il dominio .com è comprato.
  url: 'https://example.com',
  autore: 'Alberto Di Maria',
  // Collegamento in uscita per i casi studio (scheda cliente là, racconto del metodo qui).
  portfolio: 'https://albertodimaria.com',
};
