---
# BOZZA scritta da Claude il 05/12/2026 dal metodo frontend di Alberto: va riletta.
titolo: Il giro con lo screenshot
descrizione: Giudicare il design sullo screenshot e non sul codice, confrontarlo con le reference e correggere una cosa per volta finché regge.
lingua: it
ordine: 5
tempo: 30 min
serve: una pagina costruita e la lezione Due o tre direzioni
stato: pubblicato
---

Claude scrive il codice di una pagina e ti dice che è pronta, ma il codice dice cosa dovrebbe vedersi, mentre lo screenshot dice cosa si vede, quindi il design si giudica sullo screenshot, accanto alle reference, e si corregge una cosa per volta, con un nuovo screenshot dopo ogni correzione.

## Le lenti

Guardare una pagina e dire «non mi convince» non aiuta Claude a correggerla, mentre funziona guardarla con una domanda alla volta:

- **composizione**: cosa vedi per primo, e se il primo schermo dice cos'è la pagina;
- **ritmo**: se le sezioni hanno tutte la stessa forma e quindi annoiano;
- **gerarchia del testo**: se i titoli si staccano dal testo;
- **densità**: troppo vuoto o troppo pieno rispetto alle reference;
- **movimento**: se aiuta o distrae;
- **segni da AI**: i default della lezione [Riconoscere il look da AI](/it/design/look-da-ai/).

## Una mossa alla volta

Ogni giro corregge la cosa più importante con una mossa piccola, uno spazio, una misura, un colore, e si chiude con un nuovo screenshot affiancato a quello di prima. Quello che funziona non si tocca, e se due mosse di fila peggiorano la pagina si torna alla versione che piaceva invece di accumulare correzioni.

> [!errore]
> Chiedere «rifai la pagina più bella» butta via anche quello che andava bene e riporta Claude verso i suoi default, quindi le correzioni vanno chieste una per volta e nominando il punto preciso.

## La skill giro

La skill **giro** fa lo screenshot, guarda la pagina con le lenti accanto alle reference e a `DIREZIONE.md`, propone la mossa più importante e la verifica con un nuovo screenshot.

> [!procedura]
> 1. Scarica [giro.zip](/scarica/giro.zip) per claude.ai, oppure installa [il file della skill](/scarica/giro/SKILL.md) in Claude Code.
> 2. Su claude.ai carica gli screenshot della pagina, desktop e telefono, con le reference; in Claude Code basta che la pagina giri in anteprima.
> 3. Incolla il prompt qui sotto, e ripeti il giro finché nessuna lente trova difetti.

```text
Usa la skill giro sulla pagina [quale pagina].
Le reference sono in refs/ e la direzione in DIREZIONE.md.
Guardala con le lenti, dimmi cosa non va e fai solo la mossa più importante, poi mostrami prima e dopo.
```

## Il mio caso

Mentre scrivevo la prima lezione di questa sezione, Claude ha guardato la home del sito con la lente dei segni da AI e ha notato che il titolo aveva una parola in corsivo colorato, uno dei default elencati nella lezione. Abbiamo cambiato il titolo e l'abbiamo messo in un colore solo, e nel giro dopo sono andati via anche gli altri segni da interfaccia generata, come le etichette in maiuscolo spaziato e le frecce nei bottoni.

> [!approfondimento] Con Claude Code
> Nell'app desktop Claude Code ha un browser di anteprima: avvia il sito, fa gli screenshot da solo su desktop e su telefono e li confronta con i file in `refs/`, quindi il giro non richiede che tu faccia gli screenshot a mano. Chiedigli anche di misurare gli allineamenti invece di giudicarli a occhio, perché un elemento spostato di pochi pixel in uno screenshot non si vede.

> [!esercizio]
> Prendi una pagina del tuo progetto e fai tre giri con la skill giro, cambiando una cosa sola per giro.
> - Scegli per ogni giro la lente che ti sembra più lontana dalle reference.
> - Tieni gli screenshot prima e dopo affiancati, così vedi cosa è migliorato.
> - Fermati quando quello che resta da cambiare è una scelta tua.

> [!verifica]
> - [ ] Ogni giro ha uno screenshot prima e uno dopo, affiancati.
> - [ ] Ogni giro ha cambiato una cosa sola, e sai quale.
> - [ ] Hai guardato la pagina anche sul telefono.
> - [ ] Nessuna lente trova più difetti, oppure quelli che restano li hai scelti tu.
