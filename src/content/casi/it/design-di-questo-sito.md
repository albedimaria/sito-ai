---
# BOZZA dalla SPEC, da refs/NOTES.md e dai commit di stile (05/12/2026): da rileggere.
titolo: Il design di questo sito
descrizione: Due direzioni messe a confronto sulla stessa home, la scelta, e i giri successivi per togliere i segni da interfaccia generata.
lingua: it
gradino: costruire
lezioni:
  - it/primo-progetto
  - it/verificare-e-pubblicare
design:
  - it/look-da-ai
  - it/reference
  - it/direzioni
  - it/giro-screenshot
  - it/controlli
ordine: 3
stato: pubblicato
---

Questo sito è costruito con Claude Code seguendo il metodo della sezione Design, e il suo aspetto è passato da due direzioni messe a confronto, da una scelta e da diversi giri di correzione, alcuni fatti mentre scrivevo proprio le lezioni che lo spiegano.

## Due direzioni sulla stessa home

Prima di scrivere il codice ho chiesto a Claude due direzioni, costruite come pagine di prova della home con il testo del sito.

- **A, vicina al mio sito di appunti**: fondo scuro con i quadretti, il font Literata, un solo colore d'accento, un verderame, al posto del rame del sito di appunti, le card con il numero grande e i blocchi con l'etichetta sul bordo che trovi nelle lezioni.
- **B, il banco da lavoro**: le reference erano un manuale d'uso di un sintetizzatore, il sito di un laboratorio di ricerca sugli strumenti e un catalogo industriale, da cui venivano un grigio caldo come fondo, le righe etichetta e valore delle schede e un giallo riservato allo stato «verificato».

Entrambe vietavano per nome gli stessi default, cioè crema e terracotta, la palette di Anthropic, le etichette in monospace maiuscolo, i numeri 01/02/03 decorativi, i bottoni a pillola e i gradienti. Ho scelto la A, e la B è rimasta nella cartella delle reference con le sue note.

## Anche il testo segnaposto conta

Già sulle pagine di prova ho corretto il testo, perché anche il testo di una bozza si legge e si giudica: titoli come «Tre strumenti, una scala» o «Quattro passi, ogni volta» avevano una coda da slogan e sono diventati «Tre strumenti» e «Il metodo in quattro passi».

## I giri dopo la scelta

La direzione scelta non è stata l'ultima parola, e i giri successivi hanno tolto quello che, guardando le pagine online, sapeva ancora di interfaccia generata:

- il titolo della home aveva una parola in corsivo colorato, che è diventato un titolo in un colore solo;
- le etichette in maiuscolo spaziato a 12 px sono diventate minuscole a 14-15 px, e sono sparite quelle che ripetevano il menu sopra i titoli;
- le frecce sono rimaste solo nelle card, il metodo è un elenco senza cifre decorative e la formula del pacchetto non ha più il gradiente;
- il testo delle lezioni ha preso le misure di lettura del sito di appunti, 17,5 px con interlinea 1,75.

Sono correzioni piccole, un valore o una classe ciascuna, e mostrano che i default rientrano dai dettagli anche quando la direzione è scelta, quindi si trovano solo guardando la pagina online.

## Il passaggio al viola

Il 07/12/2026 il sito è passato a una palette viola, con i titoli condensati in maiuscolo e senza corsivo, su proposta di Simone, che ne cura la direzione artistica, quindi quello che vedi oggi non è più la direzione A descritta sopra, mentre il metodo con cui ci si è arrivati è lo stesso.
