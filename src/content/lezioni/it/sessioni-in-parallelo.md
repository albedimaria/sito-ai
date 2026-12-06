---
# BOZZA dall'intervista del 06/12/2026: il testo va riletto e approvato da Alberto.
titolo: Più sessioni insieme, con una che fa da PM
descrizione: Quando un progetto ha più parti, una sessione decide e ricontrolla e le altre lavorano ognuna sui suoi file, partendo da un brief scritto.
lingua: it
gradino: costruire
ordine: 19
tempo: 40 min
serve: la lezione Verificare e mettere online, e l'app desktop con un piano a pagamento
stato: pubblicato
---

Quando un progetto cresce, una chat sola diventa lenta e confusa, perché nella stessa conversazione si mescolano decisioni, contenuti e correzioni, quindi conviene aprire più sessioni di Claude Code nell'app desktop, con una che fa da PM, cioè decide l'ordine, tiene le decisioni e ricontrolla, e le altre che lavorano ognuna sulla sua parte, e la skill **sottochat** ti aiuta a dividere il lavoro e a scrivere il brief per ognuna.

## Quando conviene dividere

Conviene quando il lavoro ha almeno due parti che vanno avanti senza aspettarsi, e quando quelle parti toccano file diversi: se due sessioni devono cambiare gli stessi file, si pestano i piedi, e quel lavoro resta in una sessione sola. Ogni sessione consuma il piano per conto suo, quindi per un lavoro di un pomeriggio una chat basta.

> [!procedura]
> 1. Copia l'indirizzo di questo link: [skill sottochat](/scarica/sottochat/SKILL.md).
> 2. In Claude Code scrivi: «Installa come skill personale questo file: [indirizzo]», poi apri una sessione nuova, che farà da PM.
> 3. Nella sessione della PM scrivi «Usa la skill sottochat» e descrivi il progetto.
> 4. Controlla la tabella dei ruoli: ogni sottochat deve avere file suoi.
> 5. Apri una sessione nuova con **+ New** (Ctrl+N, o Cmd+N su Mac), e se il progetto è un repository attiva **Worktree** prima di partire.
> 6. Incolla il brief come primo messaggio.
> 7. Per vederle insieme, clic destro sulla sessione nella barra laterale, poi **Open in** e **Split view**.

## La PM e le sottochat

La PM non scrive contenuti: decide cosa viene dopo, aggiorna la SPEC, smista le richieste e ricontrolla quello che le sottochat dichiarano, perché una sottochat che dice «finito» va verificata come qualsiasi lavoro di Claude. Le sottochat lavorano sul loro perimetro, e quando trovano un problema nei file di un'altra non lo correggono: lo passano alla PM, che lo gira a chi se ne occupa. Le sessioni si mandano messaggi fra loro, e puoi chiedere a una di dire qualcosa a un'altra con parole normali.

## Il brief

Una sottochat parte senza sapere niente, quindi il primo messaggio deve reggersi da solo. Un brief, con le parti che la skill scrive per te, ha questa forma:

```text
Sei la chat che scrive le lezioni del sito. Rispondi alla chat PM, che decide cosa fare e in che ordine.
Il lavoro: le lezioni della coda, una per volta. Per ognuna verifichi i nomi dei menu sulla documentazione ufficiale, fai l'intervista con una domanda per messaggio, scrivi la lezione e fai passare build, controllo dei contenuti e test.
Finito vuol dire: gate verdi, pagina online che risponde, report alla PM.
Perimetro: le lezioni e le skill. Lo stile del sito è di un'altra chat.
La cartella è condivisa: mai cambiare ramo, mai stash, reset o force, committa solo i tuoi file.
Regole del testo: [stile, parole vietate, divieti].
Fermati per le domande alla persona; il resto lo decidi tu.
```

> [!errore]
> **Il push che porta su il lavoro degli altri.** Se le sessioni lavorano nella stessa cartella, quando una fa il push manda online anche i commit delle altre, compresi quelli non finiti. Nel mio sito è successo due volte, quindi prima del push si guarda cosa c'è di non pushato e lo si dice alla PM, oppure si danno alle sottochat i worktree, che tengono il lavoro separato.

> [!errore]
> **Il messaggio fermo.** Se due sessioni hanno modalità di permesso diverse, i messaggi fra loro possono restare in attesa della tua approvazione, e la sessione che li aspetta non va avanti. Se una sottochat sembra ferma, guarda se c'è un messaggio da approvare.

## Il mio caso

Questo sito lo faccio così: una sessione fa da PM e tiene la SPEC e la coda delle lezioni, una scrive le lezioni, che è quella che ha scritto anche questa, e un'altra cura lo stile del sito, e ognuna tocca file diversi. Su filoconduttore, il mio sito di appunti, la sessione principale orchestra e basta, e c'è una sessione per materia. Il metodo è nato a una finale di hackathon, dove in cinque ore facevo da postino fra cinque terminali, copiando i risultati dall'uno all'altro, e ho capito che il passaggio di informazioni andava dato alle sessioni.

> [!approfondimento] Per chi lavora su codice in parallelo
> Con più sottochat che scrivono codice, ognuna nel suo worktree, il lavoro finisce su rami separati e si unisce solo quando i controlli passano: la PM esegue i comandi di verifica scritti nel brief, prima nel ramo della sottochat e poi sul ramo principale. È il modo per non avere mai due sessioni sugli stessi file, al prezzo di dover unire i rami alla fine.

> [!esercizio]
> Prendi un progetto in corso con almeno due parti separate e organizzalo con una PM e una sottochat.
> - Scrivi la tabella dei ruoli e controlla che nessun file sia di due sessioni.
> - Fai partire la sottochat solo con il brief, senza spiegarle altro a voce.
> - Alla fine del primo pezzo, fai ricontrollare alla PM il report della sottochat con i comandi del brief.

> [!verifica]
> - [ ] Ogni sessione ha un perimetro di file suo, scritto nel brief.
> - [ ] La sottochat è partita dal brief senza bisogno di altre spiegazioni.
> - [ ] La PM ha ricontrollato il lavoro della sottochat prima di considerarlo finito.
> - [ ] Prima di ogni push hai guardato cosa c'era di non pushato.
