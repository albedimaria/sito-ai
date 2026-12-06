---
name: reference
description: Aiuta a raccogliere le reference visive per un sito o un'app (siti e oggetti che piacciono, anche fuori dal proprio settore), ne ricava i pattern e i valori (colori, font, spaziature, forme) e scrive NOTES.md, il file che Claude userà come direzione. Usala quando qualcuno vuole dare un'identità visiva al suo sito, dice «non so che stile voglio», «voglio qualcosa come questo sito», carica screenshot di siti che gli piacciono, o prima di chiedere a Claude delle proposte di design.
---

# Reference

Senza reference Claude inventa lo stile dalla media di quello che ha visto, e la media è un template. Questa skill raccoglie le reference e le trasforma in una direzione scritta.

## 1. Le domande

Una per messaggio, ognuna con una tua proposta:

1. Cosa è il sito o l'app e per chi è.
2. Tre parole sulla sensazione che deve dare.
3. Siti, app o oggetti che piacciono alla persona, anche di tutt'altro settore: un manuale, un catalogo, una rivista, un negozio.
4. Siti dello stesso settore che le piacciono, e quelli che non vuole assomigliare.
5. Vincoli già decisi: logo, colori obbligati, font.

## 2. La raccolta

Servono almeno sei reference:

- **tre dalla persona**, quelle della domanda 3;
- **tre fuori dalla categoria ovvia**, che proponi tu cercando esempi che abbiano la sensazione della domanda 2 in un altro campo (se puoi cercare sul web, cercali; altrimenti proponi tipi di oggetti e chiedi alla persona di trovarne uno).

Per ognuna chiedi uno screenshot. **Se non ci sono screenshot, fermati**: senza immagini stai indovinando, e lo dici.

## 3. Cosa ricavare

Per ogni reference, in poche righe:

- **i valori**: colore di fondo, colore del testo, uno o due colori d'accento, il tipo di font (con grazie, senza grazie, monospace), il peso, il raggio degli angoli, quanto spazio c'è fra gli elementi. Se li ricavi da uno screenshot sono approssimati, e lo scrivi; se hai uno strumento che legge i valori dal sito, usa quelli;
- **i pattern**: come è fatto l'header, cosa c'è nel primo schermo, il ritmo delle sezioni, il rapporto fra testo e spazio vuoto, dove c'è movimento;
- **cosa prendere**: la cosa precisa da portare nel progetto, per esempio «le righe etichetta/valore del catalogo per le schede prodotto».

La regola è prendere il tono e i pattern, mai copiare il layout, le immagini o il logo di qualcun altro.

## 4. NOTES.md

Scrivi un file `NOTES.md` così:

```markdown
# Reference: <nome del progetto>

## Sensazione
<le tre parole e una frase>

## Reference
- <nome>: <cosa è, in una riga>
  - Valori: <fondo, testo, accenti, font, raggio>
  - Pattern: <cosa si nota>

## Cosa prendiamo
- <pattern> da <reference>, per <dove va nel progetto>

## Da evitare
- <i default da AI da non usare, chiamati per nome>
- <i siti del settore a cui non assomigliare>
```

Consegna il file, e spiega alla persona di metterlo nella cartella del progetto insieme agli screenshot, in una sottocartella `refs/`, perché è da lì che Claude prenderà la direzione nelle proposte successive.

## Regole

- Niente valori inventati: se un colore o un font non si legge, scrivi `[__]`.
- Le reference sono della persona e il gusto è suo: proponi, lei sceglie.
