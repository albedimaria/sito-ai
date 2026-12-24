---
# BOZZA del 24/12/2026, lezione 3 del blocco «ricerca lavoro», scaletta approvata da Alberto: il testo va riletto. «Il mio caso» viene dalle sue regole per le candidature. Funzioni di Claude e regole dei siti verificate il 24/12/2026.
titolo: Compilare i moduli con Claude nel browser
descrizione: Scegliere gli annunci da un elenco numerato, far compilare a Claude i moduli sui siti che lo permettono e approvare ogni invio.
lingua: it
ordine: 6
tempo: 45 min
serve: la lezione Preparare la cartella della ricerca, il CV pronto e, per la parte nel browser, un piano a pagamento
stato: pubblicato
---

I moduli delle candidature chiedono quasi sempre le stesse cose. Claude può preparare tutte le risposte partendo da `profilo.md` e, con un piano a pagamento, scriverle direttamente nella pagina. Il controllo finale e l'invio restano a te.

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

Claude in Chrome è incluso nei piani a pagamento e si installa come nella lezione [Affidare un compito intero](/it/lezioni/cowork-e-chrome/). Il pannello parte in modalità **Auto**: per le candidature passa a **Manual**, così Claude si ferma prima di ogni azione ([Help Center](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome)).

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

## Che cosa resta a te

- password, codici di verifica e CAPTCHA;
- documenti d'identità e dati bancari;
- condizioni da accettare e dichiarazioni;
- test, prove e colloqui;
- la decisione di inviare.

Se Claude non riesce ad allegare il CV, caricalo tu e controlla che sia la versione giusta.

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
