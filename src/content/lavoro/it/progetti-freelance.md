---
# BOZZA del 24/12/2026, lezione 4 del blocco «clienti freelance», dalla scaletta approvata da Alberto lo stesso giorno: il testo va riletto. Connettore di Upwork verificato il 24/12/2026 sulle pagine di Upwork e di Claude; non provato. «Il mio caso» manca: serve un fatto da Alberto.
titolo: Trovare i progetti adatti
descrizione: Scegliere pochi progetti a cui rispondere, con filtri su budget, concorrenza, pagamento verificato e recensioni del cliente, e con il motivo di ogni esclusione.
lingua: it
ordine: 16
gruppo: Trovare clienti da freelance
tempo: 45 min
serve: un profilo approvato su una piattaforma e il file servizi.md
stato: pubblicato
---

Ogni proposta richiede tempo e su alcune piattaforme anche un pagamento. Conviene rispondere a pochi progetti scelti bene. In questa lezione fissi i criteri una volta e Claude li applica, spiegando che cosa ha scartato.

## I criteri

| criterio | che cosa guardare | quando scartare |
|---|---|---|
| consegna | il cliente chiede qualcosa che è nella tua scheda | il lavoro è un altro |
| budget | la cifra indicata, al netto della commissione | resta sotto il tuo prezzo minimo |
| concorrenza | quante proposte ha già ricevuto e da quanto è pubblicato | molte proposte e pubblicazione vecchia |
| pagamento | il metodo di pagamento è verificato | non lo è e il cliente non ha uno storico |
| storico | lavori assegnati, spesa, recensioni lasciate ai freelance | recensioni negative ripetute sullo stesso problema |
| chiarezza | consegna, tempi e materiali sono descritti | mancano e il cliente non risponde |
| sicurezza | tutto resta sulla piattaforma | chiede denaro, documenti o un lavoro di prova gratuito |

Il numero di proposte che consideri eccessivo dipende dalla piattaforma: parti da una soglia, per esempio 30, e correggila dopo qualche settimana.

```text
Leggi servizi.md. Intervistami con una domanda per messaggio e scrivi i miei criteri
per scegliere i progetti: budget minimo, numero massimo di proposte, età massima
dell'annuncio, paesi e lingue, storico minimo del cliente, motivi di esclusione.
Salvali in servizi.md, nella sezione «Criteri».
```

## Su Upwork, con il connettore ufficiale

Upwork offre un connettore per Claude, gratuito e gestito da Upwork. Cerca i progetti, legge i dettagli e prepara le bozze delle proposte. Prima di ogni invio chiede conferma ([pagina ufficiale](https://www.upwork.com/ai/mcp)). Con il piano gratuito di Claude hai a disposizione un solo connettore, quindi questo occupa il posto degli altri.

> [!procedura]
> 1. Apri la [pagina di Upwork fra i connettori di Claude](https://claude.com/marketplace/connectors/upwork) e aggiungilo.
> 2. Accedi con il tuo account Upwork e leggi i permessi richiesti, che comprendono messaggi, contratti e guadagni.
> 3. Nelle impostazioni del connettore lascia la richiesta di conferma per le azioni che scrivono o inviano.
> 4. In una chat nuova, con `servizi.md` allegato, usa la richiesta qui sotto.

```text
Cerca su Upwork progetti adatti al servizio di servizi.md.
Applica i miei criteri e apri i dettagli solo dei 10 più vicini.
Consegnami al massimo 5 progetti con: titolo, budget, proposte ricevute,
data, pagamento verificato, storico del cliente, perché è adatto, dubbi, link.
Poi elenca gli esclusi con il motivo.
Se un dato non è disponibile, scrivilo. Non preparare e non inviare proposte.
```

Un risultato possibile, con dati inventati:

```text
1. Restyling menu per trattoria. Budget 350 $, 8 proposte, 1 giorno fa.
   Pagamento verificato, 6 lavori assegnati, valutazione media 4,9.
   Adatto: chiede PDF e file modificabile. Dubbio: non dice quanti piatti.
Esclusi 4: 2 sotto il budget minimo, 1 con pagamento non verificato,
1 chiede un menu di prova gratuito.
```

- **Che cosa fa Claude:** interroga Upwork attraverso il connettore, senza aprire le pagine nel browser.
- **Che cosa resta a te:** aprire ogni progetto della lista e scegliere.
- **Se non funziona:** quando Upwork rallenta o rifiuta le richieste hai raggiunto un limite. Fermati, restringi i criteri e riprova più tardi.

Upwork pone limiti anche alla conservazione dei risultati ottenuti dal connettore. Non copiare gli annunci in un tuo archivio: proposte, messaggi e contratti restano nel tuo account e Claude può rileggerli da lì.

> [!approfondimento] Ricerche a orari fissi
> Con un piano a pagamento puoi programmare la stessa ricerca, per esempio una volta al giorno: Upwork ammette le ricerche in sola lettura avviate da un'attività programmata. I controlli ripetuti ogni pochi minuti vanno evitati, perché consumano il limite giornaliero. Il metodo è nella lezione [Automatizzare la raccolta degli annunci](/it/lavoro/raccolta-automatica/). Lascia fuori dall'attività proposte e messaggi.

## Sulle altre piattaforme

Se la piattaforma non ha un connettore ufficiale, la ricerca la fai tu con i filtri del sito e gli avvisi via email. Quando trovi un progetto che ti interessa, porta a Claude solo quello.

```text
Valuta questo progetto con i criteri di servizi.md.
Richiesta del cliente: [riassunto o testo]
Budget: [cifra] · Proposte ricevute: [numero] · Pubblicato: [data]
Cliente: [pagamento verificato, lavori assegnati, valutazione]
Dimmi: adatto o no, il motivo in due righe, i dubbi, quanto mi resta
dopo la commissione del [percentuale].
```

- **Che cosa consegna:** «Adatto con riserva. Su 200 € ne restano 160 e il compenso minimo che hai indicato è 240. Ha senso solo se il cliente accetta la fascia Essenziale a 300 €».
- **Che cosa resta a te:** cercare, copiare i dati e decidere.
- **Se non funziona:** se il giudizio è sempre positivo, chiedi prima le ragioni per rinunciare e solo dopo il verdetto.

> [!errore]
> **Il progetto che chiede di uscire dalla piattaforma.** Un cliente che vuole spostare subito messaggi o pagamenti altrove ti toglie le tutele e può farti violare le regole. Resta sulla piattaforma e segnala le richieste sospette.

> [!errore]
> **La lista allungata per abitudine.** Se nessun progetto rispetta i criteri, la risposta corretta è una lista vuota. Scrivilo nella richiesta: «Se nessuno va bene, non proporne».

> [!esercizio]
> Scegli tre progetti.
> - Scrivi i criteri e applicali tu a cinque progetti.
> - Fai valutare gli stessi cinque a Claude e confronta i giudizi.
> - Dove non siete d'accordo, correggi il criterio.

> [!verifica]
> - [ ] Ogni progetto scelto resta sopra il prezzo minimo dopo la commissione.
> - [ ] Per ogni esclusione c'è un motivo.
> - [ ] Hai aperto tu i progetti scelti.
> - [ ] Nessuno strumento non ammesso ha letto le pagine della piattaforma.

Il passo successivo è [Scrivere la proposta a un cliente](/it/lavoro/proposta-freelance/).
