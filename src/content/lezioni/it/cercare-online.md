---
# BOZZA dall'intervista del 06/12/2026: il testo va riletto e approvato da Alberto.
titolo: Far cercare online e controllare le fonti
descrizione: Accendere la ricerca web, chiedere risposte con le fonti, aprire i link e far ricontrollare a Claude ogni affermazione prima di usarla.
lingua: it
gradino: chiedere
ordine: 6
tempo: 15 min
serve: la lezione Quando finiscono i messaggi
stato: pubblicato
---

Claude sa molte cose, ma le ha imparate fino a una certa data, quindi su prezzi, regole, versioni di un programma e notizie recenti può darti una risposta vecchia con lo stesso tono di una giusta. Con la ricerca web va a leggere le pagine di oggi e ti dice da dove ha preso ogni informazione, così puoi controllarla.

## Accendere la ricerca web

La **Ricerca web** (Web search) c'è anche sul piano gratuito. Al 06/12/2026 si accende dal pulsante **+** in basso a sinistra nella casella della chat, scegliendo **Ricerca web**, e accanto compare un segno di spunta. Se usi la versione nuova dell'app l'interruttore non c'è, e Claude cerca da solo quando gli serve ([Help Center, ricerca web](https://support.claude.com/it/articles/10684626-abilita-e-utilizza-la-ricerca-web)).

Con la ricerca accesa, ogni risposta porta le citazioni, cioè i link alle pagine da cui Claude ha preso le informazioni, e se gli incolli un link lui legge la pagina intera. Le pagine lunghe però consumano molto limite, come nella lezione [Quando finiscono i messaggi](/it/percorso/quando-finiscono-i-messaggi/), quindi quando ti basta il succo diglielo, e spegni la ricerca nelle chat che non hanno bisogno di informazioni aggiornate.

## Chiedere le fonti e farle ricontrollare

Una citazione vicino a una frase dice da dove Claude dice di averla presa, e la cosa da fare è aprire il link e cercare la frase nella pagina. Il modo più comodo è chiedere a Claude di fare il primo controllo da solo, frase per frase, e poi aprire tu i link delle cose che userai.

```text
Cerca online [la domanda]. Usa fonti ufficiali quando ci sono,
come il sito di chi fa il prodotto, la legge o l'ente,
e scrivi la data della pagina se c'è.
Poi ricontrolla ogni affermazione della risposta sulla sua fonte
e dimmi quali hai trovato scritte così, quali hai dedotto tu
e quali non hai trovato.
```

> [!procedura]
> 1. Accendi la **Ricerca web** dal menu **+**, se nella tua app c'è l'interruttore.
> 2. Incolla il prompt qui sopra, completato con la tua domanda.
> 3. Leggi la parte del controllo: le affermazioni dedotte o non trovate non si usano finché non le hai trovate tu.
> 4. Apri i link delle informazioni che userai e cerca la frase nella pagina, con Ctrl+F sul computer.
> 5. Se una pagina dice una cosa diversa, incollala a Claude e chiedigli di correggere la risposta.

> [!approfondimento] Per chi ha un piano a pagamento
> **Ricerca** (Research), dallo stesso menu **+**, fa più ricerche una dopo l'altra, decide cosa approfondire in base a quello che trova e cerca anche nei connettori accesi, come Gmail o Google Drive, se la lanci dal sito o dall'app desktop. Serve la ricerca web accesa, gira su Opus 5.5 qualunque modello tu abbia scelto e consuma il limite più in fretta di una chat normale ([Help Center, al 06/12/2026](https://support.claude.com/it/articles/11088861-usa-la-ricerca-su-claude)). Il controllo delle fonti si fa allo stesso modo, solo su più pagine.

> [!errore]
> **Il link che non dice quella cosa.** Claude può mettere una citazione vicino a una frase che nella pagina non c'è, o c'è con un numero diverso, quindi la citazione va aperta prima di copiare la frase, soprattutto per cifre, date e regole.

> [!errore]
> **La risposta senza ricerca.** Con la ricerca spenta Claude risponde da quello che sa, e su un prezzo o una regola di quest'anno può darti la versione dell'anno scorso: se la risposta non ha link, chiedigli di cercare.

Prima di usare una risposta per una cosa che conta, guarda anche la scheda [Cosa controllare prima di fidarti di Claude](/it/capire/limiti-e-rischi/).

## Il mio caso

Le lezioni di questo sito parlano di un'app che cambia spesso, e la memoria di Claude può essere più vecchia dell'app, quindi ogni nome di menu e ogni limite li abbiamo presi da una pagina dell'Help Center, con la data e il link nel testo. Quando un link dell'Help Center dava errore, Claude ha cercato la stessa informazione in un altro articolo invece di scrivere una cifra a memoria. Non mi ha mai dato una fonte sbagliata, perché gli ho sempre fatto fare un doppio controllo prima di usare quello che trovava.

> [!esercizio]
> Scegli una domanda la cui risposta cambia nel tempo, come il prezzo di un abbonamento, una scadenza o una regola che ti riguarda, e falla con il prompt delle fonti.
> - Leggi quali affermazioni Claude ha trovato scritte così e quali ha dedotto.
> - Apri almeno due link e cerca la frase nella pagina.
> - Se trovi una differenza, incolla la pagina a Claude e fagli correggere la risposta.

> [!verifica]
> - [ ] La risposta aveva i link alle fonti, con la data quando c'era.
> - [ ] Claude ha separato le affermazioni trovate da quelle dedotte.
> - [ ] Hai aperto almeno due link e trovato la frase nella pagina.
