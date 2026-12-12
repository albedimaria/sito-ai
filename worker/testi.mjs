/**
 * I testi delle mail dei corsi. BOZZA del 12/12/2026, scritta da Claude: va riletta da Alberto.
 * Le mail della sequenza usano il copy approvato del corso (titolo e riga di ogni settimana,
 * dal dati.json della build); qui ci sono solo le etichette e le frasi di servizio.
 */
export const TESTI = {
  it: {
    confermaOggetto: (corso) => `Conferma l'iscrizione a ${corso}`,
    confermaTesto: 'Per ricevere le lezioni del corso conferma la tua iscrizione.',
    confermaBottone: "Confermo l'iscrizione",
    confermaNota: 'Se non ti sei iscritto tu, ignora questa mail.',
    settimanaOggetto: (n, titolo) => `Settimana ${n}: ${titolo}`,
    settimana: 'Settimana',
    lezioni: 'Le lezioni della settimana',
    corso: 'La pagina del corso',
    disiscriviti: 'Disiscriviti',
    riservaOggetto: (corso) => `Richiesta per ${corso}`,
    riservaTesto: 'Ho ricevuto la tua richiesta e ti rispondo per mail.',
    riservaAdmin: (nome, mail, corso) => `Riserva del posto: ${nome} <${mail}>, corso ${corso}`,
  },
};
export const testi = (lingua) => TESTI[lingua] ?? TESTI.it;
