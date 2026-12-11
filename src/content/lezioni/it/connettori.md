---
# BOZZA del 06/12/2026, dall'intervista con Alberto e dalla documentazione ufficiale: il testo va riletto e approvato da Alberto.
titolo: Collegare Claude alla posta, al calendario e ai documenti
descrizione: Con un connettore Claude legge e usa i servizi che usi già, come Gmail, Google Calendar o Drive, e tu decidi cosa può vedere e cosa deve chiederti prima di fare.
lingua: it
gradino: affidare
ordine: 15
tempo: 20 min
serve: la lezione Prima di iniziare
stato: pubblicato
---

Finché Claude vede solo quello che carichi nella chat devi copiare tu le mail, le date e i documenti, mentre con un connettore Claude entra nel servizio che usi già, come la posta, il calendario o Drive, e prende da solo quello che gli serve per rispondere o per fare il lavoro.

I connettori ci sono su tutti i piani, anche quello gratuito ([Help Center](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)).

## Connettori e MCP

Un connettore è il collegamento fra Claude e un servizio, e funziona con MCP, cioè il modo standard con cui un servizio si fa usare da Claude. Per chi non programma basta sapere che i connettori della directory sono MCP già pronti, che si accendono con un clic e un accesso, e che MCP diventa una parola da conoscere solo quando il servizio che ti serve non è nella directory.

## Collegare un servizio

> [!procedura]
> 1. Apri **Plugin** (Plugins) dal menu a sinistra, oppure vai su claude.ai/plugins, e scegli il filtro **Connettori**.
> 2. Cerca il servizio, per esempio Gmail, fra **Più utilizzati** o con la casella **Cerca**.
> 3. Apri la sua pagina, leggi cosa può fare e a quali indirizzi può mandare dati, e premi **Aggiungi** (Add).
> 4. Nel riquadro **Connettori** della stessa pagina premi **Collega** (Connect), fai l'accesso con l'account del servizio e concedi i permessi.

Un connettore che hai già aggiunto ma è spento lo trovi in **Impostazioni > Plugin**, sotto **Non attivi**, con il pulsante **Collega**.

Per usarlo in una chat premi **+** in basso a sinistra, passa su **Plugin** e accendi l'interruttore del servizio, poi scrivi la richiesta, per esempio «trova le mail di questa settimana su [argomento] e fammi un riepilogo», e Claude usa il connettore quando serve senza che tu debba nominarlo.

Claude vede quello che vede il tuo account nel servizio e niente di più, quindi se un file o una cartella non li puoi aprire tu non li apre neanche lui.

## Il mio caso

Io uso solo Claude Code, dove tengo collegati i servizi con cui costruisco, come il database, l'hosting e gli strumenti di design, e così Claude ci lavora dentro al posto mio anche quando io quel servizio non lo conosco, come succede con i deploy della lezione Affidare un compito intero.

## Farlo con la skill

La skill **collega** ti chiede cosa vuoi fare, con quale servizio e se Claude deve solo leggere o anche agire, trova il connettore giusto, ti spiega cosa potrà leggere e modificare e ti propone una prima prova che legge e basta.

> [!procedura]
> 1. Scarica [collega.zip](/scarica/collega.zip) e caricalo come nella lezione Prima di iniziare.
> 2. In una chat scrivi: «Usa la skill collega: vorrei che Claude [cosa] con [servizio]».
> 3. Rispondi alle domande e segui i passi.
> 4. Fai la prima prova e controlla il risultato nel servizio.

## Gli errori

> [!errore]
> **Una mail dà ordini a Claude.** Quando Claude legge la tua posta legge anche le mail di sconosciuti, e una di queste può contenere istruzioni scritte apposta per fargli fare qualcosa che tu non hai chiesto, quindi le prime richieste falle solo di lettura e, prima di mandare, cancellare o creare qualcosa, chiedi a Claude di mostrarti cosa sta per fare.

> [!errore]
> **Un account di lavoro che non si collega.** Con un account di lavoro o della scuola il collegamento può fermarsi finché l'amministratore non dà il permesso, e in quel caso la strada è chiederlo a chi gestisce gli account, oppure usare un account personale per le cose personali.

> [!errore]
> **Connettori dimenticati.** Ogni connettore acceso è una porta aperta sui tuoi dati, quindi togli quelli che non usi più dalla pagina **Plugin**, con il menu **...** sulla riga del servizio e poi **Rimuovi** (Remove).

> [!approfondimento] Se il servizio non è nella directory
> Puoi aggiungere un connettore personalizzato dalla pagina **Plugin**, con il menu **Aggiungi** (Add), incollando l'indirizzo del server MCP che ti ha dato il servizio. Sul piano gratuito se ne può aggiungere uno solo, e visto che Anthropic non li controlla conviene usare solo quelli pubblicati da chi gestisce il servizio. Per le cose che stanno sul tuo computer, come un programma installato, servono invece le estensioni dell'app desktop, in **Impostazioni > App desktop** (Settings > Desktop app), alla voce **Extensions** ([Help Center](https://support.claude.com/en/articles/11725091)).

> [!approfondimento] Con un piano a pagamento
> Su Pro, Max e Ultra puoi dire a Claude di chiederti il permesso prima di usare uno strumento preciso, per esempio quello che manda le mail. L'impostazione si trova fra quelle del connettore, e i passaggi aggiornati sono nell'Help Center ([Help Center](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)).

> [!approfondimento] Se lavori in un'azienda con Team o Enterprise
> L'amministratore decide quali connettori sono disponibili e può permettere a un connettore di leggere ma non di scrivere, per esempio cercare nella posta senza poter mandare mail. Se un connettore non c'è, dalla sua pagina nella directory puoi premere **Request** per chiederlo.

> [!esercizio]
> Pensa a una cosa che fai copiando a mano da un servizio a Claude, come incollare le mail per farle riassumere o le date del calendario per organizzare la settimana, e collega quel servizio con la skill collega.
> - Comincia da una richiesta che legge e basta, e controlla la risposta nel servizio.
> - Quando ti fidi prova un'azione piccola, come una bozza di mail che mandi tu.
> - Dopo una settimana scollega quello che non hai usato.

> [!verifica]
> - [ ] Hai collegato un servizio dalla pagina **Plugin**, con il filtro **Connettori**.
> - [ ] Sai accenderlo in una chat da **+**, **Plugin** e **Connettori**.
> - [ ] La prima richiesta era solo di lettura e hai controllato il risultato nel servizio.
> - [ ] Sai dove si scollega un connettore.
