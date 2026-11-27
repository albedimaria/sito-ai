---
# BOZZA da un deck di Alberto e dalla pagina Collaudio del vault (27/11/2026): da rileggere.
# `scheda`: aggiungere il link alla card su albertodimaria.com quando è deciso quale.
titolo: Come testo i voice agent
descrizione: Agenti che rispondono al telefono, una suite di test che passava 100 su 100 e il tester che telefona all'agente, costruito per non fidarmi più del verde.
lingua: it
gradino: costruire
lezioni:
  - it/verificare-e-pubblicare
  - it/primo-progetto
ordine: 2
stato: pubblicato
---

Costruisco agenti che rispondono al telefono per conto di aziende, e il problema più grosso è stato capire se funzionano, perché ogni modifica al prompt voleva dire rifare a mano decine di telefonate.

## Il verde che non voleva dire niente

La stessa suite di test passava 100 su 100 ripetendo ogni prova una volta, e 17 su 100 ripetendola tre volte. Un agente vocale non risponde mai due volte nello stesso modo, quindi una prova passata una volta è un aneddoto.

A un hackathon avevo 40 su 40 sul mio test e il 44% sui test degli organizzatori, perché il mio test copriva solo i casi a cui avevo pensato io. Da lì viene la matrice di copertura: i comportamenti del cliente incrociati con le azioni che l'agente deve fare, e un voto conta solo se copre tutte le caselle.

## Le simulazioni che scrivono nel database

Le conversazioni simulate eseguono gli strumenti dell'agente, e una volta hanno scritto 18 righe finte nella coda della segreteria di un cliente. Da allora ogni strumento che scrive è sostituito da una finta durante i test, e un controllo blocca la suite se non lo è.

## Il tester

Per non dipendere dalle simulazioni ho costruito Collaudio, un tester che telefona all'agente, registra le chiamate e incrocia quattro prove: l'audio, la trascrizione, quello che l'agente ha scritto nel database e il giudizio di un modello. Su un agente con dieci difetti inseriti apposta ne ha trovati nove, con zero falsi allarmi su dodici giri senza difetti, a circa un decimo del costo al minuto di uno strumento commerciale.

## Cosa ho cambiato nel metodo

Un test che passa una volta non conta, un test va provato con un difetto inserito apposta per vedere se se ne accorge, e si misura quello che l'agente ha fatto, nel database e nell'audio, al posto del suo resoconto. Sono le trappole della lezione sulla verifica.
