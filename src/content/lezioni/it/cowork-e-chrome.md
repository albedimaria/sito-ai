---
# BOZZA del 05/12/2026, dall'intervista con Alberto e dalla documentazione ufficiale: il testo va riletto e approvato da Alberto.
titolo: Affidare un compito intero, con Cowork e Claude in Chrome
descrizione: Invece di fare domande descrivi a Claude il risultato che vuoi, e lui lavora da solo sui file del tuo computer e sulle pagine del browser finché non te lo consegna.
lingua: it
gradino: affidare
ordine: 14
tempo: 30 min
serve: un piano a pagamento, l'app desktop di Claude, Google Chrome per la parte sul browser e la lezione Prima di iniziare
stato: pubblicato
---

Fino a qui hai chiesto a Claude risposte e file dentro una chat, mentre con Cowork gli affidi un compito intero, come compilare un modulo, mettere in ordine una cartella o raccogliere dati da dieci pagine diverse, e lui fa i passi da solo sul tuo computer e nel browser finché non ti consegna il risultato.

Questa lezione chiede un piano a pagamento, perché Cowork e Claude in Chrome ci sono solo da Pro in su ([Help Center](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)).

## Prima di cominciare

Ti servono tre cose: un piano Pro, Max o Ultra, l'app desktop di Claude aperta, che scarichi da [claude.com/download](https://claude.com/download), e Google Chrome se vuoi che Claude lavori nel tuo browser. Il lavoro di Cowork gira sui server di Anthropic e prosegue anche se chiudi il computer, ma quando il compito tocca una cartella del computer o il browser serve l'app desktop accesa.

## Come si affida un compito

Dal 16 settembre 2026 la chat e Cowork stanno diventando un unico Claude, e il cambio arriva agli account a tappe.

- Se nella casella del messaggio vedi le opzioni **Chat** e **Cowork**, scegli **Cowork** e descrivi il compito.
- Se non le vedi hai già la versione nuova, quindi scrivi il compito in una chat qualsiasi e Claude decide da solo come lavorare ([Help Center](https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude)).

Il compito si descrive come lo descriveresti a un collega, cioè con il risultato che vuoi alla fine, il materiale da usare e le cose che deve chiederti prima di fare, e Claude ti mostra il piano, lavora e ti fa vedere i passi mentre li fa, così puoi correggerlo a metà strada.

## Le cartelle del computer

Nell'app desktop puoi dare a Claude l'accesso a una cartella, e da lì legge, sistema e crea file senza che tu debba caricarli o scaricarli. Le cartelle a cui hai dato accesso le ritrovi in **Impostazioni** (Settings), sotto **Trusted folders**.

> [!errore]
> Claude può leggere, modificare e cancellare tutto quello che c'è nella cartella che gli dai, quindi crea una cartella apposta per il lavoro, tieni fuori i documenti con dati personali o finanziari e fai una copia dei file importanti prima di cominciare. Prima di cancellare per sempre un file in una cartella collegata Claude ti chiede il permesso, e tu devi scegliere **Allow**.

## Il browser

Quando il compito passa da un sito Claude apre le pagine, legge, clicca, scrive e compila i moduli, e lo può fare in due modi.

| browser | come funziona | quando usarlo |
|---|---|---|
| **il browser dell'app desktop** | si apre di fianco al compito, senza niente da installare, e non tocca le tue schede | quando vuoi lasciargli la parte sul web e continuare a lavorare |
| **Claude in Chrome** | lavora nel tuo Chrome, sulla pagina che hai davanti e con gli account a cui hai già fatto l'accesso | quando il lavoro è su una pagina che stai guardando |

Per scegliere quale usa apri **Impostazioni > Cowork** (Settings > Cowork), alla voce **Preferred browser** ([Help Center](https://support.claude.com/en/articles/16607400)).

> [!procedura]
> 1. Apri Chrome e cerca **Claude** nel Chrome Web Store, poi premi **Add to Chrome**.
> 2. Fai l'accesso con il tuo account Claude.
> 3. Premi l'icona del puzzle in alto a destra e la puntina accanto a **Claude**, così l'icona resta nella barra.
> 4. Concedi i permessi che l'estensione chiede.
> 5. Premi l'icona di Claude per aprire il pannello di fianco alla pagina, e scrivi il compito.

Il pannello laterale funziona come una sessione di Cowork, quindi ritrovi la conversazione nella cronologia anche dal sito e dal telefono. Claude in Chrome funziona solo su Chrome, sul computer, e non sugli altri browser né sul telefono ([Help Center](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome)).

## Quanto ti chiede prima di agire

Nella casella del messaggio c'è l'impostazione che decide quanto Claude si ferma a chiederti il permesso, e vale per tutta la conversazione.

| modalità | cosa fa | quando sceglierla |
|---|---|---|
| **Auto** | lavora senza fermarsi, e un controllo automatico guarda ogni azione prima che parta e blocca quelle rischiose | per i compiti ripetitivi che hai già provato |
| **Manual** | si ferma prima di ogni azione e tu scegli **Allow** o **Deny** | per i siti con soldi o dati personali, per i messaggi mandati a nome tuo e per la prima volta su un sito nuovo |
| **Skip all approvals** | lavora senza chiedere e senza nessun controllo | quasi mai |

Il pannello di Chrome parte in **Auto**, e se cambi modalità la tiene anche per le sessioni dopo ([Help Center](https://support.claude.com/en/articles/13364135-use-claude-cowork-safely)).

## Gli errori

> [!errore]
> **Una pagina dà istruzioni a Claude.** Un sito, un'email o un documento possono contenere istruzioni nascoste scritte apposta per far fare a Claude qualcosa che tu non hai chiesto, e si chiama prompt injection. Claude è addestrato a riconoscerle, ma il rischio resta, quindi sui siti dove hai fatto l'accesso o dove ci sono soldi usa **Manual**, e se vedi Claude aprire pagine o file che non hai nominato ferma il compito.

> [!errore]
> **Le password finiscono nella conversazione.** Claude è fatto per non vedere i campi delle password, i numeri delle carte e i codici usa e getta che scrivi nelle pagine, ma il riconoscimento non prende tutto, quindi le password le scrivi tu e nel compito non metti mai dati che non vuoi fargli vedere.

> [!errore]
> **Claude manda o compra da solo.** Inviare a nome tuo, pagare, cancellare e pubblicare sono azioni che non si annullano, quindi nel compito scrivi che per queste deve fermarsi e chiederti, e rileggi tu prima di dare il via.

## Il mio caso

Cowork non l'ho mai usato, perché lavoro sempre con Claude Code, che allo stesso modo apre le pagine e lavora nel mio Chrome. Lo uso soprattutto per due cose: le cose noiose e ripetitive che Claude sa fare meglio di me, come mettere online un sito o sistemare le impostazioni di un dominio, che io da solo non saprei fare e che quindi gli lascio per intero, e la compilazione dei moduli delle candidature, dove le domande sono sempre le stesse e, se sai già cosa scrivere, Claude le riempie al posto tuo.

## Farlo con la skill

La skill **compito** trasforma «fammi questa cosa» in un brief pronto da mandare: ti chiede il risultato finito, cosa deve chiederti prima di fare e come controllerai il lavoro alla fine, e i siti da usare li ricava da sola dal compito. Se il compito ha moduli da compilare ti aiuta anche a scrivere `risposte.md`, un file con le risposte che si ripetono, come la presentazione breve, le lingue e i link, che Claude legge invece di chiedertele.

> [!procedura]
> 1. Scarica [compito.zip](/scarica/compito.zip) e caricalo come nella lezione Prima di iniziare.
> 2. In una chat scrivi: «Usa la skill compito: vorrei che tu [cosa]».
> 3. Rispondi alle domande e copia il brief.
> 4. Scegli la modalità che la skill ti consiglia, incolla il brief e segui il lavoro almeno la prima volta.

> [!approfondimento] Se usi già Claude Code
> Claude Code si collega alla stessa estensione Claude in Chrome, ed è la strada che uso io: lo avvii con `claude --chrome`, oppure scrivi `/chrome` per controllare il collegamento e accenderlo per tutte le sessioni. Serve un piano Pro, Max, Ultra, Team o Enterprise e l'accesso fatto con `/login`, e funziona anche con Edge e con gli altri browser basati su Chromium ([documentazione di Claude Code](https://code.claude.com/docs/en/chrome)).

> [!approfondimento] Quando Claude usa tutto il computer
> Sui piani Pro, Max e Ultra Claude può anche usare le app del computer, cliccando e scrivendo sullo schermo come faresti tu. Ti chiede il permesso per ogni app, ma non ha le protezioni delle cartelle collegate, compresa quella sulla cancellazione dei file, quindi conviene partire da compiti piccoli e bloccare le app con dati sensibili, come la banca ([Help Center](https://support.claude.com/en/articles/13364135-use-claude-cowork-safely)).

> [!approfondimento] Se lavori in un'azienda con Team o Enterprise
> Sui piani Team ed Enterprise è l'amministratore che decide se Cowork e Claude in Chrome sono attivi, quali siti si possono usare e se la modalità **Auto** è disponibile, e su Enterprise i compiti partono in **Manual**. Se non trovi una funzione, chiedi all'amministratore.

> [!esercizio]
> Pensa a un lavoro ripetitivo che fai al computer almeno una volta al mese, come compilare lo stesso modulo, scaricare documenti da un sito o mettere in ordine i file di una cartella, e affidalo a Claude con la skill compito.
> - Scegli un lavoro dove un errore si corregge senza danni, e lascia per dopo quelli con soldi o messaggi a nome tuo.
> - La prima volta usa **Manual** e guarda cosa fa, poi passa ad **Auto** quando ti fidi.
> - Alla fine confronta il risultato con quello che avresti fatto tu, e aggiungi al brief quello che mancava.

> [!verifica]
> - [ ] Hai affidato un compito, scegliendo **Cowork** nella casella o scrivendolo in una chat della versione nuova.
> - [ ] Hai dato a Claude l'accesso a una cartella fatta apposta, senza documenti sensibili.
> - [ ] Hai installato Claude in Chrome, oppure hai scelto il browser dell'app in **Impostazioni > Cowork**.
> - [ ] Sai passare da **Auto** a **Manual** e sai quando farlo.
> - [ ] Il tuo brief dice a Claude di fermarsi prima di inviare, pagare, cancellare o pubblicare.
