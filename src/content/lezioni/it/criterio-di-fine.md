---
# BOZZA dall'intervista del 06/12/2026: il testo va riletto e approvato da Alberto.
titolo: Dire a Claude quando ha finito
descrizione: Scrivere prima del lavoro i controlli che dicono quando è finito, farli coprire tutto quello che hai chiesto e far lavorare Claude finché passano.
lingua: it
gradino: affidare
ordine: 15
tempo: 30 min
serve: la lezione Prima di iniziare
stato: pubblicato
---

Claude dice «fatto» quando il lavoro gli sembra finito, e se prima non gli hai detto come si controlla, il finito è il suo, quindi conviene scrivere i controlli prima di cominciare e chiedergli di lavorare, controllare e correggere finché passano tutti.

## Il criterio prima del lavoro

Un buon criterio è un elenco di controlli che si possono vedere o eseguire, e che possono fallire: «il CV sta in una pagina», «ogni termine del glossario è tradotto come nel glossario», «il totale del foglio è uguale alla somma delle righe». Frasi come «fatto bene» o «professionale» non sono controlli, perché Claude le considera passate sempre.

## Il prompt

```text
Prima di cominciare, ecco come capisco che il lavoro è finito:
- [controllo 1]
- [controllo 2]
- [controllo 3]
Lavora, poi controlla ogni punto e mostrami la prova di ognuno.
Se un punto non passa, correggi e ricontrolla, e dimmi «finito» solo quando passano tutti.
Se un punto non si può controllare, dimmelo prima di cominciare.
```

## Coprire tutto quello che hai chiesto

Il criterio controlla solo quello che c'è scritto, quindi se la richiesta ha quattro parti e i controlli ne toccano due, il lavoro può passare tutti i controlli e sbagliare le altre due. Prima di partire rileggi la richiesta pezzo per pezzo e controlla che ogni pezzo abbia almeno un controllo suo.

> [!errore]
> **Il controllo facile.** Si tende a scrivere i controlli per le parti più semplici da verificare, come la lunghezza o il formato, e a lasciare fuori quelle che contano di più, come il contenuto giusto o le risposte a casi nuovi, quindi il primo controllo da scrivere è quello sulla parte che ti preoccupa.

> [!errore]
> **Il controllo che non può fallire.** Se un controllo passa qualunque cosa faccia Claude, non controlla niente: provalo almeno una volta su un risultato sbagliato apposta e guarda se se ne accorge.

## Il mio caso

Quando adatto il CV a un annuncio, con il metodo della lezione [Il CV adattato, partendo dal tuo](/it/lavoro/cv/), i controlli sono sempre gli stessi: resta su una pagina, la struttura del modello non cambia, cambiano solo i tre progetti e a volte i punti del lavoro da freelance, e il file si legge bene nei sistemi automatici che le aziende usano per filtrare i candidati.

La copertura l'ho imparata alla finale dell'Italian Hackathon League, dove in cinque ore bisognava costruire da zero un CRM con dentro un assistente in chat: l'assistente passava 40 test su 40 dei miei, e su quelli della giuria è arrivato al 44%, perché i miei test coprivano solo una parte dei casi previsti dal brief. Il distacco dai primi classificati è venuto quasi tutto da lì.

> [!approfondimento] Per chi usa Claude Code, con un piano a pagamento
> In Claude Code il comando `/goal` fa lo stesso giro da solo: scrivi `/goal` seguito dalla condizione, per esempio `/goal npm test passa e la build esce senza errori, oppure fermati dopo 20 turni`, e dopo ogni turno un secondo modello legge la conversazione e decide se la condizione è soddisfatta, impossibile o non ancora raggiunta, e in quel caso Claude continua. Il secondo modello non esegue comandi, quindi la condizione deve essere qualcosa che Claude mostra nel suo output, come l'esito di un test. Per lasciarlo lavorare senza approvare ogni comando serve la modalità automatica, e `/goal clear` lo ferma.

> [!esercizio]
> Prendi un lavoro che hai chiesto a Claude di recente e che ti è tornato da sistemare, e rifallo scrivendo prima il criterio con il prompt di questa lezione.
> - Dividi la richiesta in pezzi e scrivi almeno un controllo per pezzo.
> - Metti per primo il controllo sulla parte che ti preoccupa di più.
> - Prova un controllo su un risultato sbagliato apposta e guarda se se ne accorge.

> [!verifica]
> - [ ] Ogni pezzo della richiesta ha almeno un controllo.
> - [ ] Ogni controllo si può vedere o eseguire, e può fallire.
> - [ ] Claude ha mostrato la prova di ogni controllo prima di dire «finito».
> - [ ] Il risultato non è più tornato da sistemare.
