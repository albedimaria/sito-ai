---
# BOZZA scritta da Claude il 05/12/2026 dal metodo frontend di Alberto: va riletta.
titolo: Due o tre direzioni
descrizione: Farsi proporre direzioni visive diverse fra loro, vederle fianco a fianco sulla tua pagina e sceglierne una prima di scrivere codice.
lingua: it
ordine: 3
tempo: 45 min
serve: la lezione Le reference, con NOTES.md pronto
stato: pubblicato
---

Una proposta sola si accetta o si rifiuta, e spesso la si accetta perché non si sa cosa chiedere di diverso, mentre con due o tre direzioni diverse fra loro sulla stessa pagina capisci in pochi minuti cosa ti piace, e solo dopo Claude scrive il codice del sito.

## Diverse, non varianti

Due direzioni che cambiano solo il colore sono la stessa direzione. Devono cambiare insieme la tipografia, il colore, la composizione del primo schermo e l'atmosfera, cioè lo sfondo, la texture e il movimento, e ognuna deve dire da quali reference viene.

## Claude Design

Le direzioni si vedono meglio in **Claude Design**, che affianca la chat a una tela dove Claude disegna la pagina, e dove puoi commentare un punto preciso o spostare gli elementi a mano. È disponibile su tutti i piani, anche il gratuito: si apre chiedendo un design in una chat, oppure da **Output > Design** sotto la casella di scrittura ([Help Center](https://support.claude.com/en/articles/14604416-get-started-with-claude-design)).

## La skill direzioni

La skill **direzioni** legge `NOTES.md`, propone due o tre direzioni con la pagina di prova costruita con il tuo testo, te le mostra affiancate e, dopo la scelta, scrive `DIREZIONE.md` con i valori da usare nella build.

> [!procedura]
> 1. Scarica [direzioni.zip](/scarica/direzioni.zip) e caricalo come nella lezione Prima di iniziare, oppure installa [il file della skill](/scarica/direzioni/SKILL.md) in Claude Code.
> 2. In una chat nuova carica `NOTES.md`, gli screenshot delle reference e il testo della pagina di prova.
> 3. Incolla il prompt qui sotto e guarda le direzioni.
> 4. Scegli, salva `DIREZIONE.md` nella cartella del progetto accanto a `refs/`.

```text
Usa la skill direzioni.
Ti ho caricato NOTES.md, gli screenshot delle reference e il testo di [quale pagina].
Proponimi tre direzioni diverse su quella pagina, con il mio testo.
```

> [!errore]
> Se chiedi le direzioni con un testo segnaposto, le scegli per come stanno con un testo che non userai, quindi la pagina di prova va fatta con il tuo testo, anche se è ancora una bozza.

Se nessuna direzione ti convince, dì cosa non va in ognuna: Claude cambia quella dimensione e lascia ferme le altre, e di solito al secondo giro una delle tre funziona.

## Il mio caso

Per questo sito Claude mi ha proposto due direzioni: una vicina al mio sito di appunti, scura, con i quadretti e un solo colore d'accento, e una ispirata a un banco da lavoro, chiara, con le righe di specifica di un catalogo. Vederle sulla stessa home mi ha fatto scegliere la prima, e da lì la build è partita con i valori già decisi. Il 07/12/2026 il sito è passato a una palette viola, con i titoli condensati in maiuscolo e senza corsivo, su proposta di Simone, che ne cura la direzione artistica.

> [!approfondimento] Con Claude Code
> Quando la direzione è scelta, in Claude Design il pulsante **Export** in alto a destra ha **Handoff to Claude Code**, che manda il design a Claude Code sul tuo computer o sul web. In Claude Code puoi anche chiedere le direzioni direttamente con il comando `/design`, e con `DIREZIONE.md` nella cartella ogni sessione parte dagli stessi valori.

> [!esercizio]
> Partendo dalle tue reference, fatti proporre due o tre direzioni con la skill direzioni per la pagina principale del tuo progetto.
> - Chiedi che le pagine di prova usino il tuo testo e le tue immagini.
> - Guardale affiancate anche sul telefono prima di scegliere.
> - Scrivi in `DIREZIONE.md` cosa prendi da ognuna, anche se ne scegli una sola.

> [!verifica]
> - [ ] Le direzioni cambiano tipografia, colore e composizione, non solo il colore.
> - [ ] Le pagine di prova usano il tuo testo.
> - [ ] Hai scelto una direzione, o detto cosa prendere da ognuna.
> - [ ] `DIREZIONE.md` è nella cartella del progetto, con i valori e i default da non usare.
