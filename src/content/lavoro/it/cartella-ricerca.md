---
# BOZZA del 24/12/2026, lezione 2 del blocco «ricerca lavoro», dalla scaletta approvata da Alberto lo stesso giorno: il testo va riletto. «Il mio caso» viene dal suo file dei fatti e va confermato.
titolo: Preparare la cartella della ricerca
descrizione: Raccogliere in una sola cartella i fatti da usare nelle candidature, i CV, il registro degli annunci e le regole che Claude deve seguire.
lingua: it
ordine: 2
gruppo: Ricerca lavoro
tempo: 45 min
serve: un account Claude, anche gratuito, e il tuo CV
stato: pubblicato
---

Durante una ricerca di lavoro le stesse informazioni finiscono in molti posti: il CV, il profilo sui siti di annunci, le lettere, le risposte ai moduli. Se ogni testo parte da una fonte diversa, date e competenze smettono di coincidere e chi seleziona può accorgersene. In questa lezione prepari una cartella con un solo file di fatti, che Claude legge prima di scrivere qualsiasi cosa a tuo nome.

## Che cosa contiene

Il modello da scaricare è vuoto e si compila con Claude.

| file o cartella | che cosa contiene |
|---|---|
| `profilo.md` | i fatti: contatti, esperienze, studi, competenze, che cosa cerchi e che cosa escludi |
| `CV` | il CV principale in formato Word e le versioni già adattate |
| `candidature.md` | il registro degli annunci visti e delle candidature inviate |
| `lettere` | una lettera per ogni candidatura che la richiede |
| `CLAUDE.md` | le regole per Claude |

I file con estensione `.md` sono testo semplice e si aprono anche con il Blocco note.

## Preparare la cartella

> [!procedura]
> 1. Scarica [ricerca-lavoro.zip](/scarica/ricerca-lavoro.zip), estrai la cartella e spostala tra i tuoi documenti.
> 2. Copia i tuoi CV nella cartella `CV`.
> 3. Su claude.ai crea un progetto «Candidature», come nella lezione [Progetti e memoria](/it/lezioni/progetti-e-memoria/).
> 4. Apri `CLAUDE.md`, copia tutto il testo e incollalo nelle istruzioni del progetto.
> 5. Aggiungi ai file del progetto `profilo.md`, `candidature.md` e i CV.

La cartella sul computer resta l'originale. Quando Claude ti consegna un file aggiornato, salvalo nella cartella e sostituisci quello vecchio nel progetto.

> [!approfondimento] Con un piano a pagamento
> Nell'app desktop puoi dare a Claude l'accesso alla cartella, come nella lezione [Affidare un compito intero](/it/lezioni/cowork-e-chrome/). In questo modo legge e aggiorna i file direttamente. Nel primo messaggio scrivi «Leggi CLAUDE.md e segui quelle regole». Se apri la cartella con Claude Code la frase non serve, perché legge quel file all'inizio di ogni sessione ([documentazione](https://code.claude.com/docs/en/memory)).

## L'intervista

Il CV contiene solo una parte di quello che serve. Un modulo può chiedere il compenso minimo, la data di inizio o il livello di una lingua, e queste risposte vanno decise prima. Claude le raccoglie con un'intervista e le scrive in `profilo.md`.

```text
Compiliamo profilo.md. Leggi i miei CV e riporta quello che dicono, sezione per sezione.
Se due CV si contraddicono, mostrami le due versioni e chiedimi quale vale.
Per quello che manca fammi una domanda per messaggio.
Non dedurre niente: se non lo so, lascia il campo vuoto.
Alla fine mostrami il file completo, così lo correggo.
```

L'intervista è il momento giusto per togliere quello che non sapresti spiegare a un colloquio. La sezione «Che cosa non scrivere» raccoglie i dati superati, i clienti da non nominare e i risultati che non puoi dimostrare.

## Il registro

In `candidature.md` ogni annuncio occupa una riga, con la data, il ruolo, il link, lo stato e il prossimo passo. Anche gli annunci scartati vanno segnati, perché lo stesso annuncio torna spesso su siti diversi. Alla fine di una chat chiedi a Claude di aggiungere le righe nuove.

## Le regole

Le regole del modello stabiliscono che cosa Claude può fare da solo e che cosa spetta a te. Puoi modificarle, ma conviene lasciare queste tre:

- usare solo i fatti di `profilo.md` e chiedere quelli che mancano;
- aspettare la tua approvazione prima di ogni invio;
- lasciare a te password, codici, documenti, dati bancari, condizioni da accettare e test.

> [!errore]
> **Il dato corretto in un posto solo.** Se cambi una data nel CV e non in `profilo.md`, la lettera successiva riporta quella vecchia. Correggi prima il profilo e poi i testi che lo usano.

> [!errore]
> **Il profilo con troppi dati personali.** Il numero di un documento, l'IBAN e le password non servono a scrivere una candidatura e non vanno nella cartella. Se un modulo li richiede, li inserisci tu.

## Il mio caso

Tengo un solo file con i fatti che si possono scrivere su di me, e ogni chat che prepara un profilo, un CV o una mail lo legge prima di cominciare. Se un numero non è in quel file, Claude me lo chiede. Quando un dato cambia aggiorno prima il file e poi i profili online. Per ogni progetto ho segnato anche che cosa non va scritto, come i risultati vecchi o i nomi che non posso citare.

> [!esercizio]
> Prepara la cartella e completa l'intervista.
> - Controlla ogni riga di `profilo.md` e togli quello che non sapresti spiegare con un esempio.
> - Scrivi almeno due voci in «Che cosa escludo».
> - Apri una chat nuova del progetto e chiedi una presentazione di cinque righe per un ruolo che ti interessa.
> - Chiedi poi una cosa che nel profilo non c'è, per esempio gli anni di esperienza con uno strumento che non hai elencato.

> [!verifica]
> - [ ] La cartella sul computer contiene il profilo compilato, i CV, il registro e le regole.
> - [ ] Il progetto «Candidature» ha le istruzioni e gli stessi file.
> - [ ] Ogni fatto della presentazione di prova si trova in `profilo.md`.
> - [ ] Quando il dato manca, Claude lo chiede.
> - [ ] Nella cartella non ci sono documenti d'identità, dati bancari o password.

Con il profilo pronto puoi passare alla lezione [Scegliere le piattaforme e iscriversi](/it/lavoro/scegliere-piattaforme/).
