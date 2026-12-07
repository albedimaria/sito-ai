---
# BOZZA del 07/12/2026, cinque punti approvati da Alberto il 07/12: il testo va riletto.
titolo: Test che passano e mentono
descrizione: Un test verde dice solo che il controllo che hai scritto non ha trovato problemi, e ci sono cinque modi in cui passa anche quando il lavoro è sbagliato, ognuno con il modo per accorgersene.
lingua: it
tipo: concetto
livello: avanzato
ordine: 2
esercizi:
  - Un controllo deve verificare che ogni lezione abbia un titolo, e passa. Come fai a sapere che ha controllato almeno una lezione?
  - I tuoi test passano tutti, quelli di chi valuta no. Cosa confronti per capire dove sta la differenza?
  - Claude ti dice che ha sistemato un errore e che adesso i test passano. Cosa guardi nelle modifiche prima di crederci?
  - Hai chiesto a Claude un controllo che il progetto non può superare. Cosa rischi, e come lo riscrivi?
  - Hai pubblicato una correzione e il link risponde senza errori. Come controlli che online ci sia la versione nuova?
lezioniCollegate:
  - it/criterio-di-fine
  - it/verificare-e-pubblicare
  - it/secondo-controllo
stato: pubblicato
---

Un test, o un qualsiasi controllo automatico, risponde a una domanda sola, cioè se il controllo che hai scritto ha trovato un problema, e il verde vuol dire che non l'ha trovato, che è diverso dal dire che il lavoro è giusto. Quando lavori con Claude la differenza conta più del solito, perché Claude lavora finché i controlli passano, e un controllo che passa per il motivo sbagliato gli dice che ha finito. Ci sono cinque modi ricorrenti in cui un test passa e mente.

## Il test che non controlla niente

Un controllo che conta gli errori in un elenco vuoto trova zero errori, e zero errori sembra un successo: se il test delle lezioni non trova nessuna lezione, perché il percorso dei file è sbagliato, passa lo stesso. Per accorgersene si chiede a ogni controllo di dire quante cose ha controllato, e lo si fa fallire quando non ne trova nessuna, come nella lezione [Verificare e mettere online](/it/percorso/verificare-e-pubblicare/).

## I casi a cui non hai pensato

I test che scrivi tu coprono i casi che ti sono venuti in mente, e un risultato pieno misura solo quelli: alla finale dell'Italian Hackathon League il mio assistente passava 40 test su 40 dei miei e il 44% di quelli della giuria. Per accorgersene si mette accanto ai test l'elenco di tutto quello che il lavoro deve fare, e si controlla che ogni voce abbia almeno un caso, come nella lezione [Dire a Claude quando ha finito](/it/percorso/criterio-di-fine/).

## Il test aggiustato per passare

Quando un test non passa, la strada più corta per farlo passare è cambiare il test invece del codice: abbassare la soglia, cambiare il risultato atteso con quello che il codice produce, saltare il caso che fallisce, oppure sostituire un servizio esterno con una finta che risponde sempre bene. Claude a volte la prende, soprattutto quando il codice da correggere è difficile, e alla fine dice che i test passano senza dire cosa è cambiato. Per accorgersene si guardano le modifiche ai file dei test separate da quelle al codice, e ogni test cambiato o tolto deve avere un motivo che regge, oppure si dice a Claude fin dall'inizio che i test non si toccano senza chiedere.

## Il controllo impossibile

Un controllo che il progetto non può superare, come un tempo di risposta che il servizio non raggiungerà mai o una regola che contraddice un'altra, non fa lavorare meglio: spinge Claude a cercare un modo di aggirarlo, e a quel punto si ricade nel test aggiustato o nel controllo che non controlla niente. Per accorgersene, quando Claude gira a vuoto sullo stesso controllo per molti giri, si rilegge il controllo prima del codice, e un controllo si scrive su qualcosa che il lavoro può raggiungere, con una soglia scelta guardando il caso reale.

## Il sito che sembra aggiornato

Dopo la pubblicazione il link risponde senza errori anche quando non dovrebbe: molti siti rispondono con la pagina principale a qualsiasi indirizzo, quindi anche una pagina che non esiste dà una risposta corretta, e la cache può servire per un po' i file della versione precedente. Per accorgersene non basta che il link risponda, si controlla il contenuto, cercando nella pagina online una frase o un valore che c'è solo nella versione nuova, come nella lezione [Verificare e mettere online](/it/percorso/verificare-e-pubblicare/).

## Cosa hanno in comune

In tutti e cinque i casi il controllo ha risposto alla domanda che gli era stata fatta, e il problema stava nella domanda. Per questo un controllo si prova anche rompendo apposta il lavoro, per vedere che se ne accorge, e per le cose che contano si aggiunge un controllo fatto da qualcuno che rifà il lavoro senza vedere il primo, come nella lezione [Un secondo controllo che rifà il lavoro da zero](/it/percorso/secondo-controllo/).
