---
# BOZZA del 10/12/2026 dall'Help Center, dalla documentazione di Claude Code e dal sistema di memoria di Alberto, scritta senza intervista: il testo va riletto.
titolo: Come funziona la memoria
descrizione: Cosa Claude ricorda da solo, cosa devi chiedergli di ricordare, la differenza fra istruzioni, memoria e progetti, e dove mettere ogni informazione perché Claude la ritrovi.
lingua: it
gradino: chiedere
ordine: 10
tempo: 20 min
serve: la lezione Progetti e memoria
stato: pubblicato
---

Claude ricorda le cose in quattro posti diversi, e la maggior parte degli errori con la memoria nasce dal mettere un'informazione nel posto sbagliato, come una regola che vuoi sempre rispettata lasciata alla memoria, che la usa quando la ritiene utile.

## I quattro posti

| dove | chi lo scrive | quando lo usa Claude | cosa ci va |
|---|---|---|---|
| **Istruzioni** (Instructions), in **Impostazioni > Il tuo Claude** | tu | in tutte le chat | le regole da rispettare sempre, come il tono o la lunghezza delle risposte |
| **la memoria** | Claude, da solo o quando glielo chiedi | quando la ritiene utile alla domanda | quello che Claude ha imparato su di te e sul tuo lavoro |
| **il progetto** | tu | in tutte le chat del progetto | le istruzioni e i file di un lavoro preciso |
| **il second brain** | tu, con Claude | quando gli chiedi di leggerlo | le decisioni e le note che vuoi tenere tue, in file sul tuo computer |

La differenza che conta di più è fra istruzioni e memoria: le istruzioni le scrivi tu e valgono sempre, mentre la memoria la scrive Claude e la usa quando gli sembra pertinente, quindi una regola che non deve mai saltare va nelle istruzioni.

## Cosa salva da solo

La memoria è accesa di partenza sui piani Free, Pro, Max e Ultra. Claude la salva mentre chatti, come un insieme di argomenti separati, e se in una chat dici che una scadenza si è spostata la chat dopo lo sa già ([Help Center](https://support.claude.com/it/articles/11817273), consultato il 10/12/2026).

Il salvataggio automatico sceglie da solo cosa tenere, e quello che a te sembra importante può non finire in memoria. Quando una cosa deve restare, dillo in modo esplicito, per esempio «ricorda che le mail ai clienti le firmo con nome e cognome», e Claude la salva come voce sua.

## Rileggerla e correggerla

> [!procedura]
> 1. Apri **Impostazioni > Il tuo Claude** (Settings > Your Claude).
> 2. Alla voce **Memoria di Claude** premi **Apri** e leggi cosa ricorda di te.
> 3. Correggi le voci sbagliate e cancella quelle vecchie.
> 4. Se una voce è una regola che vuoi sempre rispettata, spostala nel campo **Istruzioni** della stessa pagina.

Nella stessa pagina ci sono i due interruttori: **Genera memoria dalle chat** decide se Claude salva, **Cerca e consulta le chat** decide se può cercare nelle chat vecchie quando glielo chiedi.

> [!errore]
> **Ripristinare invece di mettere in pausa.** Se spegni la memoria, Claude ti chiede se metterla in pausa o ripristinarla. **Pausa memoria** la conserva e smette di usarla, mentre **Ripristina memoria** cancella tutto, compresa la memoria dei progetti, e non si può annullare.

## La memoria nei progetti

Ogni progetto ha una memoria sua: dentro un progetto Claude usa quella del progetto insieme alla memoria delle chat fuori dai progetti, mai quella di altri progetti. Per un lavoro che deve restare isolato si spegne il collegamento alla memoria dell'account, come nella lezione [Progetti e memoria](/it/percorso/progetti-e-memoria/), e per una chat sola si spegne **Memoria** dal menu **+** prima del primo messaggio.

## La skill ricorda

La skill **ricorda** fa il passaggio esplicito a fine chat: rilegge la conversazione, propone al massimo sette voci da salvare, dice per ognuna se va in memoria, nelle istruzioni o nel progetto, e salva solo quello che confermi.

> [!procedura]
> 1. Scarica [ricorda.zip](/scarica/ricorda.zip) e non aprirlo.
> 2. Apri **Plugin** (Plugins) dal menu a sinistra, premi **Aggiungi** (Add) e poi **Carica plugin** (Upload plugin).
> 3. Carica lo zip così com'è e controlla che **ricorda** compaia fra i tuoi plugin, nel filtro **Skills**.
> 4. Alla fine di una chat in cui hai preso decisioni o corretto Claude, scrivi «usa la skill ricorda».

> [!approfondimento] Per chi usa Claude Code
> In Claude Code i posti hanno nomi diversi ma lo stesso schema ([documentazione](https://code.claude.com/docs/en/memory), consultata il 10/12/2026):
> - `~/.claude/CLAUDE.md` contiene le istruzioni che valgono in tutti i tuoi progetti;
> - `CLAUDE.md` nella cartella del progetto contiene le istruzioni di quel progetto, e si può condividere con chi ci lavora;
> - la memoria automatica è un indice, `MEMORY.md`, con le note che Claude scrive da solo dalle tue correzioni, e all'inizio di una sessione ne legge le prime 200 righe.
>
> La documentazione consiglia di tenere ogni `CLAUDE.md` sotto le 200 righe, perché un file più lungo viene seguito peggio. Anche qui la memoria automatica sceglie da sola, quindi le cose che devono restare si chiedono a parole: «salva in memoria che…».

## Il mio caso

Io uso la memoria in modo attivo. In Claude Code ho un file di istruzioni globali di un centinaio di righe con le regole che valgono in tutti i progetti, e una memoria di 131 note divise in otto temi, dove ogni nota contiene un fatto solo, il motivo e il modo di applicarlo. Quando una correzione mi sembra destinata a ripetersi chiedo a Claude di salvarla in memoria, e quando una nota diventa una regola fissa la sposto nelle istruzioni. Le decisioni sui progetti invece stanno nel mio second brain, come nella lezione [Il tuo second brain](/it/percorso/second-brain/), perché lì le posso leggere anch'io.

> [!esercizio]
> Apri **Memoria di Claude** e leggi le voci. Per ognuna decidi se è giusta, se è vecchia o se è una regola che dovrebbe stare nelle istruzioni, poi correggi, cancella o sposta. Alla fine della prossima chat usa la skill **ricorda** e confronta quello che propone con quello che Claude aveva già salvato da solo.

> [!verifica]
> - [ ] Sai dire per un'informazione se va nelle istruzioni, in memoria, nel progetto o nel second brain.
> - [ ] Hai letto la tua **Memoria di Claude** e corretto almeno una voce.
> - [ ] Hai chiesto a Claude di ricordare una cosa a parole, o con la skill **ricorda**, e l'hai ritrovata in **Memoria di Claude**.
