---
# BOZZA del 22/12/2026 dai file delle skill di Alberto, dai commit e dal vault, scritta senza intervista: il testo va riletto.
titolo: frontend-radar, cercare le librerie prima di scrivere l'interfaccia
descrizione: Cercare le librerie e le funzioni del browser adatte a un progetto e ricevere una lista breve, con il motivo di ogni scelta.
lingua: it
gruppo: prima di iniziare
ordine: 3
tempo: 10 min
serve: un progetto con interfaccia in Claude Code
stato: pubblicato
---

Gli strumenti per costruire interfacce cambiano in fretta, e un modello conosce solo quelli che esistevano quando è stato addestrato. Ho creato frontend-radar per trovare le librerie di cui non conoscevo l'esistenza, prima di scrivere da zero quello che fanno già.

## Cosa fa

- **Legge le tecnologie del progetto**, perché una libreria per React è inutile in un progetto che non lo usa.
- **Cerca sul web** per categorie: animazioni, scorrimento, effetti sul testo, componenti, funzioni native del browser e progetti in crescita.
- **Scarta** quello che è abbandonato, pesa troppo o ripete una cosa già installata.
- **Consegna al massimo dieci voci**, ognuna con che cosa fa, quanto pesa e se è stabile.
- **Salva il report** e lo riusa per 30 giorni, così la ricerca completa si paga una volta al mese.

La skill propone e basta. Installo io quello che scelgo.

## Quando la lancio

All'inizio di un sito, di un'app o di una dashboard, prima di scrivere il primo componente. Sulle correzioni di un progetto già avviato non serve.

## Installarla

> [!procedura]
> 1. Scarica [frontend-radar.zip](/scarica/frontend-radar.zip).
> 2. Apri lo zip nella cartella `~/.claude/skills/`, così che il file finisca in `~/.claude/skills/frontend-radar/SKILL.md`.
> 3. Apri una sessione nuova di Claude Code nella cartella del progetto e scrivi `/frontend-radar`.

> [!errore]
> **Installare tutta la lista.** Ogni libreria aggiunge peso alla pagina e qualcosa da aggiornare. Scegli solo quelle che risolvono un problema che il progetto ha oggi.

## Il mio caso

Il 14/11/2026 ho lanciato frontend-radar prima di rifare il mio portfolio. Il risultato è stato di non installare niente: per i pannelli che si aprono e per i lettori audio bastavano le funzioni native del browser.

> [!esercizio]
> Lancia frontend-radar su un progetto con interfaccia, anche piccolo. Per ogni voce della lista scrivi accanto quale parte del progetto la userebbe, e cancella quelle senza risposta.

> [!verifica]
> - [ ] La lista ha al massimo dieci voci e tutte funzionano con le tecnologie del progetto.
> - [ ] Per ogni libreria scelta sai dire che cosa sostituisce.
> - [ ] Il report è salvato in un file, con la data.
