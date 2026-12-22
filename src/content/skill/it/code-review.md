---
# BOZZA del 22/12/2026 dai file delle skill di Alberto, dai commit e dal vault, scritta senza intervista: il testo va riletto.
titolo: code-review, far rileggere le modifiche prima di dire finito
descrizione: Cercare gli errori nelle ultime modifiche al codice con il comando /code-review di Claude Code.
lingua: it
gruppo: prima di consegnare
ordine: 2
tempo: 10 min
serve: un progetto in Claude Code
stato: pubblicato
---

Chi ha appena scritto qualcosa rilegge quello che voleva scrivere, e vale anche per Claude. `/code-review` riprende le ultime modifiche e le controlla cercando errori di funzionamento. È già dentro Claude Code e non c'è niente da installare.

## Cosa fa

- **Guarda le modifiche**, cioè la differenza fra il codice di adesso e quello salvato prima.
- **Elenca i problemi** con il file, la riga e il caso in cui l'errore si presenta.
- **Li corregge se lo chiedi**, con `/code-review --fix`.

Dopo il comando si può indicare quanto deve essere approfondita, da `low` a `max`. Il livello `ultra` lavora nel cloud e oltre le prove gratuite si paga a parte, quindi conviene leggere prima la [documentazione dei comandi](https://code.claude.com/docs/en/commands), consultata il 22/12/2026.

## Quando la lancio

Alla fine di un lavoro, quando la pass bar passa e prima di dire che è finito. La pass bar controlla quello che avevo previsto, la review trova anche quello a cui non avevo pensato. Per la messa online c'è poi [ship-check](/it/skill/ship-check/), che guarda il progetto intero.

## Usarla

> [!procedura]
> 1. Apri la sessione di Claude Code in cui hai fatto le modifiche.
> 2. Scrivi `/code-review`.
> 3. Per ogni problema chiedi: «In quale caso succede? Mostramelo».
> 4. Fai correggere quelli confermati e rifai i controlli della pass bar.

> [!errore]
> **Correggere tutto senza leggere.** Una segnalazione può essere sbagliata, e la sua correzione può rompere una parte che funzionava. Chiedi il caso concreto prima di accettarla.

## Il mio caso

Il giorno in cui è nato Bijoux, dopo la prima costruzione, la code review ha trovato diversi errori. Una mail non riuscita per un utente bloccava anche quelle degli altri, e una lettura degli orari poteva riusare i dati di quella precedente. Sono stati corretti in un unico commit, il 20/11/2026.

> [!esercizio]
> Lancia `/code-review` sull'ultimo lavoro fatto in Claude Code. Scegli la segnalazione che capisci meno e fatti mostrare il caso in cui l'errore succede, con parole semplici.

> [!verifica]
> - [ ] Hai letto tutte le segnalazioni prima di far correggere qualcosa.
> - [ ] Di ogni correzione sai dire quale errore evitava.
> - [ ] Dopo le correzioni la pass bar passa ancora.
