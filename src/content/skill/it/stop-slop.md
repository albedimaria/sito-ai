---
# BOZZA del 22/12/2026 dai file delle skill di Alberto, dai commit e dal vault, scritta senza intervista: il testo va riletto.
titolo: stop-slop, togliere da un testo i segni della scrittura AI
descrizione: Rileggere un testo scritto con Claude ed eliminare le formule ricorrenti che lo fanno riconoscere.
lingua: it
gruppo: prima di consegnare
ordine: 3
tempo: 10 min
serve: un testo scritto con Claude
stato: pubblicato
---

I testi scritti da un modello hanno abitudini riconoscibili: frasi di riscaldamento, contrapposizioni a effetto, elenchi di tre, chiusure che sembrano slogan. stop-slop le elenca e chiede a Claude di toglierle. È una skill di Hardik Pandya, con licenza MIT, e la uso su tutti i testi di questo sito.

## Cosa fa

- **Taglia** le frasi che annunciano quello che sta per arrivare.
- **Riscrive in modo diretto** le contrapposizioni costruite per effetto.
- **Rimette un soggetto umano** dove un oggetto compie azioni da persona.
- **Varia il ritmo**, quando le frasi hanno tutte la stessa lunghezza.
- **Dà un punteggio** su cinque aspetti, e sotto 35 su 50 chiede di riscrivere.

## Quando la lancio

Su ogni testo che leggerà qualcun altro, prima di pubblicarlo: le pagine di un sito, un profilo professionale, le notifiche di un'app.

## Installarla

Il file è nel [repository di Hardik Pandya](https://github.com/hardikpandya/stop-slop). In Claude Code puoi scrivere:

```text
Installa come skill personale la skill da questo indirizzo:
https://github.com/hardikpandya/stop-slop
Prima di installarla mostrami il contenuto dei file.
```

La skill è pensata per l'inglese. Per l'italiano ho aggiunto regole mie nelle istruzioni di Claude, e queste sono quelle che servono più spesso:

```text
Quando scrivi un testo in italiano:
- un fatto per frase, senza la coda che precisa l'ovvio;
- niente «non X, ma Y»;
- niente titolo seguito da uno slogan;
- niente tre frasi corte di fila;
- niente aggettivi su di me o sul mio lavoro;
- non inventare dati o motivi: se mancano, chiedimeli.
```

> [!errore]
> **Usarla al posto della rilettura.** Un testo senza formule può comunque dire cose sbagliate o che non diresti. La skill sistema la forma, il contenuto lo controlli tu.

## Il mio caso

Il 14/12/2026 ho riscritto a mano cinque frasi di questo sito, perché mi suonavano scritte da un'AI e non riuscivo a spiegare il motivo. Claude ha confrontato le due versioni e ne ha ricavato le regole, che ora sono nella sua memoria. Se anche tu fai fatica a descrivere il tuo tono, qualche frase riscritta lo spiega meglio di una definizione.

> [!esercizio]
> Prendi un testo che hai scritto con Claude nell'ultima settimana e riscrivi a mano cinque frasi come le diresti tu. Dai a Claude le due versioni, chiedi quali regole ne ricava e salvale nelle tue istruzioni.

> [!verifica]
> - [ ] Hai passato stop-slop su un testo e letto che cosa ha cambiato.
> - [ ] Hai annullato almeno una modifica che non ti somigliava, o sai dire perché vanno bene tutte.
> - [ ] Le tue regole di scrittura sono nelle istruzioni di Claude.
