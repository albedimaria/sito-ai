---
# BOZZA del 07/12/2026, scritta senza intervista: il testo e il caso vanno riletti e approvati da Alberto.
titolo: Un secondo controllo che rifà il lavoro da zero
descrizione: Per i lavori che devono essere giusti, una seconda chat riceve solo il compito, senza vedere il risultato della prima, lo rifà da capo e poi confronta, perché chi rilegge un lavoro già fatto tende a dargli ragione.
lingua: it
gradino: affidare
ordine: 27
tempo: 25 min
serve: la lezione Dire a Claude quando ha finito
stato: pubblicato
---

Chiedere a Claude «ricontrolla» nella stessa chat in cui ha fatto il lavoro serve a poco, perché rilegge il suo risultato con lo stesso ragionamento che l'ha prodotto e quasi sempre conclude che va bene. Un controllo che serve a qualcosa lo fa qualcuno che non ha visto il risultato, cioè una seconda chat che riceve solo il compito e le fonti, lo rifà da capo con la sua strada e solo alla fine mette il suo risultato accanto al primo: dove i due non coincidono c'è quasi sempre un errore, in uno dei due.

## Quando vale la pena

Rifare un lavoro costa tempo, quindi il secondo controllo si tiene per le cose dove un errore costa caro e si vede poco:

- i conti, come un preventivo, un budget o i numeri di una relazione;
- gli esercizi con la soluzione, prima di darli a qualcuno;
- i riassunti di documenti su cui prenderai una decisione;
- le risposte che dipendono da una fonte, come un regolamento o un contratto.

Per una mail o un post basta rileggere, mentre per un lavoro che ha una risposta giusta il secondo controllo è il modo più semplice per trovarla.

## Come si fa

> [!procedura]
> 1. Finito il lavoro nella prima chat, chiedile il **brief cieco** con il primo prompt qui sotto: il compito e le fonti, senza il risultato.
> 2. Apri una chat nuova, fuori dal progetto se fra i file del progetto c'è già il risultato, e prima del primo messaggio spegni **Memory** dal menu **+** della chat, così non porta niente dalla prima.
> 3. Incolla il brief e allega le stesse fonti, poi lascia che rifaccia il lavoro.
> 4. Solo quando ha finito, incolla il risultato della prima chat con il secondo prompt e fatti dire dove i due non coincidono e chi ha ragione.

```text
Scrivimi un brief per rifare questo lavoro da capo in un'altra chat.
Mettici il compito com'era all'inizio e l'elenco delle fonti da allegare.
Non mettere il risultato, i numeri che hai trovato né il ragionamento che hai seguito.
```

```text
Questo è il risultato di un'altra persona sullo stesso compito:
[incollalo]
Confrontalo con il tuo, punto per punto. Dove non coincidono, rifai quel punto partendo dalle fonti e dimmi chi ha ragione e perché.
```

> [!errore]
> **Il controllo circolare.** Un controllo che rifà lo stesso calcolo con gli stessi passaggi torna sempre, anche quando il calcolo è sbagliato, quindi la seconda chat deve arrivare al risultato per un'altra strada, per esempio rifacendo il conto in un altro ordine o verificando la soluzione sostituendola nel problema.

> [!errore]
> **La fonte data per letta.** Una chat può scrivere «secondo il documento» senza averlo aperto, partendo da quello che il brief dice del documento, quindi nella seconda chat la fonte si allega sempre e si chiede di citare la pagina o la frase da cui viene ogni numero.

> [!approfondimento] Per chi usa Claude Code
> Con Claude Code il secondo controllo lo fa una sottochat, o un subagent, a cui si passa solo il compito e i file delle fonti, e su lavori in volume si può fare in automatico: chi scrive produce un pezzo, un verificatore separato lo rifà da zero, e un pezzo passa solo se i due coincidono. Conviene dare a ogni verificatore pochi pezzi per giro, perché uno che deve rifare troppe cose insieme rallenta fino a bloccarsi.

## Il mio caso

Il metodo l'ho messo a punto sul sito di appunti per i miei studenti, quando in un pomeriggio ho prodotto 296 esercizi in dieci giri, ognuno con chi scriveva e un verificatore separato che rifaceva gli esercizi da zero senza guardare la soluzione. La qualità l'ha fatta il verificatore, e i difetti che trovava erano soprattutto verifiche circolari, cioè controlli che tornavano qualunque fosse il dato, e spiegazioni sbagliate con il numero giusto, che sono le più pericolose perché a chi studia resta la spiegazione. In più, su tre blocchi di materiale su tre, la descrizione che avevo scritto nel brief non corrispondeva a quello che c'era nei file, e da lì viene la regola che le fonti si aprono sempre. [da confermare con Alberto: se racconta così il caso, e se i 296 esercizi in un pomeriggio vanno detti con questo numero.]

> [!esercizio]
> Prendi un lavoro con una risposta giusta che hai fatto fare a Claude di recente, come un conto, un riassunto o un esercizio, e fallo rifare da una seconda chat con il brief cieco.
> - Controlla che il brief non contenga il risultato né i numeri della prima chat.
> - Allega le stesse fonti e spegni la memoria prima del primo messaggio.
> - Confronta i due risultati e segna dove non coincidevano e chi aveva ragione.

> [!verifica]
> - [ ] La seconda chat ha lavorato senza vedere il risultato della prima.
> - [ ] Ha aperto le fonti e ha detto da dove viene ogni numero.
> - [ ] Hai un elenco dei punti in cui i due risultati erano diversi, con chi aveva ragione.
