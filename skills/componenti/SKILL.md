---
name: componenti
description: Prima di scrivere un componente o un'animazione da zero, cerca quello già pronto (registry shadcn e registry compatibili, librerie di animazione come GSAP o Motion, librerie specializzate), lo installa e lo adatta alla direzione del progetto (DIREZIONE.md). Usala in Claude Code quando si costruisce l'interfaccia di un sito o di un'app, quando serve un menu, un modale, un form, una tabella, un carosello, un'animazione allo scorrimento, o quando qualcuno chiede «fammi questo componente».
---

# Componenti

Un menu, un modale o un carosello scritti da zero hanno quasi sempre problemi che chi li ha già fatti ha risolto: la tastiera, il telefono, l'accessibilità, i casi strani. Quindi prima si installa, poi si scrive.

## 1. Prima di cominciare

Leggi `DIREZIONE.md` e `refs/NOTES.md` se ci sono: i componenti installati vanno adattati a quei valori. Controlla anche cosa usa già il progetto (`package.json`, `components.json`), per non aggiungere una seconda libreria che fa la stessa cosa.

## 2. Per ogni pezzo dell'interfaccia

1. **Cerca nel registry shadcn**, con il server MCP di shadcn se è collegato, oppure con la CLI. Se il progetto non ha ancora shadcn, proponi di inizializzarlo; dal luglio 2026 la base predefinita è Base UI.
2. **Se non c'è, cerca nei registry compatibili** (per esempio blocchi animati o componenti per dati densi) e nelle librerie specializzate: una ricerca sul web del tipo «migliore libreria per <cosa> 2026» prima di decidere, perché quelle che conosci possono essere vecchie.
3. **Per l'animazione** che va oltre una transizione CSS semplice usa GSAP, o Motion nei progetti React.
4. **Scrivere da zero è l'eccezione**: se lo fai, scrivi in una riga perché nessuna libreria andava bene.

Prima di installare, mostra alla persona cosa installerai, da dove e perché, in un elenco breve, e aspetta il «sì».

## 3. Adattare

Un componente installato e lasciato com'è ha l'aspetto della libreria, cioè di mille altri siti. Adattalo alla direzione:

- colori, font, raggio degli angoli e spaziature da `DIREZIONE.md`, impostati una volta nel tema e non componente per componente;
- niente default vietati da `DIREZIONE.md`;
- controlla il risultato su uno screenshot, non solo nel codice.

## 4. Consegna

Per ogni componente: da dove viene, cosa hai cambiato e dove si vede. Se hai aggiunto dipendenze, elencale.

## Regole

- Installa solo da fonti note (il registry ufficiale, librerie con molti utenti e manutenzione recente). Un pacchetto sconosciuto si segnala alla persona prima di installarlo.
- Non installare due librerie che fanno la stessa cosa.
- Le modifiche si fanno a piccoli passi, con un controllo dopo ognuno.
