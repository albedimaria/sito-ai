---
# BOZZA del 24/12/2026, lezione 5 del blocco «ricerca lavoro», scaletta approvata da Alberto: il testo va riletto. «Il mio caso» viene dalle sue regole per le candidature. Funzioni di Claude e regole dei siti verificate il 24/12/2026.
titolo: Dal link al modulo compilato
descrizione: Mandare a Claude il link di un annuncio, ricevere punteggio, CV scelto e risposte, e fargli compilare il modulo sui siti che lo permettono.
lingua: it
ordine: 8
gruppo: Ricerca lavoro
tempo: 60 min
serve: la lezione Preparare la cartella della ricerca, il CV pronto e, per la parte nel browser, un piano a pagamento
stato: pubblicato
---

Mandi il link di un annuncio e Claude lo legge, gli dà un punteggio, sceglie il CV e prepara le risposte. Con un piano a pagamento le scrive anche nel modulo. Il controllo finale e l'approvazione dell'invio restano a te.

## Il flusso completo

| passaggio | che cosa fa Claude | che cosa fai tu |
|---|---|---|
| 1. il link | apre l'annuncio e ne ricava i requisiti | incolli il testo, se la pagina non si apre |
| 2. il punteggio | confronta i requisiti con `profilo.md` | decidi se proseguire |
| 3. il CV | sceglie fra quelli della cartella e spiega perché | confermi |
| 4. le risposte | le scrive, segnando i dati mancanti | completi e correggi |
| 5. il modulo | compila i campi e si ferma prima dell'invio | alleghi il CV, dai i consensi, controlli |
| 6. l'invio | aggiorna il registro | approvi |

I passaggi da 1 a 4 funzionano anche con il piano gratuito e si avviano con una sola richiesta:

```text
Voglio valutare questa candidatura: [link]
Leggi profilo.md, candidature.md e i CV della cartella, poi:
1. apri l'annuncio; se non riesci dimmelo e aspetta il testo;
2. controlla che non sia già nel registro;
3. dammi punteggio su 100, motivo e requisiti mancanti;
4. indica quale CV usare e perché;
5. dimmi se serve una lettera e quali domande fa il modulo, se le vedi.
Poi fermati e chiedimi se proseguire.
```

Una risposta possibile, con dati inventati:

```text
Addetta all'accoglienza, Albergo A, 84/100, conviene candidarsi.
Copri 7 requisiti su 8. Manca l'esperienza con il loro gestionale.
Non è nel registro.
CV: cv-accoglienza-de.docx, perché l'annuncio è in tedesco.
Lettera: facoltativa. Domande del modulo: non visibili prima dell'accesso.
Proseguo con le risposte?
```

## Dove si può usare

Prima di far compilare un modulo a Claude controlla su quale sito si trova.

| dove si trova il modulo | come procedere |
|---|---|
| sito dell'azienda | Claude può compilarlo, se le condizioni del sito non lo vietano |
| Indeed | compili tu: il sito vieta di automatizzare la candidatura ([condizioni](https://it.indeed.com/legal)) |
| LinkedIn | compili tu: il sito vieta gli strumenti automatici non autorizzati ([condizioni](https://www.linkedin.com/legal/user-agreement)) |

Quando compili tu, Claude prepara comunque le risposte in chat e tu le copi. È anche il metodo da seguire con il piano gratuito.

## Preparare le risposte

```text
Voglio candidarmi all'annuncio qui sotto. Leggi profilo.md.
Ti incollo anche le domande del modulo.
Per ogni domanda scrivi la risposta usando solo i fatti del profilo.
Se un dato manca, lascia la risposta vuota e chiedimelo.
Rispondi nella lingua del modulo e rispetta i limiti di caratteri.

[annuncio]
[domande del modulo]
```

Le risposte che tornano spesso, come la disponibilità o la presentazione breve, vanno aggiunte a `profilo.md`.

## Compilare nel browser

Claude in Chrome è incluso nei piani a pagamento, funziona solo con Google Chrome sul computer e si installa come nella lezione [Affidare un compito intero](/it/lezioni/cowork-e-chrome/). Il pannello parte in modalità **Auto**: per le candidature passa a **Manual**, così Claude si ferma prima di ogni azione ([Help Center](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome)).

> [!procedura]
> 1. Scegli gli annunci dall'elenco numerato della lezione [Trovare gli annunci](/it/lavoro/trovare-annunci/), per esempio «prepara il 2 e il 4».
> 2. Apri in Chrome il modulo del primo annuncio e fai tu l'accesso al sito, se serve.
> 3. Apri il pannello di Claude, scegli **Manual** e incolla la richiesta qui sotto.
> 4. Rileggi il modulo compilato nella pagina, campo per campo.
> 5. Fai tu quello che resta, poi invia o dai l'ok a Claude per quella sola candidatura.
> 6. Fai segnare l'invio in `candidature.md` e passa al modulo successivo.

```text
Compila il modulo di questa pagina con le risposte che ti incollo.
Non premere il pulsante di invio senza il mio ok per questa candidatura.
Fermati e avvisami se trovi: una password, un codice, un documento, dati bancari,
un CAPTCHA, condizioni da accettare, un test o una domanda senza risposta.
Alla fine elenca tutti i campi con il valore che hai inserito e quelli rimasti vuoti.

[risposte]
```

Al termine Claude consegna un riepilogo da confrontare con la pagina. Anche questo esempio è inventato.

```text
Compilati (12): nome, email, telefono, città, disponibilità, lingue […]
Vuoti (3): CV da allegare · consenso privacy · compenso richiesto (non è nel profilo)
Fermo alla pagina 2 di 3. Il modulo non è stato inviato.
```

## Quando si blocca

| che cosa succede | che cosa fare |
|---|---|
| il link non si apre | incolla il testo dell'annuncio |
| il sito chiede l'accesso | accedi tu nella stessa scheda e scrivi «continua» |
| un menu o un calendario non risponde | compila tu quel campo e fai proseguire dal successivo |
| il CV non si carica | allegalo tu, perché l'Help Center documenta solo il caricamento di immagini |
| la pagina perde i dati | fatti riscrivere le risposte in chat e copiale |
| compare un CAPTCHA o un codice | completalo tu |
| Claude ripete la stessa azione | ferma il compito e finisci a mano con le risposte già pronte |

## Che cosa resta a te

- password, codici di verifica e CAPTCHA;
- documenti d'identità e dati bancari;
- condizioni da accettare e dichiarazioni;
- test, prove e colloqui;
- la decisione di inviare.

Quando alleghi il CV controlla che sia la versione scelta al passaggio 3.

> [!errore]
> **I dati di un'altra persona.** Il browser può riempire da solo nome, email e telefono con quelli salvati nel suo profilo. Su un computer condiviso crea un profilo di Chrome tuo, e prima dell'invio ricontrolla questi tre campi.

> [!errore]
> **La risposta inventata per un campo obbligatorio.** Davanti a un campo che non può restare vuoto Claude potrebbe proporre un valore plausibile, per esempio gli anni di esperienza. Confronta l'elenco finale con `profilo.md` prima di inviare.

> [!errore]
> **Il test fatto da Claude.** Una prova misura le tue competenze, e farla svolgere ad altri può escluderti dalla selezione. Con Claude puoi esercitarti prima, come nella lezione [Il colloquio tecnico](/it/lavoro/colloquio-tecnico/).

## Il mio caso

Chiedo a Claude un elenco numerato degli annunci che superano il punteggio minimo e rispondo con i numeri che mi interessano. Solo a quel punto prepara le candidature. I moduli li compila nel mio Chrome, dove le domande sono quasi sempre le stesse e so già che cosa scrivere.

> [!esercizio]
> Prendi un annuncio con il modulo sul sito dell'azienda.
> - Fai preparare le risposte e correggi quelle che non useresti a voce.
> - Con un piano a pagamento, fai compilare il modulo in modalità **Manual**. Con il piano gratuito, copia tu le risposte.
> - Prima di inviare cerca nel modulo un dato che non è in `profilo.md`.

> [!verifica]
> - [ ] Hai controllato se il sito permette la compilazione automatica.
> - [ ] Ogni risposta del modulo corrisponde a un fatto di `profilo.md`.
> - [ ] Nome, email e telefono sono i tuoi.
> - [ ] L'invio è avvenuto dopo la tua approvazione.
> - [ ] La candidatura è nel registro, con la data e il CV usato.
