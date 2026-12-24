---
# BOZZA del 24/12/2026, lezione 6 del blocco «clienti freelance», dalla scaletta approvata da Alberto lo stesso giorno: il testo va riletto. Testi ed esempi scritti per questa lezione, inventati. «Il mio caso» manca: serve un fatto da Alberto.
titolo: Gestire il cliente, dalla trattativa al saldo
descrizione: Preparare con Claude le risposte alle obiezioni, il preventivo, la gestione delle richieste aggiuntive, i solleciti e la richiesta di una recensione.
lingua: it
ordine: 18
gruppo: Trovare clienti da freelance
tempo: 60 min
serve: il file servizi.md e una conversazione con un cliente, anche di prova
stato: pubblicato
---

Dopo la proposta cominciano i messaggi: una domanda sul prezzo, una richiesta in più, un pagamento che tarda. Claude ti aiuta a capire che cosa chiede il cliente e a rispondere con calma. Decisioni e invii restano a te.

Prima di incollare una conversazione togli i dati personali e i documenti riservati del cliente. Per contratti, fatture, interessi di mora e recupero dei crediti rivolgiti a un professionista.

## Prima di rispondere

Questa richiesta vale per qualsiasi messaggio delicato.

```text
Ti incollo il messaggio di un cliente e la scheda del servizio concordato.
Non scrivere ancora la risposta. Dimmi:
1. che cosa chiede in modo esplicito;
2. che cosa potrebbe intendere, segnando che è un'ipotesi;
3. che cosa è già stato concordato su questo punto;
4. le mie opzioni, con quello che costa ognuna in ore e in denaro.
Poi chiedimi quale scelgo.
```

- **Che cosa fa Claude:** confronta il messaggio con gli accordi e calcola il costo delle alternative.
- **Che cosa consegna:** le opzioni, prima del testo.
- **Che cosa resta a te:** la scelta.
- **Se non funziona:** se Claude ti dà sempre ragione, chiedi di spiegare la situazione dal punto di vista del cliente.

## Le obiezioni sul prezzo

| il cliente scrive | che cosa verificare | una risposta possibile |
|---|---|---|
| «È più di quanto pensavo» | il budget e la parte che gli serve | proporre una fascia più piccola |
| «Un altro mi chiede la metà» | se la consegna è la stessa | elencare che cosa comprende la tua |
| «Lo faccio con l'AI» | che cosa vuole ottenere da solo | offrire solo la parte che gli manca |
| «Mi fai uno sconto?» | che cosa può cambiare in cambio | ridurre il contenuto o allungare i tempi |

```text
Il cliente dice: [messaggio]. Ho scelto di [opzione].
Scrivi una risposta di massimo 90 parole: riconosci la sua richiesta,
spiega che cosa posso fare a quella cifra e che cosa resta fuori,
chiudi con una domanda semplice. Tono cordiale, nessuna pressione,
nessun giudizio su altri professionisti.
```

Per Marta, a un cliente con un budget di 300 €: «Grazie per avermi indicato il budget. Con 300 € posso consegnarle il menu impaginato e il PDF per la tipografia. Il file modificabile resta fuori e può aggiungerlo in seguito. Preferisce partire così?».

Il prezzo scende insieme al contenuto. Se accetti una cifra inferiore per lo stesso lavoro, il cliente non sa più qual è il prezzo corretto.

## Il preventivo

```text
Prepara un preventivo da questa conversazione: [testo]
Voci: descrizione, consegna, esclusioni, materiali che fornisce il cliente e data,
revisioni comprese, costo di ogni modifica aggiuntiva, tempi, prezzo,
scadenze di pagamento, validità dell'offerta.
Usa solo quello che è stato detto o che si trova in servizi.md.
Elenca a parte i punti non ancora concordati.
```

- **Che cosa consegna:** un documento Word o PDF e l'elenco dei punti aperti.
- **Che cosa resta a te:** chiarire i punti aperti, far controllare le condizioni a un professionista e usare il sistema di preventivi della piattaforma, quando c'è.
- **Se non funziona:** se inserisce clausole legali che non hai chiesto, falle togliere e portale a chi se ne occupa.

## Le richieste fuori accordo

Una richiesta in più può essere legittima e avere un costo. Il preventivo stabilisce che cosa è compreso.

```text
Confronta questa richiesta del cliente con il preventivo.
Dividi in: compreso, compreso come revisione, aggiuntivo.
Per la parte aggiuntiva stima le ore e il prezzo con il mio listino.
Scrivi un messaggio breve con due possibilità:
aggiungerla con prezzo e nuova data, oppure finire prima il lavoro concordato.
```

Un esempio inventato: «Volentieri. La versione in inglese non rientra nel preventivo: posso aggiungerla per 90 € e consegnare tutto il 20. In alternativa le mando il menu in italiano il 15, come previsto, e la traduzione impaginata la vediamo dopo. Quale preferisce?».

Se decidi di regalare una piccola modifica, scrivilo nel messaggio, così resta chiaro che era fuori dall'accordo.

## Il pagamento in ritardo

Sulle piattaforme con deposito controlla prima dell'inizio che la somma sia stata versata. Fuori dalle piattaforme concorda un acconto e una data per il saldo.

```text
La fattura [numero] di [importo] scadeva il [data]. Oggi è il [data].
Scrivi tre messaggi da usare a distanza di una settimana:
1. promemoria cortese, che presume una dimenticanza;
2. richiesta di una data precisa di pagamento;
3. messaggio formale con importo, scadenza e consegne sospese.
Niente minacce e niente riferimenti a leggi.
```

- **Che cosa resta a te:** verificare che il pagamento non sia arrivato e che la fattura sia corretta, poi inviare i messaggi a distanza di una settimana.
- **Se non funziona:** dopo il terzo messaggio passa all'assistenza della piattaforma o a un professionista.

## La recensione

Chiedila dopo la consegna approvata, quando il cliente ha potuto usare il lavoro.

```text
Scrivi una richiesta di recensione di quattro righe per [cliente].
Ricorda il lavoro consegnato e suggerisci due domande a cui può rispondere,
per esempio che problema aveva e che cosa è cambiato.
Non proporre il testo della recensione e non offrire niente in cambio.
```

Se il cliente ti dà il permesso, usa il lavoro nel portfolio e aggiorna `profilo.md`. Una recensione critica merita una risposta breve: riconosci il fatto, spiega che cosa hai corretto e fermati lì.

> [!errore]
> **La risposta scritta d'impulso.** Un messaggio scritto con irritazione resta nella conversazione. Fai preparare la bozza e rileggila dopo un'ora.

> [!errore]
> **L'accordo a voce.** Dopo una chiamata invia un riepilogo scritto con decisioni, prezzo e date, e chiedi conferma. Claude può prepararlo dai tuoi appunti.

> [!esercizio]
> Fai una prova prima di averne bisogno.
> - Chiedi a Claude di fare la parte di un cliente che trova il prezzo alto, con un messaggio per turno.
> - Prepara un preventivo dalla conversazione di prova.
> - Fai aggiungere al cliente una richiesta fuori accordo e rispondi con le due possibilità.

> [!verifica]
> - [ ] Ogni riduzione di prezzo toglie qualcosa dalla consegna.
> - [ ] Il preventivo contiene esclusioni, revisioni e scadenze di pagamento.
> - [ ] Le richieste aggiuntive hanno un prezzo e una data.
> - [ ] Nella chat non ci sono dati personali del cliente.
> - [ ] Hai riletto e inviato tu ogni messaggio.

Quando un lavoro finisce, confronta le ore previste con quelle impiegate e aggiorna il [prezzo del servizio](/it/lavoro/prezzo-freelance/).
