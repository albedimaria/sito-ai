---
# BOZZA del 07/12/2026 dalle skill ship-check e ai-check di Alberto, scritta senza intervista: il PM decide con Alberto se resta una lezione o diventa un approfondimento di «Verificare e mettere online».
titolo: Prima di dire che è pronto, le domande di produzione
descrizione: Quando un progetto lo useranno altre persone, oltre alla pass bar servono le risposte a poche domande, sui segreti, sui backup, su cosa succede se si ferma, su quanto costa con cento utenti, sui registri e, se c'è l'AI dentro, sui controlli delle risposte.
lingua: it
gradino: costruire
ordine: 31
tempo: 40 min
serve: la lezione Verificare e mettere online, e l'app desktop con un piano a pagamento
stato: pubblicato
---

Un sito personale con la pass bar verde si può mettere online e basta, mentre un'app che altre persone usano, con i loro dati, un accesso o un servizio a pagamento dietro, il giorno in cui qualcosa va storto ti chiede cose che la pass bar non guarda: dove sono finite le chiavi, se i dati si possono recuperare, chi se ne accorge se l'app si ferma. Le domande di questa lezione si fanno prima di dire che è pronto, e ogni risposta che manca diventa un compito o un rischio scritto, che decidi tu se accettare.

## Le domande

| domanda | cosa vuol dire | come si controlla |
|---|---|---|
| **Dove sono i segreti?** | chiavi e password stanno fuori dal codice e fuori da git | Claude cerca nei file e nella storia di git |
| **Se perdo i dati, li recupero?** | c'è un backup, automatico, e l'hai provato a ripristinare almeno una volta | un ripristino di prova su una copia |
| **Se si ferma, chi se ne accorge?** | qualcosa ti avvisa prima che te lo dica un utente | un controllo che apre l'app a intervalli e ti scrive se non risponde |
| **Quanto costa con cento utenti?** | i costi dei servizi, compresa l'AI, moltiplicati per l'uso previsto, e un tetto di spesa | un conto scritto, con il limite impostato nel servizio |
| **Cosa è successo ieri?** | l'app tiene un registro degli errori che puoi leggere | un errore provocato apposta che compare nel registro |
| **Chi può vedere cosa?** | ogni utente vede solo i suoi dati | una prova con due account di prova |

Se nell'app c'è l'AI, si aggiungono tre domande:

- **Le risposte si controllano?** Un gruppo di domande di prova, con la risposta attesa, che si rifà a ogni modifica del prompt.
- **Cosa succede se qualcuno prova a forzarla?** Qualche tentativo di farle ignorare le istruzioni o dire cose che non deve, provato prima che lo faccia un utente.
- **Quanto costa una conversazione?** Il costo medio di una richiesta, per sapere cosa succede se qualcuno la usa cento volte di fila.

```text
Prima di dire che il progetto è pronto, fammi le domande di produzione.
Per ognuna leggi il codice e la configurazione, e dimmi:
- la risposta, con il file e la riga da cui la ricavi;
- se manca, la correzione più piccola che la risolve.
Non correggere niente: fammi l'elenco e aspetta che scelga.
```

> [!errore]
> **Il backup mai provato.** Un backup che non hai mai ripristinato è una speranza, perché lo scopri incompleto solo il giorno in cui ti serve, quindi almeno una volta si ripristina su una copia e si controlla che i dati ci siano.

> [!errore]
> **Il prompt cambiato senza le prove.** Una correzione al prompt di un'app con l'AI sistema il caso che hai visto e può romperne altri, quindi le domande di prova si rifanno dopo ogni modifica, come i test del codice.

> [!approfondimento] Per chi vuole andare più a fondo
> Le domande di questa lezione sono il minimo per un progetto piccolo. Un'app con molti utenti aggiunge la cache, i limiti di richieste per utente, la crescita quando gli utenti aumentano e un piano scritto per ripartire dopo un guasto, e su codice che tocca soldi o accessi conviene una revisione di sicurezza dedicata prima del lancio.

## Il mio caso

A fine progetto uso due skill mie che fanno queste domande in sola lettura, una per la produzione in generale e una per le parti con l'AI, e mi danno una tabella con la prova trovata nel codice, il buco e la correzione più piccola, che poi faccio io, perché mi serve capire i pezzi che mi mancano. Lo storico dei punteggi lo tengo nelle mie note, così vedo se da un progetto all'altro i buchi sono sempre gli stessi. [da confermare con Alberto: se vuole la lezione o un approfondimento, e se racconta così le due skill.]

> [!esercizio]
> Prendi un progetto tuo già online, anche piccolo, e fagli le domande di produzione con il prompt della lezione.
> - Segna per ogni domanda la risposta o il buco.
> - Correggi almeno il buco più grave, e per gli altri scrivi se li accetti e perché.
> - Fai un ripristino di prova del backup, se il progetto ha dei dati.

> [!verifica]
> - [ ] Ogni domanda ha una risposta con la prova, o un buco scritto.
> - [ ] Nessuna chiave o password è nel codice o nella storia di git.
> - [ ] Il backup è stato ripristinato almeno una volta su una copia.
> - [ ] Se c'è l'AI, hai un gruppo di domande di prova che rifai dopo ogni modifica del prompt.
