---
# BOZZA scritta da Claude il 05/12/2026 su carta bianca di Alberto, dalla documentazione ufficiale: va riletta online.
titolo: Claude e i fogli Excel
descrizione: Caricare un foglio Excel in chat per capirlo, trovare gli errori e scrivere le formule, e con un piano a pagamento lavorare con Claude direttamente dentro Excel.
lingua: it
gradino: affidare
ordine: 13
tempo: 30 min
serve: la lezione Prima di iniziare; per Claude dentro Excel, un piano a pagamento e Microsoft 365
stato: pubblicato
---

Un foglio Excel che hai ricevuto o che hai costruito anni fa si capisce in pochi minuti se lo dai a Claude, che può spiegarti da dove viene ogni numero, trovare le formule sbagliate e scriverti quelle nuove, purché tu gli chieda di citare le celle e di rifare i conti, perché un foglio sbagliato sembra giusto finché nessuno ricontrolla.

## Due modi di lavorare

| | in chat su claude.ai | dentro Excel |
|---|---|---|
| piano | tutti, anche il gratuito | Pro, Max, Team, Enterprise |
| come | carichi il file nella chat | Claude sta in un pannello accanto al foglio |
| le modifiche | Claude ti dà un file nuovo, il tuo resta com'era | Claude cambia le celle del file aperto |
| per cosa | capire un file, trovare errori, preparare un riepilogo | lavorare sul file mentre lo usi |

## Prima di iniziare

Per caricare un file Excel in chat serve la funzione che permette a Claude di leggere e creare file, accesa di default su tutti i piani: è la stessa impostazione della lezione Prima di iniziare, l'esecuzione del codice e la creazione di file. Il limite è di 30 MB per file ([Help Center](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)).

## La skill e il file di prova

La skill **foglio** fa lavorare Claude con metodo: prima descrive il file, poi risponde citando le celle, rifà i conti in un secondo modo e propone le modifiche prima di farle.

> [!procedura]
> 1. Scarica [foglio.zip](/scarica/foglio.zip) e caricalo come nella lezione Prima di iniziare.
> 2. Scarica [vendite-esempio.xlsx](/esempi/vendite-esempio.xlsx), un file con le vendite inventate di una cartoleria da gennaio a marzo.
> 3. In una chat nuova carica il file e incolla il prompt qui sotto.

## Il prompt

```text
Usa la skill foglio.
Ti ho caricato [nome del file].
Mi serve per: [capire il file / trovare errori / un riepilogo per qualcuno / una formula].
Il mio Excel è in [italiano / inglese].
Prima descrivimi il file, poi controlla che i totali tornino e dimmi quali celle hai controllato.
```

Nel file di prova ho messo due errori, uno nei totali e uno in una formula, e con questo prompt Claude dovrebbe trovarli entrambi indicando le celle.

> [!errore]
> In Excel italiano le funzioni hanno nomi italiani e gli argomenti si separano con il punto e virgola, quindi una formula scritta in inglese, come `=SUMIF(C2:C43,"Carta",G2:G43)`, dà errore e va scritta `=SOMMA.SE(C2:C43;"Carta";G2:G43)`. Per questo il prompt chiede la lingua del tuo Excel.

## Cosa non caricare

Un foglio con dati di clienti, stipendi o dati sanitari passa da un servizio esterno, quindi prima di caricarlo togli le colonne che non servono o sostituisci i nomi con dei codici. Un file che arriva da fuori può anche contenere istruzioni nascoste nelle celle, e la skill dice a Claude di segnalarle invece di seguirle.

> [!approfondimento] Con un piano a pagamento: Claude dentro Excel
> Con Pro, Max, Team o Enterprise puoi installare **Claude for Microsoft 365**, il componente aggiuntivo che porta Claude in Excel, Word e PowerPoint. Si installa da [Microsoft AppSource](https://marketplace.microsoft.com/en-us/product/office/WA200010725) con **Get it now**, poi in Excel lo attivi tra i componenti aggiuntivi (**Home > Add-ins** su Windows, **Tools > Add-ins** su Mac) e accedi con il tuo account Claude. Funziona su Excel per il web, su Excel per Windows con Microsoft 365 e su Excel per Mac, mentre non funziona su Excel 2016 e 2019 né su iPad e Android.
>
> Dentro Excel Claude risponde con citazioni che portano alla cella, spiega da dove viene un numero, trova la causa di errori come `#RIF!` e `#DIV/0!`, cambia un valore lasciando ricalcolare le formule, lavora su più fogli, ordina e filtra, modifica le tabelle pivot e crea menu a tendina. Avvisa prima di sovrascrivere dei dati. Non gestisce le macro, il VBA e le tabelle dati. Le skill che hai attivato su claude.ai funzionano anche lì, e con **/** nel pannello ne scegli una.
>
> La cronologia delle conversazioni resta salvata nel browser, legata al file, e non passa da un computer all'altro. Anthropic stessa sconsiglia di usarlo senza ricontrollare per i documenti finali da consegnare e per i conti che devono essere certificati ([documentazione](https://claude.com/docs/office-agents/excel)).

> [!esercizio]
> Prendi un foglio Excel che usi nel tuo lavoro, o una copia senza dati personali, e fallo leggere a Claude con la skill foglio.
> - Chiedi prima la mappa del file e controlla che corrisponda a come lo usi tu.
> - Fagli cercare gli errori e controlla ogni cella che ti indica.
> - Chiedi una formula che ti manca da tempo e provala nel tuo Excel prima di tenerla.

> [!verifica]
> - [ ] Claude ha descritto il file prima di rispondere.
> - [ ] Ogni numero nella risposta ha accanto la sua cella.
> - [ ] Sul file di prova Claude ha trovato i due errori.
> - [ ] Le formule che ti ha dato funzionano nel tuo Excel.
