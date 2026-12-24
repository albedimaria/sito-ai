---
# BOZZA del 24/12/2026, lezione 4 del blocco «ricerca lavoro», scaletta approvata da Alberto: il testo va riletto. «Il mio caso» viene dalle sue regole per la raccolta degli annunci. Regole dei siti verificate il 24/12/2026.
titolo: Trovare gli annunci e ridurli a una lista breve
descrizione: Raccogliere gli annunci da avvisi via email e siti pubblici, scartare quelli già visti o incompatibili e ordinare gli altri per punteggio.
lingua: it
ordine: 4
gruppo: Ricerca lavoro
tempo: 45 min
serve: la lezione Preparare la cartella della ricerca
stato: pubblicato
---

Gli annunci arrivano da molti siti, si ripetono e in buona parte non fanno per te. In questa lezione li fai arrivare in un posto solo e chiedi a Claude una lista di cinque, ordinata per punteggio e con il motivo di ogni scarto.

## Le fonti

| fonte | come la legge Claude |
|---|---|
| avvisi via email dei siti di annunci | con il connettore della posta, o dal testo che incolli in chat |
| pagine «Lavora con noi» delle aziende che ti interessano | con la ricerca sul web, se la pagina è pubblica |
| siti di annunci pubblici | con la ricerca sul web, se non richiedono l'accesso |
| siti che richiedono l'accesso | apri tu l'annuncio e incolli il testo |

Gli avvisi via email sono la fonte più comoda, perché i criteri di ricerca li hai scelti tu. Su LinkedIn si creano da una ricerca, attivando l'avviso in fondo ai risultati, e possono arrivare ogni giorno o ogni settimana ([guida di LinkedIn](https://www.linkedin.com/help/linkedin/answer/a511279)).

> [!errore]
> **Claude mandato a leggere un sito che lo vieta.** LinkedIn non ammette bot e strumenti automatici non autorizzati per accedere alle sue pagine, e può limitare l'account di chi li usa ([condizioni](https://www.linkedin.com/legal/user-agreement), [strumenti vietati](https://www.linkedin.com/help/linkedin/answer/a1341387)). Per questi annunci bastano le email di avviso e il testo copiato da te.

## Far cercare a Claude

Claude può cercare anche da solo, senza avvisi, sulle pagine pubbliche. Funziona con il piano gratuito, entro i suoi limiti di utilizzo.

```text
Leggi profilo.md e candidature.md, poi cerca sul web annunci adatti a me.
Prova più nomi per lo stesso ruolo, in italiano e in [lingua].
Cerca anche nelle pagine «Lavora con noi» di queste aziende: [elenco].
Apri ogni annuncio e controlla che sia ancora attivo e pubblicato da meno di 21 giorni.
Se non trovi la data, scrivi «data non trovata».
```

**Come lavora.** Ricava dal profilo i nomi del ruolo, fa più ricerche, apre le pagine e scarta quelle chiuse o incompatibili.

**Se non funziona.** Quando i risultati sono pochi, chiedigli quali ricerche ha fatto e aggiungi i nomi che mancano. Quando propone annunci scaduti, chiedi il link diretto alla pagina dell'azienda.

### Con il connettore di Indeed

Indeed ha un connettore ufficiale per Claude, che cerca gli annunci e ne legge i dettagli ([pagina del connettore](https://claude.com/marketplace/connectors/indeed)). Richiede l'accesso con il tuo account. Con il piano gratuito puoi collegare un solo strumento, quindi scegli fra questo e la posta. La pagina non indica i paesi coperti: fai una prova con la tua città prima di contarci.

```text
Cerca su Indeed annunci per [ruolo] a [città], usando il connettore.
Leggi i dettagli dei 10 più vicini a profilo.md e dammi i 5 migliori
con punteggio, motivo, data e link.
```

Il connettore serve a cercare. La candidatura la compili tu sul sito.

## Collegare la posta

Il connettore di Gmail è disponibile anche con il piano gratuito e si aggiunge come nella lezione [Collegare Claude alla posta](/it/lezioni/connettori/). Se preferisci non collegare la posta, apri le email di avviso e incolla il testo in una chat del progetto «Candidature».

## La richiesta

```text
Cerca i nuovi annunci per me. Leggi prima profilo.md e candidature.md.
Fonti: le email di avviso degli ultimi 3 giorni e [siti o aziende].
Apri ogni email: l'oggetto riporta spesso un solo annuncio.

Scarta gli annunci:
- già presenti in candidature.md;
- pubblicati da più di 21 giorni;
- incompatibili con «Che cosa escludo», con la sede o con la lingua;
- sospetti: chiedono soldi, assumono senza colloquio, vogliono subito i documenti.

Per gli altri dai un punteggio su 100 rispetto al mio profilo.
Se hai letto solo un estratto, scrivi ~ davanti al punteggio.

Consegnami un elenco numerato di 5 annunci al massimo, dal punteggio più alto:
ruolo, azienda, punteggio, motivo, che cosa manca, compenso se c'è, data, link.
Sotto l'elenco scrivi quanti ne hai scartati e per quale motivo,
e quali fonti non sei riuscito a leggere.
Non candidarmi e non scrivere a nessuno.
```

Il risultato ha questa forma. L'esempio è inventato.

```text
1. Addetta all'accoglienza, Albergo A, 84/100
   Perché: chiede italiano e tedesco, contratto annuale, zona che hai indicato.
   Manca: esperienza con il loro gestionale.
   Compenso: non indicato · Data: 2 giorni fa · Link: […]
2. Receptionist, Albergo B, ~70/100 (letto solo l'estratto)
   […]
Scartati 11: 4 già visti, 3 solo stagionali, 3 scaduti, 1 chiede un pagamento.
Fonti: email di avviso letta · sito C NON LETTO, richiede l'accesso.
```

Il limite di 21 giorni è quello che uso io e si può cambiare. Il punteggio si calcola con i criteri della lezione [Leggere un annuncio contro il tuo profilo](/it/lavoro/annuncio/), che va fatta sugli annunci più interessanti con il testo completo.

## Aggiornare il registro

Quando hai letto la lista, chiedi a Claude di aggiungere a `candidature.md` tutti gli annunci visti, compresi quelli scartati con il motivo. La ricerca successiva parte da quel file e non li ripropone.

> [!errore]
> **La fonte non letta scambiata per una giornata senza annunci.** Se il connettore è scollegato o una pagina non si apre, la lista esce vuota. La richiesta impone di dichiarare le fonti non lette, così sai se controllarle a mano.

> [!errore]
> **Il punteggio dato su tre righe.** L'estratto di una email non riporta tutti i requisiti. Prima di preparare una candidatura apri l'annuncio completo e fai ricalcolare il punteggio.

> [!errore]
> **L'annuncio che chiede soldi.** Un datore di lavoro onesto non chiede un pagamento per assumerti ([Federal Trade Commission](https://consumer.ftc.gov/articles/job-scams)). Se succede, interrompi il contatto e non mandare documenti.

> [!approfondimento] I siti con un connettore proprio
> Alcuni siti di annunci mettono a disposizione un connettore per le AI. Himalayas, dedicato al lavoro da remoto, ne ha uno gratuito per la ricerca ([documentazione](https://himalayas.app/mcp)). In questo caso la lettura automatica è prevista dal sito.

## Il mio caso

La mia fonte principale sono le email degli avvisi che ho salvato, e Claude le apre una per una perché ognuna contiene più annunci di quello scritto nell'oggetto. A questi si aggiungono alcuni siti di lavoro da remoto che pubblicano gli annunci in un formato leggibile da un programma. Ogni annuncio visto finisce in un registro, compresi gli scartati. Se una fonte non risponde, la lista lo scrive in testa.

> [!esercizio]
> Crea due avvisi via email con criteri diversi e aspetta che arrivino i primi messaggi.
> - Lancia la richiesta e apri i primi tre annunci della lista.
> - Controlla due annunci scartati e verifica che il motivo sia giusto.
> - Aggiorna il registro e ripeti la richiesta: gli stessi annunci non devono tornare.

> [!verifica]
> - [ ] La lista ha al massimo cinque annunci, con punteggio, motivo e link.
> - [ ] Sotto la lista ci sono il numero degli scartati e le fonti non lette.
> - [ ] `candidature.md` contiene anche gli annunci scartati.
> - [ ] Una seconda ricerca non ripropone annunci già visti.
