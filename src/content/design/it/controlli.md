---
# BOZZA scritta da Claude il 05/12/2026 dal metodo frontend di Alberto: va riletta.
titolo: I controlli prima di pubblicare
descrizione: Contrasto, dimensione dei testi, pulsanti sul telefono, allineamenti e tastiera, cioè le cose che si misurano, mentre il gusto resta tuo.
lingua: it
ordine: 6
tempo: 30 min
serve: una pagina pronta e la lezione Il giro con lo screenshot
stato: pubblicato
---

Il giudizio su una pagina ha due parti che conviene tenere separate, cioè il gusto, che non si misura e resta tuo, e la conformità, che si misura, come un testo che non si legge, un pulsante troppo piccolo per il dito o una pagina che sul telefono scorre di lato, difetti che chi ha costruito la pagina smette di vedere e che un controllo trova in pochi minuti.

## Cosa si misura

| controllo | la soglia |
|---|---|
| contrasto del testo | almeno 4,5:1, e 3:1 per il testo grande |
| dimensione del testo | almeno 16 px per il testo da leggere |
| pulsanti sul telefono | area di almeno 44 × 44 px |
| pagina sul telefono | a 375 px niente scorrimento in orizzontale |
| allineamenti | misurati al pixel, non a occhio |
| tastiera | ogni link raggiungibile con Tab, e il focus visibile |
| immagini | un testo alternativo per quelle che portano informazione |

Le soglie del contrasto vengono dalle linee guida sull'accessibilità del web, le WCAG, a livello AA.

## La skill controlli

La skill **controlli** misura la pagina online o in anteprima, riporta ogni problema con il valore misurato e quello richiesto, e propone le correzioni in ordine di importanza.

> [!procedura]
> 1. Installa [il file della skill](/scarica/controlli/SKILL.md) in Claude Code, oppure scarica [controlli.zip](/scarica/controlli.zip) per claude.ai.
> 2. In Claude Code avvia il sito in anteprima; su claude.ai carica gli screenshot della pagina, desktop e telefono.
> 3. Incolla il prompt qui sotto e approva le correzioni una per una.

```text
Usa la skill controlli sulla pagina [quale pagina], su desktop e a 375 px.
Dammi la tabella con i valori misurati, poi le correzioni in ordine di importanza.
Non cambiare niente prima che ti dica di sì.
```

> [!errore]
> Su claude.ai Claude vede solo gli screenshot e i valori li stima, quindi i risultati vanno presi come indicazioni, mentre in Claude Code misura gli elementi della pagina uno per uno, ed è lì che il controllo vale prima di pubblicare.

## Il mio caso

Sui miei siti la correzione che faccio più spesso è il testo piccolo e grigio su fondo scuro, che Claude usa spesso per le note e le didascalie, e la cosa interessante è che spesso il contrasto supera la soglia, mentre il problema è la misura del testo. Per questo nei miei progetti il testo da leggere parte da 16 px, e in questo sito le lezioni sono a 17,5 px.

## Quando conformità e gusto litigano

Se una correzione rispetta la soglia ma rovina la direzione, per esempio un colore che diventa più scuro e perde carattere, chiedi a Claude un'alternativa che vada bene per entrambe le cose, invece di scegliere in silenzio una delle due.

> [!esercizio]
> Prima di pubblicare una pagina tua passala alla skill controlli, su desktop e a 375 px.
> - Correggi i problemi che si misurano, come il contrasto e la dimensione dei testi.
> - Rifai le misure dopo le correzioni.
> - Se lasci un problema, scrivi il motivo nella tabella.

> [!verifica]
> - [ ] Hai la tabella dei controlli con i valori misurati, su desktop e a 375 px.
> - [ ] Ogni problema trovato è stato corretto o lasciato con un motivo.
> - [ ] Dopo le correzioni hai rifatto le misure.
> - [ ] La pagina ti piace ancora: il gusto lo decidi tu.
