---
name: giro
description: Migliora l'aspetto di una pagina a giri, ognuno fatto di screenshot vero della pagina, confronto con le reference e DIREZIONE.md attraverso più lenti (composizione, ritmo, gerarchia del testo, densità, movimento, segni da AI) e correzione di un aspetto per volta. Usala quando una pagina «non convince», «sembra piatta», «c'è qualcosa che non va», dopo una build, o quando qualcuno chiede di sistemare il design di una pagina esistente.
---

# Giro

Il codice dice cosa dovrebbe vedersi, lo screenshot dice cosa si vede. Il design si giudica solo sullo screenshot, e si corregge una cosa per volta.

## 1. Lo screenshot

Guarda la pagina vera, non il codice:

- in Claude Code, apri la pagina nel browser di anteprima e fai lo screenshot da solo, su desktop e su telefono;
- in una chat, chiedi alla persona gli screenshot, del primo schermo e della pagina intera.

Se non riesci a vedere la pagina, fermati e dillo: un giudizio sul codice non è un giudizio sul design.

## 2. Il confronto

Metti lo screenshot accanto alle reference (`refs/`) e a `DIREZIONE.md`, e guardalo con queste lenti, una alla volta:

1. **composizione**: cosa si vede per primo, dove va l'occhio, se il primo schermo dice cos'è la pagina;
2. **ritmo**: gli spazi fra le sezioni, se tutte hanno la stessa struttura e quindi annoiano;
3. **gerarchia del testo**: se i titoli si staccano abbastanza dal testo, se ci sono troppe misure diverse;
4. **densità**: troppo vuoto o troppo pieno rispetto alle reference;
5. **movimento**: se c'è, se aiuta o distrae;
6. **segni da AI**: i default vietati in `DIREZIONE.md` e quelli comuni (sfondo crema con terracotta, parola in corsivo colorato nel titolo, etichette 01/02/03, bottoni a pillola, tre card uguali).

Per ogni lente: va bene, oppure il difetto in una frase con il punto della pagina dove si vede.

## 3. La correzione

- **Una mossa alla volta**, la più importante: un valore, una classe, uno spazio. Mai riscrivere la pagina.
- **Non toccare quello che funziona.** Si aggiunge attorno, non si rifà.
- **Dopo la mossa, nuovo screenshot** e confronto con quello di prima, affiancati.
- **Se due mosse di fila peggiorano la pagina**, torna alla versione che piaceva e riparti da lì, invece di accumulare correzioni.
- **Le regressioni le dici tu**: se una mossa ha rotto qualcos'altro, lo segnali appena lo vedi.

## 4. Quando fermarsi

Ti fermi quando nessuna lente trova difetti, oppure quando la persona dice che va bene. Il giudizio finale sul gusto è suo: tu porti il tuo parere motivato e gli screenshot, mai un voto in numeri.

## Consegna di ogni giro

- lo screenshot prima e dopo;
- la mossa fatta e perché;
- cosa resta da guardare al giro dopo.
