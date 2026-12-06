---
# BOZZA dall'intervista del 06/12/2026: il testo va riletto e approvato da Alberto.
titolo: Quando finiscono i messaggi
descrizione: Perché i messaggi finiscono prima del previsto, la differenza tra il limite di utilizzo e la lunghezza della chat, e le abitudini che fanno durare di più il piano.
lingua: it
gradino: chiedere
ordine: 4
tempo: 15 min
serve: la lezione Chiedere bene, dalla prima conversazione
stato: pubblicato
---

Prima o poi Claude ti dice che hai raggiunto il limite e che puoi riprendere fra qualche ora, e di solito succede proprio quando stavi lavorando bene. Le cifre cambiano spesso, quindi qui conta di più capire cosa consuma i messaggi, perché è la stessa cosa su tutti i piani.

## Due limiti diversi

Il primo è il **limite di utilizzo**, cioè quanto puoi usare Claude in un certo tempo. Al 06/12/2026, anche sul piano gratuito c'è un limite di sessione che si azzera cinque ore dopo il primo messaggio, e il numero di messaggi cambia in base a quanta gente sta usando Claude in quel momento ([Help Center, Per iniziare](https://support.claude.com/it/articles/8114491-getting-started-with-claude)). I piani a pagamento hanno in più un limite settimanale, che si azzera sempre nello stesso giorno e alla stessa ora ([Help Center, limiti di utilizzo e di lunghezza](https://support.claude.com/it/articles/11647753-understanding-usage-and-length-limits)).

Il secondo è la **lunghezza della chat**, cioè quanta roba Claude riesce a tenere a mente in una conversazione sola, che si chiama finestra di contesto. Quando una chat diventa troppo lunga, Claude riassume i messaggi più vecchi per andare avanti, se nelle impostazioni è attiva l'esecuzione del codice, e questo riassunto consuma più messaggi del normale.

## Cosa consuma i messaggi

Ogni messaggio che mandi fa rileggere a Claude tutta la chat fin dall'inizio, quindi lo stesso messaggio costa poco in una chat appena aperta e molto in fondo a una chat di due ore. Le cose che pesano di più sono:

- **le chat lunghe**, perché tutto quello che c'è sopra viene riletto a ogni messaggio;
- **i file pesanti**, come PDF lunghi, fogli di calcolo grandi o tante immagini, che restano nella chat e vengono riletti con lei;
- **il modello**, perché quelli più grandi consumano di più dei piccoli;
- **gli strumenti accesi**, come la ricerca web e i connettori, che secondo l'Help Center usano molti token anche quando la chat non ne ha bisogno.

L'utilizzo è uno solo per tutto quello che fai con lo stesso account, sul sito, nell'app desktop, sul telefono e in Claude Code, quindi quello che consumi da una parte manca dall'altra.

> [!procedura]
> 1. Quando cambi argomento apri una chat nuova, e quando una chat è diventata lunga chiedi a Claude un riassunto dei punti decisi e incollalo in una chat nuova.
> 2. Allega solo la parte del file che serve, come le pagine giuste di un PDF o il foglio giusto di un Excel.
> 3. Per i documenti che usi sempre fai un progetto, come nella lezione [Progetti e memoria](/it/percorso/progetti-e-memoria/): nei progetti Claude legge solo le parti che servono alla domanda, invece di rileggere tutto.
> 4. Se la chat non ha bisogno di informazioni aggiornate, spegni la ricerca web e i connettori dal menu **+**.
> 5. Quando arrivi al limite, il messaggio di Claude ti dice a che ora si azzera: nel frattempo prepara la richiesta successiva, così quando riparti la mandi subito.

> [!approfondimento] Per chi ha un piano a pagamento
> In **Impostazioni > Utilizzo** (Settings > Usage) vedi quanto hai usato della sessione corrente e quando si azzera il limite settimanale. Per i lavori semplici scegli un modello più piccolo e un livello di sforzo più basso, perché lo sforzo alto usa più token, e tieni corte le istruzioni dei progetti togliendo i file che non usi più. Se finisci il limite puoi aspettare, passare a un piano più alto o attivare i crediti di utilizzo, che fanno continuare il lavoro a pagamento invece di fermarlo ([Help Center, al 06/12/2026](https://support.claude.com/it/articles/11647753-understanding-usage-and-length-limits)).

> [!errore]
> **Il file allegato a ogni domanda.** Allegare lo stesso PDF lungo in tre chat diverse lo fa leggere tre volte, quando un progetto lo avrebbe tenuto pronto per tutte.

> [!errore]
> **Tanti lavori partiti insieme.** Lanciare più chat o più sessioni in parallelo consuma lo stesso limite tante volte quante sono le sessioni, quindi conviene farlo solo quando serve, e per i lavori brevi una chat sola basta.

## Il mio caso

Una volta ho chiesto a una chat che faceva da PM su un progetto, come nella lezione [Più sessioni insieme](/it/percorso/sessioni-in-parallelo/), di salvare il lavoro nel mio vault di appunti, e lei ha girato il comando alle dieci sottochat che coordinava, che sono partite tutte insieme: in tre minuti ho finito il limite di una sessione da cinque ore, perché il limite è uno solo per tutte le sessioni e dieci sessioni che lavorano insieme lo consumano dieci volte più in fretta.

> [!esercizio]
> Prendi la chat più lunga che hai aperto in questi giorni e spostala in una chat nuova.
> - Chiedi a Claude un riassunto delle decisioni prese e di quello che resta da fare.
> - Apri una chat nuova, incolla il riassunto e continua il lavoro da lì.
> - Se nella chat c'erano file grandi, allega solo la parte che serve ancora.

> [!verifica]
> - [ ] Sai dire la differenza tra il limite di utilizzo e la lunghezza della chat.
> - [ ] Hai spostato una chat lunga in una nuova, partendo da un riassunto.
> - [ ] Sai dove guardare quando il limite si azzera, e cosa consuma di più nel tuo modo di usare Claude.
