---
# BOZZA del 07/12/2026, scritta senza intervista: il testo e il caso vanno riletti e approvati da Alberto.
titolo: Quando esce un modello nuovo, rifai le istruzioni
descrizione: A ogni modello nuovo si rileggono le istruzioni, quelle dei progetti e le skill, si tolgono le regole scritte per i limiti del modello vecchio e si riscrivono in frasi normali quelle in maiuscolo, perché troppi vincoli frenano il modello nuovo.
lingua: it
gradino: affidare
ordine: 26
tempo: 30 min
serve: la lezione Creare una skill, e qualche settimana di istruzioni accumulate
stato: pubblicato
---

Le istruzioni che dai a Claude crescono piano piano, perché a ogni errore di Claude aggiungi una regola, e dopo qualche mese ti ritrovi con pagine di «MAI», di maiuscole e di frasi ripetute due volte per essere sicuro che le legga. Molte di quelle regole servivano a correggere un difetto del modello che usavi allora, e quando esce un modello nuovo il difetto spesso non c'è più mentre la regola resta, con il risultato che il modello nuovo, che segue le istruzioni con più attenzione, le prende alla lettera e lavora peggio.

## Cosa dice Anthropic

Nella guida sul prompting dei modelli recenti ([Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), consultata il 06/12/2026) Anthropic spiega che i modelli nuovi rispondono alle istruzioni più dei precedenti, quindi le regole scritte in modo aggressivo per farsi ascoltare da un modello vecchio adesso fanno scattare il comportamento anche quando non serve. Il consiglio è di abbassare i toni, cioè di scrivere «usa questo strumento quando…» dove prima c'era «CRITICO: DEVI usare questo strumento quando…», e di togliere le spinte che servivano a far lavorare di più un modello pigro, perché su un modello che si impegna già portano a fare troppo.

Da qui viene il metodo di questa lezione, che vale per qualsiasi modello nuovo e non per uno in particolare.

## Cosa rileggere

| dove | cosa guardare |
|---|---|
| le istruzioni personali, in **Impostazioni > Il tuo Claude > Istruzioni** | le regole che valgono per tutte le chat |
| le istruzioni di ogni progetto | le regole scritte per un lavoro, spesso dopo un errore preciso |
| le skill che hai creato o caricato | i passi pieni di «sempre» e «mai» |
| i file di regole che carichi nelle chat | gli elenchi che ripeti da mesi senza rileggerli |

## Le due famiglie di regole

Ogni regola che trovi appartiene a una di due famiglie, e il lavoro sta tutto nel distinguerle.

- **Le regole su di te e sul tuo lavoro**: chi sei, per chi scrivi, il tuo stile, le parole che non usi, come vuoi i file, cosa non deve mai uscire dal progetto. Queste restano, perché il modello nuovo non le può sapere.
- **Le regole sul modello**: «rileggi tutto prima di rispondere», «non fermarti a metà», «ricontrolla tre volte», le regole ripetute in due punti, le maiuscole e i punti esclamativi messi per farsi ascoltare. Queste erano toppe su un difetto, e vanno tolte o riscritte, poi si prova se il difetto c'è ancora.

Una regola sul modello si rimette solo se, dopo averla tolta, il problema torna, e in quel caso si riscrive come una frase normale con il perché, che a un modello recente basta.

> [!errore]
> **Tagliare senza provare.** Togliere metà delle regole e passare subito al lavoro importante vuol dire scoprire i buchi sul lavoro importante, mentre conviene provare le istruzioni nuove su due o tre richieste che conosci bene, confrontando il risultato con quello che ottenevi prima.

> [!errore]
> **Il divieto generico.** «Evita lo stile da AI» o «scrivi bene» non dicono niente a nessun modello, vecchio o nuovo, mentre una lista delle cose precise da non fare, come le frasi «non X, ma Y» o i titoli con una parola in corsivo, si può controllare.

## La skill rinnovo

La skill **rinnovo** (nell'app le skill si chiamano competenze) legge le istruzioni che le incolli, divide ogni regola fra quelle sul tuo lavoro e quelle sul modello, e ti propone una versione nuova con l'elenco di cosa ha tolto, cosa ha riscritto e perché, più tre prove da fare prima di sostituire le istruzioni vecchie.

> [!procedura]
> 1. Scarica [rinnovo.zip](/scarica/rinnovo.zip) e non aprirlo.
> 2. Su claude.ai vai in **Personalizza > Competenze** (Customize > Skills), premi **+ Crea competenza** e poi **Carica una competenza**.
> 3. Carica lo zip così com'è e controlla che **rinnovo** compaia nella lista, accesa.
> 4. Copia le istruzioni che vuoi rileggere e incollale in una chat nuova con il prompt qui sotto.

```text
Usa la skill rinnovo.
Sto usando un modello nuovo. Queste sono le istruzioni di [tutte le chat / il progetto X / la skill Y]:
[incollale]
Le cose che sbagliava il modello vecchio e che mi avevano fatto aggiungere regole:
[se le ricordi]
```

Conserva la versione vecchia in un file, così se la nuova lavora peggio torni indietro in un minuto.

> [!approfondimento] Se usi Claude Code
> Con Claude Code le istruzioni stanno nei file `CLAUDE.md`, nelle skill della cartella `.claude/skills` e nella memoria automatica, e crescono molto più in fretta che su claude.ai, perché ogni correzione durante il lavoro diventa una riga. Il metodo è lo stesso: si rilegge tutto a ogni modello nuovo, si tengono le regole sul lavoro e si tolgono quelle sul modello, e conviene farlo in una sessione dedicata, con le prove su un compito che conosci prima di tornare al lavoro.

## Il mio caso

Il 06/09/2026 ho riletto le mie istruzioni di Claude Code, e il file principale è passato da 183 a 90 righe, perché ripeteva a mano cose che le skill ormai dichiaravano da sole. [da confermare con Alberto: se la potatura del 06/09 è nata da un modello nuovo, o solo dal riordino delle skill.] Con Opus 5.5 ho dovuto cambiare le regole sull'estetica, perché a un modello senza una direzione di design la frase «evita il look da AI» non bastava e lo faceva solo passare da uno stile predefinito a un altro, mentre funzionava nominare i difetti precisi da evitare, come lo sfondo crema o le etichette numerate 01, 02, 03. [da confermare con Alberto: se racconta lui questo passaggio così.]

> [!esercizio]
> Scegli le istruzioni che usi di più, quelle personali o quelle di un progetto, e rileggile con la skill rinnovo.
> - Segna per ogni regola se riguarda te e il tuo lavoro o il modello.
> - Prova la versione nuova su due richieste che conosci bene e confronta i risultati con quelli di prima.
> - Rimetti solo le regole il cui problema è tornato, scritte come frasi normali con il perché.

> [!verifica]
> - [ ] Hai salvato la versione vecchia delle istruzioni in un file.
> - [ ] Nella versione nuova non ci sono regole in maiuscolo né regole ripetute.
> - [ ] Ogni regola rimasta riguarda te o il tuo lavoro, oppure ha un problema che hai visto tornare.
> - [ ] Hai provato la versione nuova su almeno due richieste prima di sostituirla.
