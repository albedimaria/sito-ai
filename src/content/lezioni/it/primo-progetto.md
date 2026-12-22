---
# BOZZA dall'intervista del 27/11/2026: il testo va riletto e approvato da Alberto.
titolo: Il primo progetto nella scheda Code
descrizione: Claude Code dall'app desktop senza terminale, e le due cose da fare prima di scrivere codice, cioè decidere cosa costruire e scrivere come si capisce che è finito.
lingua: it
gradino: costruire
ordine: 26
tempo: 45 min
serve: l'app desktop di Claude con un piano a pagamento
stato: pubblicato
---

Con Claude Code, Claude non ti dà più un testo da copiare: scrive i file del tuo progetto in una cartella del computer, e per questo prima di farlo partire conviene decidere cosa costruire e scrivere i controlli che diranno quando è finito.

## Quando serve salire qui

Se il tuo lavoro sta in una chat o in una cartella di documenti, i gradini prima bastano. Claude Code serve quando vuoi **un prodotto**: un sito con un link, un piccolo strumento che gira da solo, un'automazione con il suo codice.

## Aprire la scheda Code

> [!procedura]
> 1. Apri l'app desktop di Claude e passa alla scheda **Code**.
> 2. Scegli una cartella vuota per il progetto, per esempio `Documenti/progetti/il-mio-sito`.
> 3. Scrivi a Claude cosa vuoi fare. Con la modalità **Manual**, nella riga sotto la casella del messaggio, ti mostra ogni modifica ai file prima di applicarla.

La guida ufficiale è [Iniziare con l'app desktop](https://code.claude.com/docs/it/desktop-quickstart).

## Installare le skill del metodo

In Claude Code una skill è un file in una cartella del computer, e Claude Code la installa da solo.

> [!procedura]
> 1. Copia l'indirizzo di questi due link: [skill progetto](/scarica/progetto/SKILL.md) e [skill verifica](/scarica/verifica/SKILL.md).
> 2. In Claude Code scrivi: «Installa come skill personali questi due file: [primo indirizzo] [secondo indirizzo]».
> 3. Apri una sessione nuova: le skill si caricano all'avvio.

## Prima del codice: la SPEC

La skill **progetto** ti fa le domande (cosa deve fare e per chi, cosa c'è già, le reference, la versione minima, dove deve finire, i vincoli, dati e segreti) e scrive `SPEC.md`, un file con le decisioni prese e la **pass bar**.

La pass bar è l'elenco dei controlli che dicono quando il lavoro è finito, scritti in modo che si possano eseguire o vedere: «la build finisce senza errori», «la pagina dei prezzi mostra due formule», «il bottone apre il calendario».

> [!errore]
> «Il sito è bello» e «funziona bene» non sono controlli, e senza controlli il lavoro finisce quando Claude dice che è finito, quindi ogni riga va trasformata in qualcosa da guardare o da eseguire.

## Il mio caso: questo sito

Questo sito è partito così: tre giorni di domande, poi una SPEC con le decisioni (a chi parla, le lingue, l'offerta, i prezzi) e una pass bar. Una delle righe dice che deve esserci un controllo automatico che fallisce se mancano le lezioni o i casi studio, e che con zero lezioni deve fallire invece di dare verde. Il codice è venuto dopo.

> [!esercizio]
> Pensa a un piccolo strumento o a una pagina che ti servirebbe, come un sito con i tuoi lavori o una pagina con gli orari della tua attività, e scrivi la sua `SPEC.md` con la skill progetto.
> - Tieni la prima versione piccola, quella che puoi finire in un pomeriggio.
> - Per ogni riga della pass bar chiediti come la controlleresti tu, senza leggere il codice.
> - Approva la SPEC solo quando sai dire in una frase cosa farà la prima versione.

> [!verifica]
> - [ ] Le skill **progetto** e **verifica** compaiono quando chiedi a Claude Code quali skill ha.
> - [ ] Nella cartella del progetto c'è `SPEC.md` con l'obiettivo, le decisioni e la pass bar.
> - [ ] Ogni riga della pass bar si può eseguire o vedere.
> - [ ] Claude non ha scritto codice prima che approvassi la SPEC.
