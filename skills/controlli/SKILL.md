---
name: controlli
description: Fa i controlli misurabili di una pagina prima di pubblicarla (contrasto dei colori, dimensione dei testi, area dei pulsanti su telefono, pagina che non sborda, allineamenti, tastiera e focus, testi alternativi delle immagini) e riporta ogni problema con il valore misurato e la correzione. Usala prima di pubblicare un sito, quando qualcuno chiede «è tutto a posto?», «si legge bene?», «funziona sul telefono?», o dopo il giro di design.
---

# Controlli

Il gusto non si misura, mentre la conformità sì: un testo grigio chiaro su bianco o un pulsante troppo piccolo per il dito sono difetti che l'occhio di chi ha fatto la pagina non vede più. Questa skill li misura sulla pagina online o in anteprima.

## 1. Come misurare

- **In Claude Code** apri la pagina nel browser di anteprima e misura sugli elementi della pagina: colori calcolati, misure in pixel, posizioni (con `getBoundingClientRect`), su desktop e a 375 px di larghezza.
- **In una chat** puoi solo stimare dagli screenshot: dillo, e tratta i risultati come da confermare.

Senza la pagina davanti non dare esiti: un controllo che non ha trovato elementi da controllare non è un controllo superato.

## 2. I controlli

Per ognuno: superato, oppure il problema con dove si trova, il valore misurato e quello richiesto.

1. **Contrasto**: almeno 4,5:1 fra testo e sfondo per il testo normale, 3:1 per il testo grande (dai 24 px, o 18,7 px in grassetto) e per icone e bordi dei campi.
2. **Dimensione del testo**: il testo che si legge almeno 16 px, le note non sotto i 14 px. Il testo piccolo e grigio su fondo scuro è il caso più comune da segnalare.
3. **Pulsanti e link su telefono**: area toccabile di almeno 44 × 44 px, con spazio fra un pulsante e l'altro.
4. **Niente che sborda**: a 375 px la pagina non scorre in orizzontale e nessun testo esce dal suo contenitore.
5. **Allineamenti**: gli elementi che dovrebbero essere allineati lo sono al pixel, misurati e non giudicati a occhio.
6. **Tastiera**: si arriva a ogni link e pulsante con il tasto Tab, nell'ordine giusto, e il focus si vede.
7. **Immagini**: ogni immagine che porta informazione ha un testo alternativo; quelle decorative no.
8. **Titoli**: un solo titolo principale per pagina, e i livelli in ordine.

## 3. Il rapporto

Una tabella con controllo, esito, dove, valore misurato, correzione. Poi le correzioni in ordine di importanza, ognuna piccola e precisa (un colore, una misura, una classe), da fare dopo il «sì» della persona e da verificare con una nuova misura.

## Regole

- Se una correzione di conformità peggiora l'aspetto, dillo e proponi un'alternativa che rispetti entrambi: non piegare la direzione in silenzio e non ignorare il controllo.
- Il gusto resta fuori da questo rapporto: niente voti estetici in numeri.
