---
# BOZZA dall'intervista del 26-27/11/2026: il testo va riletto e approvato da Alberto.
titolo: Passare a Claude da ChatGPT o Gemini
descrizione: Un file tuo con chi sei e come vuoi le risposte, da portare su Claude e su qualsiasi altra AI, più quello che serve per spostare i GPT e le conversazioni importanti.
lingua: it
gradino: chiedere
ordine: 8
tempo: 30 min
serve: la lezione Prima di iniziare e l'accesso all'AI che usavi prima
stato: pubblicato
---

Le AI non si passano la memoria fra loro e non esiste ancora uno standard che lo faccia, quindi il modo più solido per cambiare è tenere le tue informazioni in un file tuo, `chi-sono.md`, che incolli dove ti serve e che resta tuo anche se un giorno cambi di nuovo.

## Cosa si porta e cosa no

| cosa | si porta? | come |
|---|---|---|
| la memoria | sì | con il file `chi-sono.md` e l'import della memoria di Claude |
| le istruzioni personalizzate | sì | dentro lo stesso file |
| i GPT e i Gem | sì, a mano | ognuno diventa un progetto di Claude |
| le conversazioni | no | si riassumono quelle importanti e il riassunto va in un progetto |

## Il file chi-sono.md

La skill **profilo** prende quello che l'AI di prima sa di te, ti chiede quello che manca e ti consegna il file.

> [!procedura]
> 1. Scarica [profilo.zip](/scarica/profilo.zip) e caricalo come nella lezione Prima di iniziare.
> 2. In una chat nuova scrivi: «Usa la skill profilo: sto passando a Claude da [ChatGPT / Gemini]».
> 3. Claude ti dà un prompt da incollare nell'AI di prima: incollalo, copia la risposta e riportala a Claude.
> 4. Rispondi alle domande che mancano, rileggi il file e scaricalo.

Se preferisci scriverlo a mano, questo è il modello:

```markdown
# Chi sono
[lavoro e contesto, due o tre righe]

## Su cosa lavoro
- [progetto o tema]: [una riga]

## Come rispondermi
- [lunghezza, tono, lingua, formato]

## Da evitare
- [cosa ti dà fastidio nelle risposte]

## Da sapere sempre
- [strumenti, vincoli, termini del tuo lavoro]
```

> [!errore]
> Nel file non vanno password, dati sanitari o dati di altre persone, perché finisce nella memoria di una piattaforma che non controlli.

## Dove metterlo

**Nella memoria di Claude.** Claude ha un import ufficiale della memoria, su tutti i piani: apri **Impostazioni > Il tuo Claude** (Settings > Your Claude), alla voce **Importa memoria da altri provider AI** premi **Importa** e incolli il file. Claude lo divide in voci che puoi rivedere una per una. La funzione è ancora segnata come sperimentale e tiene soprattutto le informazioni di lavoro ([Help Center](https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude)).

**In un progetto.** Ogni GPT o Gem che usavi diventa un progetto di Claude: le sue istruzioni vanno nelle istruzioni del progetto e i suoi file tra i file del progetto. Per le conversazioni importanti chiedi all'AI di prima di riassumerle, una per una, e carica i riassunti nel progetto giusto. Come si costruisce un progetto è nella lezione [Progetti e memoria](/it/percorso/progetti-e-memoria/).

**In un'altra AI.** Lo stesso file funziona nelle istruzioni personalizzate di ChatGPT o di Gemini, ed è il motivo per tenerlo fuori dalle piattaforme.

<!-- Da verificare: Gemini importa anche le chat, ma secondo TechRadar non nello Spazio economico europeo. Se è confermato sulla pagina di Google, aggiungere una riga. -->

> [!esercizio]
> Scrivi il tuo `chi-sono.md` con la skill profilo, anche se non arrivi da un'altra AI, e usalo per una settimana nelle chat che fai.
> - Parti dalle cose che ti trovi a rispiegare più spesso, come il tuo lavoro, il tono che vuoi e cosa non vuoi nelle risposte.
> - Quando una risposta non ti piace, aggiungi al file la regola che l'avrebbe evitata.
> - Salva il file fuori da Claude, in una cartella tua, così lo porti dove vuoi.

> [!verifica]
> - [ ] Hai `chi-sono.md` salvato sul tuo computer.
> - [ ] Le voci della memoria di Claude corrispondono al file.
> - [ ] Ogni GPT o Gem che usavi ha il suo progetto.
> - [ ] In una chat nuova, Claude risponde come hai scritto nel file.

Il file `chi-sono.md` è il primo pezzo di un second brain, cioè un archivio tuo di informazioni che le AI leggono quando servono, ed è il tema della lezione [Il tuo second brain](/it/percorso/second-brain/).
