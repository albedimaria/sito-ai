---
# BOZZA del 06/12/2026, dall'intervista con Alberto, dalla chat del widget e dalla pagina di pausa nel vault: il testo va riletto e approvato da Alberto.
titolo: App veloci fai-da-te
descrizione: Quando ti serve un piccolo strumento puoi chiederlo a Claude come lo vuoi tu invece di cercare un'app da scaricare o pagarne la versione premium.
lingua: it
gradino: costruire
ordine: 35
tempo: 30 min
serve: l'app desktop di Claude con un piano a pagamento e la lezione Il primo progetto nella scheda Code
stato: pubblicato
---

Prima di cercare un'app, scaricarla o pagarne la versione premium puoi chiedere a Claude lo strumento esattamente come lo vuoi, e se è una cosa piccola in poco tempo ce l'hai, fatta su misura e senza niente di esterno da installare.

Questa lezione usa Claude Code come le due lezioni prima, quindi chiede un piano a pagamento, e chi ha il piano gratuito trova in fondo la strada con un artifact.

## I miei due casi

Volevo vedere insieme l'ora di Bogotá e quella di Roma senza aprire niente, quindi nella scheda Code ho chiesto un widget piccolissimo per il desktop e ho mandato uno screenshot come riferimento, e in meno di mezz'ora avevo una capsula semitrasparente con le cifre delle vecchie sveglie digitali, che parte con Windows e resta attaccata al desktop. È una cosa banale, e proprio per questo mi ha fatto capire quanto conviene chiedere invece di cercare.

Il secondo caso è pausa, un'app Android che quando apro un social mi fa aspettare quindici secondi prima di entrare, e l'ho rifatta da zero perché OneSec, che fa la stessa cosa, nella versione gratuita copre una sola app e per la seconda chiede il premium. Il codice è pubblico su [GitHub](https://github.com/albedimaria/pausa).

## Quando conviene

Conviene quando lo strumento fa una cosa sola, serve a te e non deve stare su un negozio di app, come un orologio, un timer, un promemoria che compare a un'ora fissa, un convertitore o un blocco come quello di pausa. Per un'app da vendere o da far usare a molte persone il lavoro è un altro, e parte dalla lezione Il primo progetto nella scheda Code.

## Farlo con la skill

La skill **app** ti chiede cosa deve fare lo strumento, dove deve girare, come lo vuoi vedere e quando deve partire, controlla se esiste già qualcosa di gratuito che fa la stessa cosa e ti lascia la scelta, scrive la `SPEC.md` con i controlli e costruisce provando l'app come la userai tu.

> [!procedura]
> 1. Copia l'indirizzo di questo link: [skill app](/scarica/app/SKILL.md).
> 2. In Claude Code scrivi: «Installa come skill personale questo file: [indirizzo]», poi apri una sessione nuova.
> 3. Nella scheda **Code** dell'app desktop apri una cartella vuota, per esempio `Documenti/app/orologio`.
> 4. Scrivi: «Usa la skill app: vorrei [cosa deve fare]», e allega uno screenshot di riferimento se ce l'hai.
> 5. Rispondi alle domande, approva la `SPEC.md` e lascia lavorare Claude.
> 6. Prova lo strumento e chiedi le modifiche una per messaggio, come ho fatto io con i due punti dell'orologio che lampeggiavano.

## Gli errori

> [!errore]
> **Copiare l'app che sostituisci.** Rifare per te la funzione di un'app esistente va bene, mentre il nome, il logo, la grafica e i testi sono dell'originale, quindi la tua versione ha un nome suo e uno stile suo, come pausa rispetto a OneSec.

> [!errore]
> **Dare permessi senza sapere a cosa servono.** Uno strumento che tocca il sistema, come pausa che deve accorgersi di quale app stai aprendo, chiede permessi speciali, quindi fatti spiegare da Claude a cosa serve ognuno e attivali tu dalle impostazioni.

> [!errore]
> **Costruire una cosa che esiste già gratis.** Per il widget Claude mi ha proposto anche Rainmeter, un programma gratuito per i widget del desktop, e se ti basta una cosa già pronta conviene installarla e tenere Claude Code per quello che non trovi.

> [!approfondimento] Se hai il piano gratuito
> Senza Claude Code puoi chiedere lo strumento in una chat come artifact, cioè come una pagina che si apre di fianco alla conversazione e che tieni aperta nel browser, per esempio un orologio con due città, un timer o un convertitore. Come si fa lo trovi nella lezione Gli artifacts, da mandare con un link.

> [!approfondimento] Per un'app sul telefono
> Un'app Android fatta per te non passa dal Play Store: Claude Code prepara il file `.apk`, tu lo copi sul telefono e lo installi dopo aver permesso l'installazione da quella fonte nelle impostazioni. Per iPhone la strada è più lunga, perché serve un Mac con Xcode, e conviene chiedere a Claude se basta una pagina web da aggiungere alla schermata Home.

> [!esercizio]
> Pensa a un'app o a un'estensione che usi ogni giorno per una cosa sola, oppure a una che ti chiede il premium per la funzione che ti serve, e fatti costruire la tua versione con la skill app.
> - Scegli una funzione piccola, che si descrive in una frase.
> - Manda uno screenshot di uno stile che ti piace, anche di un'app che non c'entra.
> - Usala per una settimana e chiedi le modifiche che ti vengono in mente mentre la usi.

> [!verifica]
> - [ ] Hai scritto in una frase cosa deve fare lo strumento.
> - [ ] Hai controllato con Claude se esiste già qualcosa di gratuito.
> - [ ] La `SPEC.md` ha i controlli e Claude li ha passati provando lo strumento.
> - [ ] Lo strumento ha un nome e uno stile suoi.
> - [ ] Sai come aprirlo, chiuderlo e farlo partire da solo.
