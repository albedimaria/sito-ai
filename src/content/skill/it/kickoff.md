---
# BOZZA del 22/12/2026 dai file delle skill di Alberto, dai commit e dal vault, scritta senza intervista: il testo va riletto.
titolo: kickoff, preparare un progetto prima di costruirlo
descrizione: Trasformare un'idea in una SPEC approvata, con i criteri che dicono quando il lavoro è finito e le direzioni visive tra cui scegliere.
lingua: it
gruppo: prima di iniziare
ordine: 1
tempo: 15 min
serve: la lezione Il primo progetto nella scheda Code
stato: pubblicato
---

kickoff è la skill con cui comincio un progetto nuovo, o una parte grossa di un progetto che esiste già. L'ho creata per non dover rispiegare il mio metodo a ogni chat: i passi sono sempre gli stessi, e la skill li esegue in ordine.

## Cosa fa

1. **Cerca se esiste già qualcosa.** Guarda nel mio second brain, perché a volte ho già lavorato su un tema vicino.
2. **Fa le domande.** Lancia [grilling](/it/skill/grilling/), con una domanda per messaggio, finché il piano è chiaro.
3. **Scrive `SPEC.md`.** Il file contiene l'obiettivo, le decisioni prese, quello che resta fuori e la pass bar, cioè i controlli che dicono quando il lavoro è finito. Non va avanti finché non lo approvo.
4. **Prepara la parte visiva**, se il progetto ha un'interfaccia: lancia [frontend-radar](/it/skill/frontend-radar/), raccoglie esempi di altri siti e propone due o tre direzioni tra cui scelgo io.
5. **Consegna il prompt per costruire**, da incollare in una chat nuova. La SPEC contiene tutto quello che serve, quindi la chat nuova parte senza la lunga conversazione precedente.

## Quando la lancio

- All'inizio di un progetto nuovo.
- Prima di rifare l'interfaccia di un progetto che esiste già.
- Mai per una correzione piccola o quando la direzione è già decisa: lì basta chiedere la modifica.

## Installarla

La mia versione è legata alle altre skill e alle cartelle del mio computer. Le due da scaricare coprono gli stessi passi e funzionano da sole:

- [kickoff.zip](/scarica/kickoff.zip) fa le domande e chiude con un brief da confermare, per qualsiasi lavoro;
- [progetto.zip](/scarica/progetto.zip) scrive la SPEC con la pass bar, per un progetto in Claude Code.

La lezione [Il primo progetto nella scheda Code](/it/lezioni/primo-progetto/) mostra come installare la seconda e usarla.

> [!errore]
> **Approvare la SPEC senza leggerla.** La pass bar decide quando Claude si ferma, e un controllo mancante diventa un difetto che nessuno cerca. Leggi almeno quella sezione per intero.

## Il mio caso

Bijoux, il sito che raccoglie la programmazione dei cinema d'essai, è passato dal kickoff il 20/11/2026. Esisteva un prototipo di una pagina, con i dati scritti a mano. Dal kickoff sono usciti la SPEC con la pass bar, l'elenco delle 13 sale da cui leggere gli orari e sette direzioni visive, e nella stessa giornata è iniziata la costruzione.

> [!esercizio]
> Scegli un lavoro che stai per iniziare e passalo da kickoff prima di chiedere qualsiasi risultato. Alla fine confronta il brief con quello che avresti scritto nel primo messaggio e segna le decisioni che non avevi previsto.

> [!verifica]
> - [ ] Hai un brief o una `SPEC.md` che hai letto e approvato.
> - [ ] C'è almeno una riga su quello che resta fuori.
> - [ ] Ogni riga della pass bar si può controllare con un comando o guardando lo schermo.
