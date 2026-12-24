---
# BOZZA dall'intervista del 06/12/2026: il testo va riletto e approvato da Alberto.
titolo: Il colloquio tecnico, linguaggio e ragionamento
descrizione: Prepararsi a un colloquio tecnico su due fronti, il linguaggio richiesto con esercizi e un registro degli errori, e il ragionamento con una scheda dei problemi tipici del ruolo e una simulazione di sole domande «cosa useresti e perché».
lingua: it
ordine: 11
gruppo: Ricerca lavoro
tempo: 60 min
serve: la lezione Prepararsi al colloquio, anche alla parte difficile
stato: pubblicato
---

Un colloquio tecnico chiede due cose diverse, e conviene prepararle separate: saper scrivere nel linguaggio o con lo strumento che il ruolo usa tutti i giorni, e saper ragionare su un problema, cioè dire cosa useresti con certi vincoli e perché. La prima si prepara con gli esercizi, la seconda con una scheda dei problemi tipici del ruolo e una simulazione, e la skill **tecnico** fa tutte e due.

## Il linguaggio, a esercizi

Se il ruolo chiede un linguaggio che non usi tutti i giorni, la preparazione funziona come nella lezione [Imparare una cosa nuova con Claude](/it/usi/imparare-con-claude/): un concetto per volta, esercizi brevi uno per messaggio, scritti da te, con la correzione severa sul contenuto e senza la soluzione prima di provare, e un registro degli errori che tornano da incollare all'inizio della sessione dopo. Conviene ordinare gli argomenti partendo da quelli che il ruolo usa di più, e chiudere con gli strumenti di contorno che nei colloqui saltano fuori spesso, come i test.

## Il ragionamento, con una scheda

Nella parte di ragionamento la domanda tipica è «per questo problema, con questo vincolo, cosa useresti?», e la risposta buona dice la soluzione, il vincolo che la fa scegliere e quando invece sceglieresti altro. Per prepararla, Claude ricava dall'annuncio i problemi tipici del ruolo e per ognuno scrive le due o tre soluzioni possibili, con i vincoli che fanno scegliere l'una o l'altra. La parte che rende di più è quando la soluzione semplice batte quella di moda: per correggere l'equalizzazione di un suono in tempo reale, per esempio, conviene una rete piccola che stima i parametri e lascia il lavoro a un filtro classico, invece di una rete grande che rigenera tutto l'audio.

> [!procedura]
> 1. Scarica [tecnico.zip](/scarica/tecnico.zip) e caricalo come nella lezione [Scrivere con il tuo stile](/it/usi/scrivere-con-il-tuo-stile/), dalla pagina **Plugin** (Plugins) con **Aggiungi** (Add) e **Carica plugin** (Upload plugin).
> 2. In una chat del progetto «Candidature» incolla l'annuncio e scrivi «Usa la skill tecnico: ho un colloquio il [giorno]».
> 3. Conferma cosa chiede il ruolo e di' cosa sai già.
> 4. Se serve, fai i giri di esercizi sul linguaggio, uno per chat, salvando il registro.
> 5. Rileggi la scheda dei problemi e correggila con quello che sai del ruolo.
> 6. Fai la simulazione e rifai le tre risposte che la skill segna come deboli.

> [!errore]
> **Prepararsi solo sui propri progetti.** Raccontare bene i progetti serve, ma nel colloquio tecnico spesso non te li chiedono, quindi i progetti vanno usati come esempi dentro le risposte di ragionamento, e la scheda dei problemi si prepara comunque.

> [!errore]
> **Leggere le soluzioni invece di scriverle.** Il codice letto sembra facile finché non lo scrivi tu davanti a qualcuno, quindi negli esercizi la soluzione arriva solo dopo il tuo tentativo, e gli errori che tornano finiscono nel registro.

## Il mio caso

Per un colloquio da AI engineer in Python, arrivando da Java, ho fatto con Claude sette settimane di esercizi, dalla sintassi di base fino alle classi, all'asincrono, ai decoratori e ai test, con il registro degli errori che si aggiornava a ogni sessione e diceva da dove ripartire. Per un altro colloquio, in un ruolo di machine learning per l'audio, mi avevano annunciato una chiacchierata sui progetti e invece sono state tutte domande su quale rete avrei usato per un problema preciso in tempo reale, quindi da lì ho costruito con Claude la scheda dei problemi tipici del ruolo, con le soluzioni e i vincoli, e le simulazioni di sole domande di quel tipo, e la skill tecnico mette insieme le due cose.

> [!esercizio]
> Prendi un annuncio tecnico a cui ti candideresti e prepara il colloquio con la skill tecnico.
> - Fai almeno un giro di esercizi sul linguaggio e salva il registro.
> - Correggi la scheda dei problemi con almeno una cosa che sai tu e Claude no.
> - Fai la simulazione e rifai le tre risposte più deboli.

> [!verifica]
> - [ ] Hai un registro degli errori sul linguaggio, salvato.
> - [ ] La scheda ha, per ogni problema, le soluzioni e i vincoli che fanno scegliere.
> - [ ] Nella simulazione hai risposto da te, e Claude ha commentato senza riscrivere.
