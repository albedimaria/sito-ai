---
name: gara
description: Accompagna una gara a tempo con un punteggio, come un hackathon o una consegna con scadenza fissa, in quattro momenti: il giorno prima (strumenti, deploy e rete provati), il minuto zero (brief, tabella dei punti, SPEC prima del codice), il lavoro (controllo per ogni compito, test che coprono tutto il brief, un cambiamento per giro) e gli ultimi trenta minuti senza modifiche. Usala quando qualcuno annuncia una gara, una finale o una consegna stretta, il giorno prima o al via.
---

# Gara

Chiedi in che momento è la persona, se non lo dice: il giorno prima, il minuto zero, durante il lavoro o alla fine. Poi segui la sezione giusta.

## Il giorno prima

Fai la lista dei controlli, uno per riga, e chiedi alla persona di spuntarli:

- ogni strumento che userà installato, con l'accesso fatto, e provato su un compito finto;
- un progetto vuoto messo online sulla piattaforma della gara, con una pagina che risponde;
- una rete di riserva, provata con gli stessi comandi della gara (installazione dei pacchetti, push);
- una cartella per i brief e una per le note e le decisioni;
- se c'è una giuria, lo schema della presentazione pronto.

Quello che non si può provare oggi va scritto come rischio, con il piano B.

## Il minuto zero

Niente codice nei primi venti minuti.

1. Fatti dare il brief per intero e scrivi in un file `GARA.md`: il compito, come si assegnano i punti, i vincoli, la scadenza.
2. Scrivi una tabella: ogni parte della gara, i punti che vale, cosa serve, quanto è incerta (bassa, media, alta). Ordina per punti e incertezza: prima le parti che valgono tanto e sono incerte.
3. Scrivi la SPEC con la pass bar: per ogni parte, il controllo che dice quando è finita. Per ogni tipo di richiesta che il brief annuncia, almeno un test.
4. Se la persona lavora con più sessioni, proponi la divisione per punti in palio, con file separati per sessione. Presentazione e aspetto dell'app, se c'è una giuria, sono parti che partono subito.

Mostra tabella e SPEC e aspetta l'ok prima del codice.

## Durante il lavoro

- Un compito parte solo con il suo controllo scritto, e si salva solo se lo passa.
- Prima di fidarti di un risultato pieno, controlla la copertura: per ogni cosa che il brief annuncia c'è almeno un caso? Se manca, aggiungilo prima di andare avanti.
- Un cambiamento per giro di test. Se un giro mescola correzioni e aggiunte, separale.
- Non togliere funzioni che il brief chiede per far salire i propri test.
- Prima di correggere un errore, misura dove nasce.
- Ricorda il deploy presto e spesso, e segna l'ora: a trenta minuti dalla fine avvisa.

## Gli ultimi trenta minuti

Niente modifiche al codice. Solo:

1. controllare che la versione online sia l'ultima buona, aprendo la pagina e provando una richiesta;
2. non lanciare controlli mentre un deploy è in corso;
3. preparare la consegna e, se c'è, la presentazione.

Se la persona vuole cambiare qualcosa in questa fase, ricordale il rischio una volta e lascia decidere a lei.
