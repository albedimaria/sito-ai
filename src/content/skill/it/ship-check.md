---
# BOZZA dall'intervista ad Alberto del 22/12/2026, dalla skill ship-check e dallo storico dei controlli nel vault: il testo va riletto.
titolo: ship-check, il controllo prima del lancio
descrizione: Controllare se un progetto è pronto per la produzione, con una pagella che indica le parti coperte, quelle mancanti e la correzione minima per ciascuna.
lingua: it
gruppo: prima di consegnare
ordine: 1
tempo: 15 min
serve: la lezione Prima di dire che è pronto, le domande di produzione
stato: pubblicato
---

Sono autodidatta, e quando ho iniziato a costruire progetti full stack molte parti non sapevo come farle, e di alcune non conoscevo l'esistenza. Ho creato ship-check per farmi indicare dall'AI dove erano i buchi e che cosa serviva per chiuderli. Oggi la uso per verificare che un progetto possa andare in produzione con la sicurezza, i limiti di richieste e tutto il resto già a posto.

## Cosa fa

ship-check legge la cartella del progetto e la confronta con sedici voci, dal frontend al ripristino dopo un guasto, passando per accessi, sicurezza, limiti di richieste, log e test. Per ogni voce scrive uno stato, ✓, ⚠️, ✗ oppure N/A, e accanto la prova, cioè il file e la riga che la coprono, oppure il buco e la correzione minima per chiuderlo. Le voci che per quel tipo di progetto non servono le segna N/A con il motivo, così un sito statico non viene penalizzato perché non bilancia il carico.

Alla fine scrive tutto in un file, `PROD_AUDIT.md`, e chiude con i due buchi che conviene chiudere subito, quelli che valgono di più rispetto al lavoro che chiedono. Il codice non lo tocca: le correzioni le propone, e decido io quali fare e in che ordine.

Le domande che ship-check si fa sono le stesse della lezione [Prima di dire che è pronto, le domande di produzione](/it/lezioni/domande-di-produzione/), che le spiega una per una. ship-check le passa tutte in un giro e lascia una pagella da confrontare con quella del controllo successivo.

## Quando la lancio

- **Prima di dire che un progetto è finito**, anche quando la pass bar è verde, perché la pass bar controlla quello che il progetto deve fare e ship-check controlla quello che gli serve per stare online.
- **Prima di aprirlo al pubblico**, soprattutto quando ci sono accessi, pagamenti o dati di altri.
- **Dopo le correzioni**, con `/ship-check diff`, che rifà il controllo e mostra cosa è cambiato rispetto alla volta prima.

## Come l'ho usata per imparare

All'inizio usavo la pagella come un programma di studio: ship-check mi mostrava quali aspetti mancavano, io ne studiavo uno per conto mio e poi chiudevo il buco corrispondente. Quando ho capito come funzionavano le varie parti ho cominciato a sistemarle insieme.

Alcune cose ho scelto di delegarle. Il DNS, cioè la configurazione che collega al dominio le email e i sottodomini, lo affido all'AI perché è un lavoro meccanico e non mi interessa impararlo.

## Installarla

> [!procedura]
> 1. Scarica [ship-check.zip](/scarica/ship-check.zip).
> 2. In Claude Code apri lo zip nella cartella `~/.claude/skills/`, così che il file finisca in `~/.claude/skills/ship-check/SKILL.md`.
> 3. Apri una sessione nella cartella del progetto e scrivi `/ship-check`.
> 4. Leggi `PROD_AUDIT.md` e parti dai due buchi indicati in fondo.
> 5. Dopo le correzioni scrivi `/ship-check diff` per vedere cosa hai chiuso.

La skill ha bisogno di leggere i file del progetto, quindi va usata dove Claude vede la cartella, cioè in Claude Code o in Cowork con la cartella collegata.

> [!errore]
> **Il ✓ preso per buono.** Se una voce passa, guarda la prova accanto e aprila: una prova che non dice quello che la voce chiede vale come un ✗.

> [!errore]
> **Tutti i buchi in una volta.** Se le voci della pagella sono ancora nuove per te, chiedere a Claude di sistemarle tutte produce una modifica enorme che non sai rileggere. Conviene partire dai due buchi indicati, studiarli, chiuderli e rifare il controllo con `diff`.

## Il mio caso

Il 10/12/2026 ho lanciato ship-check su filoconduttore, il mio sito di appunti, che ha un sito statico, delle funzioni, un database e un voice agent. Il primo controllo ha dato 4 voci coperte su 15, e i buchi in cima erano l'assenza di una CI che facesse girare i test, nessun limite di richieste e nessun test sulla parte che registra i costi del voice agent. Dopo le prime correzioni il controllo con `diff` segnava 12 su 15, e l'ultimo della giornata 14 su 14, con due voci N/A. Su beat-store, un altro progetto, il controllo ha trovato il database in pausa da cinque settimane, senza un avviso che me lo segnalasse.

> [!esercizio]
> Scegli un tuo progetto che sta già online o sta per andarci, lancia `/ship-check` e, prima di leggere la pagella, scrivi su un foglio quante voci pensi di coprire. Poi confronta il tuo numero con quello della skill e guarda quali voci avevi dato per coperte senza prova.

> [!verifica]
> - [ ] Hai installato ship-check e l'hai lanciata sulla cartella di un progetto.
> - [ ] Hai aperto la prova di almeno un ✓ e controllato che dica quello che la voce chiede.
> - [ ] Hai chiuso uno dei due buchi indicati e rifatto il controllo con `/ship-check diff`.
