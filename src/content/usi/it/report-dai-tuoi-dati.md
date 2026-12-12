---
# BOZZA scritta da Claude il 12/12/2026 per la settimana 3 del corso «Claude sul tuo lavoro in cinque settimane» (PERCORSI.md): il testo va riletto e approvato da Alberto.
titolo: Un report dai tuoi dati
descrizione: Dare a Claude un foglio Excel o l'export di una piattaforma, farsi preparare un report con i numeri ricontrollati e una pagina da mandare, e trasformarlo in una skill per rifarlo uguale il mese dopo.
lingua: it
ordine: 5
tempo: 30 min
serve: la lezione Claude e i fogli Excel
stato: pubblicato
---

Quasi ogni lavoro produce dei dati, come le vendite del mese, le spese, le ore o i risultati delle campagne, e quasi sempre finiscono in un foglio Excel o in un file CSV che qualcuno deve trasformare in un riepilogo da mandare. Claude lo prepara in pochi minuti se gli dai il file, gli dici chi legge il report e gli fai rifare i conti in un secondo modo, e la volta dopo basta una skill per avere lo stesso report con i dati nuovi.

## I dati da dare a Claude

Va bene un foglio Excel oppure l'export in CSV che quasi ogni piattaforma offre, dal gestionale delle vendite al conto in banca fino agli strumenti per la pubblicità, di solito con un bottone **Esporta** o **Scarica** nella pagina dei report. Prima di caricarlo togli le colonne con nomi, mail e dati che a Claude non servono, come nella lezione [Claude e i fogli Excel](/it/lezioni/excel/).

Se non hai un file tuo sotto mano, usa [vendite-esempio.xlsx](/esempi/vendite-esempio.xlsx), le vendite inventate di una cartoleria da gennaio a marzo.

## Il primo report

La skill **foglio** della lezione su Excel fa già metà del lavoro, perché descrive il file prima di rispondere, cita le celle e ricontrolla i totali. Al prompt aggiungi chi legge il report e cosa deve capire, e chiedi il risultato come artifact, così lo mandi con un link o lo scarichi in PDF come nella lezione [Gli artifacts, da mandare con un link](/it/lezioni/artifacts/).

> [!procedura]
> 1. Se non l'hai già fatto, installa la skill foglio dalla lezione [Claude e i fogli Excel](/it/lezioni/excel/).
> 2. In una chat nuova carica il file e incolla il prompt qui sotto, completato.
> 3. Controlla la mappa del file che Claude ti propone e correggila prima di andare avanti.
> 4. Apri il report, verifica tre numeri a caso sul file originale e chiedi le correzioni nella stessa chat.

```text
Usa la skill foglio.
Ti ho caricato [nome del file], con [cosa contiene] di [periodo].
Mi serve un report per [chi lo legge], che deve capire [cosa: andamento, confronto con il mese prima, voci più alte].
Fammi una pagina sola come artifact, con tre o quattro numeri in alto, un grafico e una tabella, e accanto a ogni numero la cella o le righe da cui viene.
Prima di costruirla ricalcola i totali in un secondo modo e dimmi se tornano.
```

> [!errore]
> **Il grafico giusto sui numeri sbagliati.** Un report ben impaginato convince anche quando un totale è sbagliato, quindi i numeri si controllano sul file prima di guardare la grafica, e ogni numero senza la cella accanto va chiesto di nuovo.

> [!errore]
> **Il periodo sbagliato.** Molti export contengono più di quello che si vede, come i giorni del mese dopo o le righe annullate, e Claude li somma se non gli dici quale periodo e quali righe contano.

## Lo stesso report il mese dopo

Quando il report va bene, chiedi a Claude di trasformare la chat in una skill, come nella lezione [Una skill per il lavoro che rifai sempre uguale](/it/lezioni/creare-una-skill/), con dentro chi legge il report, le colonne da usare, i controlli sui totali e com'è fatta la pagina. Il mese dopo apri una chat, carichi il file nuovo e scrivi soltanto il nome della skill e il periodo.

```text
Da questa chat crea una skill che si chiama report-mensile.
Deve contenere: chi legge il report, le colonne del file che usiamo, i controlli sui totali e com'è fatta la pagina.
Alla fine deve confrontare i numeri con il mese prima, se carico anche quel file.
```

> [!esercizio]
> Prepara il report di un mese con un file del tuo lavoro, o con il file di prova.
> - Fai descrivere il file a Claude e correggi la mappa.
> - Fatti costruire la pagina come artifact e controlla tre numeri sul file.
> - Trasforma la chat in una skill e provala con un altro mese.

> [!verifica]
> - [ ] Claude ha descritto il file e ricalcolato i totali prima di costruire il report.
> - [ ] Ogni numero del report ha accanto la cella o le righe da cui viene, e tre li hai controllati tu.
> - [ ] Il report si apre con un link o si scarica in PDF.
> - [ ] Hai una skill che rifà il report con un file nuovo.
