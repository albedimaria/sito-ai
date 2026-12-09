---
# BOZZA dall'intervista del 06/12/2026: il testo va riletto e approvato da Alberto.
titolo: Una skill per il lavoro che rifai sempre uguale
descrizione: Quando ti accorgi di rispiegare a Claude le stesse regole per lo stesso lavoro, puoi farne una skill parlandoci in chat, senza scrivere codice.
lingua: it
gradino: affidare
ordine: 20
tempo: 30 min
serve: la lezione Prima di iniziare, con la creazione dei file attiva
stato: pubblicato
---

Le skill servono soprattutto per i lavori meccanici, quelli in cui ti serve sempre la stessa cosa fatta nello stesso modo, e il segnale che ne manca una è quando ti ritrovi a incollare lo stesso prompt o a rispiegare a Claude cosa guardare e cosa non vuoi, e le risposte cambiano comunque da una chat all'altra.

## Prima guarda se c'è già

Nella pagina **Plugin** (Plugins), con il filtro **Skills**, ci sono già le skill di Anthropic, per esempio quelle per i documenti Word, le presentazioni e i fogli di calcolo, che si accendono con un interruttore, e prima di crearne una nuova conviene chiedere a Claude se per il tuo lavoro ne esiste già una, o se basta il percorso: se il lavoro nasce da un libro, da un corso o dai video di qualcuno, la lezione giusta è [Una skill da quello che studi](/it/percorso/skill-da-fonti/).

## Come si crea

Per creare le skill Claude usa una sua skill che si chiama skill-creator, che c'è anche sul piano gratuito e che ti fa le domande sul tuo modo di lavorare, scrive il file `SKILL.md` con le istruzioni e mette insieme gli esempi e i file che gli dai, quindi a te resta da spiegare il lavoro come lo spiegheresti a una persona brava che non l'ha mai fatto.

> [!procedura]
> 1. Controlla in **Settings > Capabilities** che sia attiva l'opzione **Code execution and file creation** (nelle impostazioni nuove si chiama **Create and edit files**).
> 2. Apri una chat nuova, carica due esempi di risultato che ti andava bene e incolla il prompt qui sotto, completato.
> 3. Rispondi alle domande di Claude, e quando ha finito salva la skill che ti prepara.
> 4. Se ti dà un file zip, caricalo dalla pagina **Plugin** con **Aggiungi** (Add) e **Carica plugin** (Upload plugin).
> 5. Apri una chat nuova e chiedi il lavoro con le parole che useresti di solito, senza nominare la skill.

## Il prompt

```text
Voglio creare una skill per [il lavoro che rifai sempre uguale].
La userò quando [due o tre situazioni concrete], e non quando [un caso simile in cui non serve].
Ti ho caricato due esempi di risultato che mi andava bene: [cosa sono].
Non deve mai [quello che non vuoi, per esempio inventare dati o inviare qualcosa senza chiedere].
Fammi le domande che ti servono, una per messaggio, e prima di salvarla provala su un caso nuovo che ti do io.
```

Gli esempi pesano più delle spiegazioni, perché mostrano a Claude come deve venire il risultato, e la riga sul quando non usarla evita che la skill parta anche dove non c'entra.

> [!errore]
> **La skill che fa tutto.** Una skill che prova a coprire tre lavori diversi parte quando non deve e sbaglia quando deve, perché le istruzioni si pestano i piedi, quindi se il tuo lavoro ha pezzi che fai anche separatamente conviene farne due skill piccole, ognuna con il suo compito.

> [!errore]
> **La prova sul caso già visto.** Se provi la skill sugli stessi esempi che le hai dato funziona sempre, e non ti dice niente, quindi la prova va fatta su un caso nuovo, e se qualcosa non torna chiedi a Claude di aggiornare la skill e poi la ricarichi.

## Il mio caso

Per le candidature, a ogni annuncio rispiegavo a Claude cosa guardare e cosa non volevo, e le risposte cambiavano da un annuncio all'altro, così ho fatto `job-match`, da cui viene la skill della lezione [Leggere un annuncio contro il tuo profilo](/it/lavoro/annuncio/), una skill a cui incollo l'annuncio, o il link, e che lo confronta con il mio profilo, gli dà un punteggio su 100 con i punti che mancano, e mi prepara CV e lettera solo se glielo chiedo. Dentro la skill ci sono anche dei file, il profilo da cui parte e il registro delle candidature. Ne ho fatte altre per lo stesso motivo, come `cv-builder`, che adatta il CV partendo sempre dal mio modello, e `filo-materiale`, che smista il materiale didattico per il mio sito di appunti. Le mie stanno in Claude Code, ma si creano e funzionano allo stesso modo.

> [!approfondimento] Per chi ha Cowork su Mac, da Pro in su
> In Cowork su Mac puoi anche registrare lo schermo mentre fai il lavoro, parlando per spiegare le scelte, e Claude ti propone la skill da quello che ha visto: si fa dal **+** nella casella di testo con **Record a skill**, oppure da **Customize > Skills**. La registrazione dura una decina di minuti e cattura tutto quello che c'è sullo schermo, quindi prima chiudi le cose private e non scrivere password.

> [!approfondimento] Per chi usa Claude Code
> Le skill che accendi su claude.ai si caricano anche in Claude Code se entri con lo stesso account. In Claude Code una skill è una cartella con il suo `SKILL.md` in `~/.claude/skills/`, e basta chiedergli di crearne una per il lavoro che stai facendo, alla fine di una sessione in cui l'hai già fatto a mano, perché a quel punto il metodo ce l'ha già sotto gli occhi.

> [!esercizio]
> Pensa a un lavoro che hai chiesto a Claude almeno tre volte nell'ultimo mese, e trasformalo in una skill con il prompt di questa lezione.
> - Scegli un lavoro piccolo e ripetuto, per esempio rispondere a un tipo di mail o riassumere un verbale nel tuo formato.
> - Carica due esempi tuoi di risultato riuscito, anche presi da chat vecchie.
> - Provala su un caso nuovo e correggila finché il risultato non ti torna.

> [!verifica]
> - [ ] La skill nuova compare fra i tuoi plugin, nel filtro **Skills**.
> - [ ] Chiedendo il lavoro in una chat nuova, senza nominarla, Claude la usa.
> - [ ] Su un caso nuovo il risultato ha la forma degli esempi che le hai dato.
> - [ ] Su una richiesta simile ma diversa la skill non parte.
