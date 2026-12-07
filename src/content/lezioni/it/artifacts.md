---
# BOZZA del 05/12/2026, scritta dalla documentazione ufficiale più il caso di Alberto: il testo va riletto e approvato da Alberto.
titolo: Gli artifacts, da mandare con un link
descrizione: Quando quello che chiedi a Claude va fatto vedere a qualcun altro, un documento, una presentazione o una pagina, Claude lo costruisce di fianco alla chat e tu lo condividi con un link o lo esporti in Word, PDF o PowerPoint.
lingua: it
gradino: affidare
ordine: 11
tempo: 20 min
serve: la lezione Prima di iniziare
stato: pubblicato
---

Un artifact è quello che Claude costruisce per te quando il risultato va messo davanti a qualcun altro, come un documento per un cliente, una presentazione per una riunione o una pagina con gli orari di un corso, e invece di restare nel testo della chat si apre in un pannello di fianco, dove lo modifichi, lo esporti e lo condividi con un link.

## Prima di cominciare

Gli artifacts funzionano solo se è accesa l'opzione che permette a Claude di creare file. Su claude.ai apri **Settings > Capabilities** e controlla che **Create and edit files** sia acceso.

## I tre modelli del piano gratuito

| modello | a cosa serve | si esporta in |
|---|---|---|
| **Docs** | un testo da leggere, come una proposta o un riepilogo | Word, PDF, Markdown, Google Docs |
| **Slides** | una presentazione | PowerPoint, PDF, Google Slides |
| **Design** | una pagina o un volantino da guardare | PDF, PowerPoint, HTML, zip |

Per crearne uno premi **Output** nella casella del messaggio e scegli il modello, oppure chiedi a Claude in una chat qualsiasi e lui crea l'artifact da solo quando il risultato è lungo e fatto per essere riusato. Tutti gli artifacts finiscono nella scheda **Artifacts**, su claude.ai/artifacts, anche quelli fatti dall'app sul telefono.

Per le presentazioni c'è già la lezione Le slide con Claude, con una skill apposta, mentre qui si parte da tutto il resto.

## Modificarlo

Puoi chiedere le modifiche a Claude nella chat, oppure in un documento selezioni un pezzo di testo e premi **Edit with Claude** per cambiare solo quello.

> [!errore]
> Se modifichi un messaggio che avevi già mandato, Claude apre un ramo nuovo della chat con artifacts suoi, e le modifiche fatte nel ramo vecchio restano là. Per cambiare un artifact scrivi un messaggio nuovo in fondo alla chat.

## Condividerlo

Un artifact nasce privato, quindi lo vedi solo tu finché non decidi di mandarlo.

> [!procedura]
> 1. Apri l'artifact e premi **Share**.
> 2. Sotto **Who has access** scegli **Anyone with the link**.
> 3. Copia il link e mandalo.
> 4. Per toglierlo a tutti torni su **Share** e scegli **Only you**.

Dallo stesso menu puoi scegliere cosa può fare chi lo riceve, cioè solo guardare e commentare con **Viewer**, commentare e scaricare i file con **Commenter** oppure modificare con **Editor**. In beta c'è anche l'invito per email, fino a cinquanta persone per artifact, ma chi viene invitato deve avere un account Claude con quell'indirizzo.

> [!errore]
> Un documento condiviso con il link si apre solo a chi ha fatto l'accesso a un account Claude. Se lo mandi a un cliente che non usa Claude, esportalo in PDF con **Export** e manda il file.

Le impostazioni di condivisione si cambiano solo dal sito o dall'app per computer, perché l'app sul telefono non le ha.

## Il mio caso

Io gli artifacts li uso poco, e quasi sempre come prima versione di un sito: lo faccio costruire come artifact, così ho subito un link facile da mandare a chi deve vederlo, e solo dopo passo al sito da mettere online, con tutto il lavoro di pubblicazione che trovi nella lezione [Verificare e mettere online](/it/percorso/verificare-e-pubblicare/). L'unica altra volta che li ho usati è stata per un piccolo gioco da usare sul computer.

Quando passo dall'artifact al sito chiedo a Claude un prompt di passaggio, cioè un messaggio che riassume cosa abbiamo deciso e cosa c'è da fare, e lo incollo in una chat nuova. Se l'artifact è fatto con il modello **Design** c'è una strada più comoda, perché da **Export** puoi scegliere **Handoff to Claude Code** e il lavoro passa a Claude Code già pronto, senza riassunti da copiare.

## Farlo con la skill

La skill **pagina** ti chiede chi riceverà l'artifact, cosa deve fare dopo averlo letto e che materiale hai, ti propone il modello giusto, lo costruisce e alla fine ti spiega come condividerlo.

> [!procedura]
> 1. Scarica [pagina.zip](/scarica/pagina.zip) e caricalo come nella lezione Prima di iniziare.
> 2. In una chat nuova carica il materiale, per esempio appunti, date o un documento vecchio, e scrivi: «Usa la skill pagina: devo mandare a [chi] [cosa]».
> 3. Rispondi alle domande e conferma il riassunto.
> 4. Controlla l'artifact, chiedi le modifiche e poi condividilo o esportalo.

> [!approfondimento] Con un piano a pagamento
> Da Pro in su ci sono altri modelli: **Data** per i grafici e le dashboard, e in beta **Sheets** per i fogli di calcolo e **Whiteboards** per le lavagne. Un artifact può anche salvare dati, fino a 100 MB, per esempio le risposte a un modulo o una lista che più persone aggiornano, e può collegarsi alle tue app, come Google Calendar, Asana o Slack, dove ognuno usa i propri collegamenti. Infine un artifact può usare Claude al suo interno, senza nessuna chiave da configurare, e chi lo usa consuma i limiti del proprio piano, non del tuo ([Help Center](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)).

> [!approfondimento] Se lavori in un'azienda con Team o Enterprise
> Su Team ed Enterprise puoi condividere l'artifact solo con le persone che inviti o con tutta l'azienda, e il link aperto a chiunque funziona solo se l'amministratore ha acceso **External sharing**. C'è anche il modello **Motion**, in beta, per le animazioni da esportare in video MP4.

> [!approfondimento] Se hai artifacts vecchi
> Gli artifacts creati prima del 16 settembre 2026 si condividono in un altro modo, con **Publish**, che li rende pubblici con un link, e **Unpublish**, che non si può annullare ([Help Center](https://support.claude.com/en/articles/9547008)).

> [!esercizio]
> Pensa a una cosa che nei prossimi giorni devi mandare a qualcuno, come un riepilogo, un programma o una proposta, e invece di scriverla in un messaggio fattela costruire come artifact con la skill pagina.
> - Parti da materiale tuo, anche disordinato, come appunti o una vecchia email.
> - Prima di mandarla rileggila come la leggerà chi la riceve e chiedi a Claude le modifiche.
> - Condividila con il link o esportala in PDF, e mandala.

> [!verifica]
> - [ ] **Create and edit files** è acceso.
> - [ ] Hai creato un artifact con **Output** o con la skill pagina.
> - [ ] L'hai condiviso con **Anyone with the link** e aperto il link per controllare che si veda, oppure l'hai esportato in PDF.
> - [ ] Sai tornare a **Only you** per toglierlo.
