---
# BOZZA scritta da Claude il 05/12/2026 dal metodo frontend di Alberto: va riletta.
titolo: Componenti già pronti
descrizione: Far installare a Claude Code i componenti e le animazioni che esistono già, invece di farli scrivere da zero, e adattarli alla direzione scelta.
lingua: it
ordine: 4
tempo: 40 min
serve: Claude Code con un piano a pagamento e la lezione Due o tre direzioni, con DIREZIONE.md pronto
stato: pubblicato
---

Se chiedi a Claude un menu o un modale, lo scrive da zero, e un componente scritto da zero ha quasi sempre i problemi che chi l'ha già fatto ha risolto anni fa, con la tastiera, sul telefono o per chi usa uno screen reader, quindi la regola è far cercare a Claude il componente già pronto, installarlo e adattarlo alla tua direzione.

## Dove si trovano

- **shadcn/ui** è la raccolta più usata di componenti per i siti fatti con React: menu, modali, form, tabelle, schede, che si installano nel tuo progetto come file tuoi, da modificare. Dal luglio 2026 la base predefinita è Base UI ([changelog](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default)).
- **I registry compatibili** aggiungono blocchi già composti, sezioni animate o componenti per tabelle e grafici, e si installano allo stesso modo.
- **GSAP** e **Motion** servono per le animazioni che vanno oltre una transizione semplice, come gli elementi che entrano mentre scorri la pagina.

Per tutto il resto, un carosello, un calendario o un editor di testo, prima di scriverlo conviene chiedere a Claude di cercare online la libreria migliore di oggi, perché quelle che conosce possono essere vecchie.

## Collegare shadcn a Claude Code

Con il server MCP di shadcn, Claude Code può cercare nei registry e installare i componenti da solo.

> [!procedura]
> 1. Apri la cartella del progetto in Claude Code.
> 2. Scrivi: «Collega il server MCP di shadcn a questo progetto, seguendo la guida ufficiale ui.shadcn.com/docs/mcp».
> 3. Apri una sessione nuova e controlla che shadcn compaia tra i server collegati.

Il comando che Claude userà è `npx shadcn@latest mcp init --client claude` ([guida](https://ui.shadcn.com/docs/mcp)).

## La skill componenti

La skill **componenti** fa cercare a Claude il componente già pronto prima di scriverlo, ti mostra cosa installerà e da dove, e lo adatta ai valori di `DIREZIONE.md`.

> [!procedura]
> 1. Installa [il file della skill](/scarica/componenti/SKILL.md) in Claude Code come nella lezione Il primo progetto nella scheda Code.
> 2. Tieni `DIREZIONE.md` nella cartella del progetto.
> 3. Chiedi i pezzi dell'interfaccia uno per uno, con il prompt qui sotto.

```text
Usa la skill componenti.
Mi serve [il pezzo: un menu che su telefono si apre a tendina, un form di contatto, una galleria].
Cerca prima se esiste già pronto, dimmi cosa installi e da dove, poi adattalo a DIREZIONE.md.
```

> [!errore]
> Un componente installato e lasciato com'è ha l'aspetto della libreria, cioè di mille altri siti, quindi va sempre adattato: i colori, i font e gli angoli si impostano una volta nel tema del progetto, prendendoli da `DIREZIONE.md`.

> [!esercizio]
> Nel tuo progetto scegli un pezzo dell'interfaccia che Claude avrebbe scritto da zero, come un menu, un modulo o una finestra che si apre, e fallo installare già pronto con la skill componenti.
> - Chiedi a Claude da quale libreria viene e perché ha scelto quella.
> - Controlla che usi i colori e i font di `DIREZIONE.md`.
> - Provalo con la tastiera e sul telefono prima di tenerlo.

> [!verifica]
> - [ ] Per ogni pezzo dell'interfaccia sai da quale libreria viene, o perché è stato scritto da zero.
> - [ ] I componenti usano i colori e i font di `DIREZIONE.md`.
> - [ ] Il menu e i modali funzionano con la tastiera e sul telefono.
> - [ ] Nel progetto non ci sono due librerie che fanno la stessa cosa.
