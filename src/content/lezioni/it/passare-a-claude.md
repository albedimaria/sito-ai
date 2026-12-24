---
# BOZZA dall'intervista del 26-27/11/2026, ampliata il 24/12/2026 con archivio, GPT, conversazioni e disdetta: il testo va riletto e approvato da Alberto. Procedure di esportazione verificate il 22/12/2026.
titolo: Passare a Claude da ChatGPT o Gemini
descrizione: Un file tuo con chi sei e come vuoi le risposte, da portare su Claude e su qualsiasi altra AI, più i passaggi per salvare l'archivio, ricostruire i GPT e spostare le conversazioni importanti.
lingua: it
gradino: chiedere
ordine: 8
tempo: 45 min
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
| i progetti di ChatGPT | sì, a mano | istruzioni e file si copiano in un progetto di Claude |
| i file caricati | sì, a mano | si caricano di nuovo nel progetto giusto |
| le conversazioni | no | si riassumono quelle importanti e il riassunto va in un progetto |

## Scaricare prima l'archivio

Prima di spostare qualcosa scarica una copia dei tuoi dati. L'archivio resta sul tuo computer e ti permette di ritrovare una conversazione anche dopo aver lasciato il servizio.

**Da ChatGPT.** Apri **Impostazioni > Controlli dati** (Settings > Data controls), premi **Esporta** (Export) e conferma. L'archivio può richiedere fino a 7 giorni e il link che ricevi scade dopo 24 ore ([guida di OpenAI](https://help.openai.com/en/articles/7260999-how-do-i-export-my-chatgpt-history-and-data)).

**Da Gemini.** L'esportazione passa da [Google Takeout](https://takeout.google.com). Premi **Deseleziona tutto**, poi scegli **Gemini** per i Gem. Per le chat scegli **Le mie attività** (My Activity) e, fra i dati inclusi, solo **App Gemini** (Gemini Apps) ([guida di Google](https://support.google.com/gemini/answer/16920332)).

Quando il file arriva, aprilo e controlla che contenga una conversazione recente.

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

**Nella memoria di Claude.** Claude ha un import ufficiale della memoria, su tutti i piani: apri **Impostazioni > Il tuo Claude** (Settings > Your Claude), alla voce **Importa memoria da altri provider AI** premi **Importa** e incolli il file. Claude lo divide in voci che puoi rivedere una per una. L'import si fa dal sito o dall'app desktop. La funzione è ancora segnata come sperimentale e tiene soprattutto le informazioni di lavoro ([Help Center](https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude)).

**In un'altra AI.** Lo stesso file funziona nelle istruzioni personalizzate di ChatGPT o di Gemini, ed è il motivo per tenerlo fuori dalle piattaforme.

## Ricostruire GPT, Gem e progetti

Non c'è un import automatico, quindi si ricostruiscono a mano quelli che usi ancora. Le istruzioni e i file si copiano dalla pagina di modifica, se il GPT o il Gem è tuo.

- **Un progetto di Claude** va bene quando servono file e un contesto stabile, per esempio un cliente o un corso. Come si costruisce è nella lezione [Progetti e memoria](/it/lezioni/progetti-e-memoria/).
- **Una skill** va bene per un compito che ripeti in contesti diversi, per esempio scrivere un verbale. Come si costruisce è nella lezione [Una skill per il lavoro che rifai sempre uguale](/it/lezioni/creare-una-skill/).

Alla fine fai la stessa richiesta al vecchio e al nuovo e confronta le risposte. Se quella di Claude è peggiore, di solito manca un file o un'istruzione.

## Spostare le conversazioni importanti

Scegli le conversazioni che servono a un lavoro ancora aperto. In ognuna incolla questa richiesta, nell'AI di prima:

```text
Riassumi questa conversazione per continuarla con un'altra AI che non l'ha letta.
Scrivi: l'obiettivo, le decisioni prese con il motivo, i dati e i nomi necessari,
le strade già scartate, le questioni aperte e il prossimo passo.
Non aggiungere niente che non sia nella conversazione.
```

Rileggi il riassunto, correggilo e caricalo nel progetto giusto.

## Chiudere il vecchio servizio

Usa i due servizi in parallelo per un paio di settimane, così scopri che cosa manca quando puoi ancora recuperarlo. Poi scegli fra due operazioni diverse:

- **disdire l'abbonamento** ferma i pagamenti successivi e lascia l'account;
- **eliminare l'account** è definitivo.

Se paghi ChatGPT tramite Apple o Google, eliminare l'account non ferma l'abbonamento: va disdetto prima nello store ([guida di OpenAI](https://help.openai.com/en/articles/6378407-deleting-your-chatgpt-account)).

> [!errore]
> **L'account eliminato prima di controllare l'archivio.** Le conversazioni cancellate non si recuperano con un'esportazione successiva. Prima apri l'archivio sul computer, poi decidi se eliminare l'account.

> [!errore]
> **Tutto l'archivio caricato in un progetto.** Migliaia di conversazioni contengono informazioni superate e dati di altre persone. I riassunti delle poche che servono danno a Claude un contesto più chiaro.

<!-- Da verificare: Gemini importa anche le chat, ma secondo TechRadar non nello Spazio economico europeo. Se è confermato sulla pagina di Google, aggiungere una riga. -->

> [!esercizio]
> Scrivi il tuo `chi-sono.md` con la skill profilo, anche se non arrivi da un'altra AI, e usalo per una settimana nelle chat che fai.
> - Parti dalle cose che ti trovi a rispiegare più spesso, come il tuo lavoro, il tono che vuoi e cosa non vuoi nelle risposte.
> - Quando una risposta non ti piace, aggiungi al file la regola che l'avrebbe evitata.
> - Se arrivi da un'altra AI, scarica l'archivio e ricostruisci il GPT o il Gem che usi di più.
> - Salva il file fuori da Claude, in una cartella tua, così lo porti dove vuoi.

> [!verifica]
> - [ ] Hai `chi-sono.md` salvato sul tuo computer.
> - [ ] Le voci della memoria di Claude corrispondono al file.
> - [ ] Se arrivi da un'altra AI, l'archivio è sul tuo computer e l'hai aperto.
> - [ ] Ogni GPT o Gem che usi ancora ha il suo progetto o la sua skill.
> - [ ] In una chat nuova, Claude risponde come hai scritto nel file.

Il file `chi-sono.md` è il primo pezzo di un second brain, cioè un archivio tuo di informazioni che le AI leggono quando servono, ed è il tema della lezione [Il tuo second brain](/it/lezioni/second-brain/).
