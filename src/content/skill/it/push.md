---
# BOZZA del 22/12/2026 dai file delle skill di Alberto, dai commit e dal vault, scritta senza intervista: il testo va riletto.
titolo: push, salvare il lavoro su GitHub con un comando
descrizione: Salvare e caricare su GitHub le modifiche del giorno, con il messaggio scritto da Claude e un controllo sui segreti.
lingua: it
gruppo: la routine
ordine: 3
tempo: 5 min
serve: un progetto su GitHub
stato: pubblicato
---

Lavoro spesso su tre o quattro chat nello stesso giorno, e in ognuna il lavoro va salvato su GitHub. push evita di dettare sempre le stesse istruzioni: scrivo `/push` e Claude fa il resto.

Due parole per chi comincia: un **commit** è una versione salvata del progetto con un messaggio che la descrive, e il **push** la carica su GitHub.

## Cosa fa

1. **Cerca i segreti.** Se fra le modifiche trova una chiave o una password si ferma, perché un segreto caricato su GitHub va considerato perso e va cambiato.
2. **Legge le modifiche** e scrive il messaggio, nella lingua e nello stile di quelli precedenti.
3. **Carica tutto** con un push solo.
4. **Riporta in tre righe** che cosa ha salvato, dove, e se il push fa partire la pubblicazione di un sito.

Si ferma a chiedere in pochi casi: un possibile segreto, un ramo diverso da quello previsto, un push che pubblica un sito, modifiche di lavori scollegati fra loro.

## Quando la lancio

Alla fine di un pezzo di lavoro che funziona, e comunque prima di chiudere la giornata.

## Installarla

> [!procedura]
> 1. Scarica [push.zip](/scarica/push.zip).
> 2. Apri lo zip nella cartella `~/.claude/skills/`, così che il file finisca in `~/.claude/skills/push/SKILL.md`.
> 3. Apri una sessione nuova di Claude Code nella cartella del progetto e scrivi `/push` quando hai qualcosa da salvare.

> [!errore]
> **Il file con le chiavi dentro il progetto.** Le chiavi vanno in un file `.env`, e il file `.gitignore` deve contenere la riga `.env` prima del primo commit. Il controllo della skill riconosce i formati più comuni e può non vederne altri.

## Il mio caso

Su filoconduttore più chat lavorano nella stessa cartella, e una può cambiare il ramo mentre l'altra sta per salvare. Per questo la skill controlla su quale ramo si trova prima di ogni commit, e se è diverso dal previsto lo dice e aspetta.

> [!esercizio]
> Fai una piccola modifica a un tuo progetto su GitHub e lancia `/push --no-push`, che salva senza caricare. Leggi il messaggio che ha scritto Claude, chiedi di cambiarlo se non descrive la modifica, poi carica con `/push`.

> [!verifica]
> - [ ] Il messaggio del commit dice che cosa è cambiato.
> - [ ] Il file `.env` non compare fra i file caricati.
> - [ ] Su GitHub vedi l'ultima versione.
