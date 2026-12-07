---
# BOZZA del 07/12/2026, scritta senza intervista: il testo e il caso vanno riletti e approvati da Alberto.
titolo: Una gara a tempo, hackathon e consegne strette
descrizione: Come preparare e condurre un lavoro con Claude Code quando il tempo è fisso e c'è un punteggio, dal giorno prima agli ultimi trenta minuti, con la SPEC prima del codice e i test che coprono tutto quello che verrà valutato.
lingua: it
gradino: costruire
ordine: 33
tempo: 40 min
serve: le lezioni Il primo progetto nella scheda Code e Più sessioni insieme, e l'app desktop con un piano a pagamento
stato: pubblicato
---

In un hackathon, o in una consegna con una scadenza che non si sposta, il tempo per correggere gli errori non c'è, quindi conta più del solito quello che fai prima di cominciare e il modo in cui decidi dove mettere le ore. Il metodo di questa lezione nasce da una gara in cui ho perso un'ora prima di scrivere una riga e la maggior parte dei punti su una parte che i miei test davano per perfetta, ed è diviso in quattro momenti: il giorno prima, il minuto zero, il lavoro e la fine.

## Il giorno prima

Il giorno della gara si cambia solo il codice, e tutto il resto va provato prima:

- gli strumenti che userai, installati e provati su un compito finto, con l'accesso già fatto;
- un progetto di prova messo online sulla piattaforma della gara, così sai che il deploy funziona;
- una rete di riserva, come l'hotspot del telefono, provata con gli stessi comandi che userai in gara;
- le cartelle pronte, una per i brief da dare a Claude e una per le note e le decisioni.

## Il minuto zero

Nei primi venti minuti non si scrive codice.

1. Si legge tutto il brief, e si fa scrivere a Claude in un file il compito, il punteggio e i vincoli.
2. Si fa una tabella con ogni parte della gara, i punti che vale e quanto è incerta: le parti che valgono tanto e sono incerte ricevono per prime il lavoro e i controlli.
3. Si scrive la SPEC con la pass bar, come nella lezione [Il primo progetto nella scheda Code](/it/percorso/primo-progetto/), e solo dopo si apre il codice.
4. Se il lavoro si divide, si aprono le sessioni per parte, come nella lezione [Più sessioni insieme, con una che fa da PM](/it/percorso/sessioni-in-parallelo/), dividendo per punti in palio e non per come è fatto il programma. Se c'è una giuria, la presentazione e l'aspetto dell'app sono parti che valgono punti, e vanno avanti fin da subito.

## Il lavoro

- Ogni compito ha il suo controllo scritto prima di partire, e si salva solo quello che lo passa.
- I test coprono tutto quello che verrà valutato, con almeno un caso per ogni tipo di richiesta che il brief annuncia, perché un risultato pieno sui casi che hai scritto tu misura solo quelli, come nella lezione [Dire a Claude quando ha finito](/it/percorso/criterio-di-fine/).
- Un cambiamento per giro di test: se correggi e aggiungi insieme e il punteggio scende, non sai cosa l'ha fatto scendere.
- Quello che il brief chiede resta dentro, anche se lo togli e i tuoi test salgono.
- Prima di correggere si misura, e il deploy si fa presto e spesso.

## La fine

Negli ultimi trenta minuti non si cambia niente: si controlla che la versione online sia quella giusta, si prepara la consegna e si prova come la vedrà chi la valuta. Un controllo fatto mentre è in corso un deploy può trovare l'app spenta proprio al momento della consegna.

> [!errore]
> **Il quaranta su quaranta.** I test scritti da te passano tutti perché coprono i casi a cui hai pensato, mentre quelli di chi valuta coprono tutto il brief, quindi prima di fidarti di un risultato pieno controlla che ci sia almeno un caso per ogni cosa che il brief annuncia.

> [!errore]
> **La prima ora sugli strumenti.** Un'installazione che fallisce per la rete, un accesso da rifare o un deploy mai provato si scoprono in gara e costano il tempo che non hai, quindi il giorno prima si prova tutto su un compito finto.

## La skill gara

La skill **gara** (nell'app le skill si chiamano competenze) segue i quattro momenti: il giorno prima ti fa la lista dei controlli, al minuto zero legge il brief con te e prepara la tabella dei punti e la SPEC, durante il lavoro ti ricorda la copertura dei test e un cambiamento per giro, e negli ultimi trenta minuti ti ferma.

> [!procedura]
> 1. Copia l'indirizzo di [questo link](/scarica/gara/SKILL.md).
> 2. In Claude Code scrivi: «Installa come skill personale questo file: [indirizzo]», come nella lezione [Il primo progetto nella scheda Code](/it/percorso/primo-progetto/), e apri una sessione nuova.
> 3. Il giorno prima scrivi: «Usa la skill gara: domani ho [la gara], prepariamo il giorno prima».
> 4. Al via incolla il brief e scrivi: «Usa la skill gara: è il minuto zero».

## Il mio caso

Alla finale dell'Italian Hackathon League, il 9 ottobre 2026, c'erano cinque ore per costruire da zero un CRM, migrarci dentro quindici anni di dati sporchi e aggiungere un assistente in chat. Ho chiuso 24° su 51, con 77,7 punti su 100: sui dati ho preso 47,3 su 50, e il distacco dai primi sei, che stavano intorno a 93,7, è venuto quasi tutto dall'assistente, che passava 40 test su 40 dei miei e il 44% di quelli della giuria. Ha funzionato analizzare i dati prima di scrivere codice, misurare prima di correggere, con la migrazione scesa da 200 a 35 secondi, e mettere online presto; non ha funzionato un'ora persa a installare gli strumenti con una rete che non andava, un controllo lanciato durante un deploy che ha lasciato l'app spenta alla consegna, e io che facevo da postino fra cinque sessioni. [da confermare con Alberto: i numeri e il racconto della finale, già in parte nella lezione «Dire a Claude quando ha finito».]

> [!esercizio]
> Fai una gara finta di due ore su un'idea piccola, con la skill gara dall'inizio alla fine.
> - Il giorno prima prova gli strumenti e un deploy su un progetto vuoto.
> - Al minuto zero scrivi la tabella dei punti e la SPEC prima del codice.
> - Negli ultimi trenta minuti non cambiare niente e controlla la versione online.

> [!verifica]
> - [ ] Il giorno prima hai provato strumenti, deploy e rete di riserva.
> - [ ] Hai scritto la tabella dei punti e la SPEC prima di aprire il codice.
> - [ ] I tuoi test avevano almeno un caso per ogni cosa annunciata dal brief.
> - [ ] Negli ultimi trenta minuti non hai cambiato il codice.
