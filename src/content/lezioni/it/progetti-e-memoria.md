---
# BOZZA dall'intervista del 05/12/2026: il testo va riletto e approvato da Alberto.
titolo: Progetti e memoria
descrizione: Quando un lavoro dura nel tempo si apre un progetto, con le istruzioni, i file e un file di stato che tiene insieme più chat, così puoi lavorare a più parti in parallelo senza rispiegare tutto.
lingua: it
gradino: chiedere
ordine: 9
tempo: 30 min
serve: la lezione Passare a Claude, per il file chi-sono.md
stato: pubblicato
---

Una chat basta per una domanda o per una cosa piccola, mentre un lavoro che dura settimane, come un cliente, un corso o un sito, ha bisogno di un progetto, cioè di un posto dove le istruzioni e i file si caricano una volta e valgono per tutte le chat che apri lì dentro.

## Chat, progetto e memoria

| cosa | a cosa serve | cosa ricorda |
|---|---|---|
| la chat | una domanda, una cosa piccola | solo quello che c'è nella chat |
| il progetto | un lavoro che dura nel tempo | le istruzioni e i file del progetto, in tutte le sue chat |
| la memoria | come vuoi essere trattato in generale | quello che Claude ha imparato su di te, diviso per progetto |

## Perché più chat nello stesso progetto

Un lavoro complesso ha più parti, e tenerle in una chat sola la allunga finché Claude comincia a confondere i pezzi. Conviene aprire una chat per parte, per esempio proposta, email e materiale per un cliente, e il progetto serve a dare a tutte lo stesso contesto. Con le chat separate puoi anche lavorare in parallelo: mentre una prepara il materiale, in un'altra finestra scrivi l'email, e il lavoro resta in ordine perché sai dove sta ogni cosa.

> [!errore]
> Le chat di un progetto leggono le istruzioni e i file, ma non si leggono fra loro, quindi quello che decidi in una chat le altre non lo sanno finché non lo metti in un file del progetto.

Per questo il contesto comune sta in un file, `stato.md`, che dice a che punto è ogni parte e quali decisioni hai preso. A fine chat chiedi a Claude di aggiornarlo e sostituisci il file vecchio tra i file del progetto.

## Il mio caso

Tutti i miei lavori sono organizzati così, e di chat singole ne apro solo per le cose piccole. Questo sito, per esempio, ha una chat che decide e tiene il filo, e altre chat che costruiscono le singole parti in parallelo, mentre il sito di appunti per i miei studenti ha una chat principale che smista e una chat per ogni materia. Io lo faccio con Claude Code, ma il metodo è lo stesso che trovi qui con i progetti di claude.ai.

## Creare il progetto con la skill

La skill **istruzioni** ti fa le domande sul lavoro e ti consegna tre testi: le istruzioni del progetto, il primo `stato.md` e l'elenco delle chat da aprire, ognuna con il suo primo messaggio.

> [!procedura]
> 1. Scarica [istruzioni.zip](/scarica/istruzioni.zip) e caricalo come nella lezione Prima di iniziare.
> 2. In una chat nuova carica `chi-sono.md` e scrivi: «Usa la skill istruzioni: voglio preparare un progetto per [il tuo lavoro]».
> 3. Rispondi alle domande e conferma il riassunto.
> 4. Su claude.ai apri **Progetti** (Projects), poi **Nuovo progetto** (New project), e dagli un nome.
> 5. Nella pagina del progetto, accanto a **Istruzioni** (Instructions), premi **Modifica**, incolla le istruzioni e salva.
> 6. Carica `stato.md` e il materiale tra i file del progetto, con il **+** sulla destra.
> 7. Apri una chat per ogni parte dell'elenco, incollando il primo messaggio che ti ha dato la skill.

Il piano gratuito permette fino a cinque progetti, che bastano per cominciare.

## La memoria nei progetti

Ogni progetto ha una memoria sua, separata da quella degli altri progetti, e Claude ci aggiunge quello che ricorda di te dalle chat fuori dai progetti. Se un lavoro deve restare isolato, per esempio quello di un cliente, nella pagina del progetto apri **Memoria** (Memory) con **Visualizza** e spegni **Usa la memoria dell'account** (Use account memory). Per una chat che non deve finire nella memoria, prima del primo messaggio spegni **Memoria** dal menu **+** della chat. Come la memoria si riempie, e come chiederle di ricordare una cosa, è nella lezione [Come funziona la memoria](/it/percorso/come-funziona-la-memoria/).

> [!approfondimento] Con un piano a pagamento
> Su Pro, Max e Ultra quando i file di un progetto si avvicinano al limite di quello che Claude può leggere in una volta, Claude passa da solo a una modalità di ricerca nei file e la capacità del progetto cresce fino a dieci volte.

> [!approfondimento] Se hai la versione nuova dei progetti
> Su Pro, Max e Ultra sta arrivando a scaglioni una versione nuova dei progetti, in beta: il progetto diventa una conversazione che coordina, tu descrivi il lavoro e Claude lo divide da solo in più thread che lavorano in parallelo nel cloud, anche a computer chiuso. È il metodo di questa lezione fatto da Claude, con il file di stato e le chat separate gestiti in automatico. Su claude.ai la trovi nella pagina del progetto, nel riquadro **Lascia che Claude coordini questo progetto** con il pulsante **Inizia**; nella scheda Code dell'app desktop si apre da **Projects** con l'interruttore **Project coordinator**. I thread in parallelo consumano il piano più in fretta, e per ora i progetti nuovi non si possono condividere ([Help Center](https://support.claude.com/en/articles/9517075-what-are-projects), [documentazione](https://code.claude.com/docs/en/claude-projects)).

> [!esercizio]
> Scegli un lavoro che ti porterà via più di qualche giorno, come un cliente, un esame o un trasloco, e aprigli un progetto con la skill istruzioni.
> - Dividi il lavoro in due o tre parti e apri una chat per ognuna, con un nome che la riconosce.
> - A fine giornata scrivi «aggiornamento» nella chat su cui hai lavorato e sostituisci `stato.md`.
> - Dopo qualche giorno apri una chat nuova e controlla che Claude sappia dove sei rimasto.

> [!verifica]
> - [ ] Il progetto ha le istruzioni e, tra i file, `stato.md` e il materiale.
> - [ ] Hai una chat per ogni parte del lavoro, con un nome che la riconosce.
> - [ ] In una chat nuova del progetto, Claude sa di cosa si tratta senza che tu lo rispieghi.
> - [ ] A fine chat hai scritto «aggiornamento» e sostituito `stato.md` con quello nuovo.
