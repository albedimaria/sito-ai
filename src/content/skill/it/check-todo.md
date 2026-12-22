---
# BOZZA del 22/12/2026 dai file delle skill di Alberto, dai commit e dal vault, scritta senza intervista: il testo va riletto.
titolo: check-todo, leggere le cose da fare di un progetto condiviso
descrizione: Leggere da GitHub l'elenco delle cose da fare di un progetto, comprese quelle aggiunte da chi ci lavora con te.
lingua: it
gruppo: la routine
ordine: 2
tempo: 5 min
serve: un progetto su GitHub
stato: pubblicato
---

Nei progetti che seguo con altre persone le richieste stanno in un file, `TODO.md`, dentro il progetto stesso. check-todo lo legge e mi mostra le voci ancora aperte, senza che io debba aprire GitHub e cercare il file.

## Cosa fa

- **Legge la versione su GitHub**, che contiene anche quello che hanno scritto gli altri.
- **Mostra solo le voci aperte**, con le stesse sezioni del file.
- **Mette in evidenza le decisioni in attesa**, cioè le voci che aspettano una risposta.
- **Si ferma lì.** Non modifica il file e non comincia nessun lavoro: la voce da cui partire la scelgo io.

## Quando la lancio

All'inizio di una sessione su un progetto condiviso, o quando voglio sapere se ci sono richieste nuove.

## Installarla

> [!procedura]
> 1. Scarica [check-todo.zip](/scarica/check-todo.zip).
> 2. Apri lo zip nella cartella `~/.claude/skills/`, così che il file finisca in `~/.claude/skills/check-todo/SKILL.md`.
> 3. Apri una sessione nuova di Claude Code nella cartella del progetto e scrivi `/check-todo`, oppure `/check-todo` seguito dal nome del repository.

Per leggere da GitHub la skill usa `gh`, il programma ufficiale da riga di comando. Se non lo hai, chiedi a Claude Code di installarlo e di guidarti nell'accesso.

> [!errore]
> **Chiedere a Claude di fare tutto l'elenco.** Le voci hanno pesi diversi, e alcune aspettano una decisione che spetta a te. Scegline una, chiudila e passa alla successiva.

## Il mio caso

Bijoux è un progetto condiviso. Le richieste per rifare l'aspetto del sito sono arrivate in un `TODO.md`, divise in sezioni: lo sfondo nero, le locandine più grandi, il logo leggibile. In fondo c'erano le scelte da prendere insieme, come l'intensità della luce dietro la locandina. Ho creato check-todo per leggere elenchi di questo tipo.

> [!esercizio]
> Crea un file `TODO.md` in un tuo progetto su GitHub, con due sezioni e almeno cinque voci nel formato `- [ ] testo`. Spuntane una scrivendo `- [x]`, pubblica il file e lancia `/check-todo`.

> [!verifica]
> - [ ] Le voci aperte compaiono con le sezioni del file.
> - [ ] La voce spuntata non compare.
> - [ ] Il file è rimasto com'era.
