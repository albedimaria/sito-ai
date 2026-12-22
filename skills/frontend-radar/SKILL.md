---
name: frontend-radar
description: Cerca le librerie e le funzioni native del browser utili a un progetto con interfaccia, prima di scrivere i componenti, e consegna una lista breve filtrata sulle tecnologie del progetto. Tiene un report che riusa per 30 giorni. Usala all'inizio di un sito, di un'app o di una dashboard, o quando la persona scrive /frontend-radar. Non serve per correzioni su un progetto già avviato.
---

# frontend-radar

Le librerie per le interfacce cambiano più in fretta di quello che un modello conosce. Questa skill cerca cosa esiste oggi e propone solo quello che serve al progetto.

## 1. Il report esistente

Cerca `frontend-ecosystem.md` nella cartella delle note della persona, oppure in `docs/` del progetto.

- Ha meno di 30 giorni: riusalo, con una sola ricerca sulle novità del mese.
- Manca o è più vecchio: passa al punto 2.

## 2. La ricerca

Leggi prima le tecnologie del progetto (`package.json` o la SPEC). Poi fai al massimo otto ricerche sul web, con l'anno corrente, su queste categorie:

- animazione;
- scorrimento della pagina;
- effetti su testo, cursore e passaggio del mouse;
- componenti: notifiche, menu, pannelli, caroselli, form;
- funzioni native del browser che sostituiscono una libreria;
- progetti in crescita su GitHub.

Per le candidate serie controlla la documentazione ufficiale.

## 3. Il filtro

Scarta quello che:

- non funziona con le tecnologie del progetto;
- non riceve aggiornamenti da più di un anno;
- pesa troppo rispetto a quello che fa;
- ripete una cosa già installata o già presente nel browser.

## 4. La consegna

- In chat, al massimo dieci voci: che cosa fa, perché conviene rispetto a scriverla da zero, stato del progetto, peso, stabile o beta. Se non serve niente di nuovo, dillo.
- Nel file `frontend-ecosystem.md`, la data e la lista completa per categoria.

Proponi e basta: installa solo dopo il sì della persona.
