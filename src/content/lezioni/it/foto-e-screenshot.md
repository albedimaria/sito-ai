---
# BOZZA dall'intervista del 06/12/2026: il testo va riletto e approvato da Alberto.
titolo: Foto e screenshot
descrizione: Far leggere a Claude uno scontrino, una bolletta, un grafico o un errore sullo schermo, anche fotografato dal telefono, e controllare quello che ha letto prima di usarlo.
lingua: it
gradino: chiedere
ordine: 8
tempo: 15 min
serve: la lezione Web, app desktop o telefono
stato: pubblicato
---

Una foto vale come un messaggio lungo: invece di ricopiare a mano i numeri di una bolletta o di descrivere un errore che non capisci, gli mandi l'immagine e Claude legge quello che c'è scritto, ti spiega cosa vuol dire e ti dice cosa fare. Funziona anche sul piano gratuito, dal computer e dal telefono.

## Come mandare un'immagine

Dal computer l'immagine si allega dal pulsante **+** in basso a sinistra nella casella della chat, scegliendo **Aggiungi file o foto** (Add files or photos), oppure la trascini nella chat, e uno screenshot si può anche incollare direttamente con Ctrl+V. Dall'app sul telefono tocchi **+** e scegli **Fotocamera** per scattare la foto al momento, o **Foto** per prenderla dalla galleria, come nella lezione [Web, app desktop o telefono](/it/percorso/dove-usare-claude/).

Al 06/12/2026 Claude legge immagini JPEG, PNG, GIF e WebP fino a 8000 per 8000 pixel, e l'Help Center consiglia immagini di almeno 1000 per 1000 pixel, perché in una foto piccola o sfocata i numeri si leggono male ([Help Center, caricare file](https://support.claude.com/it/articles/8241126-carica-file-su-claude)).

## Leggere, spiegare, controllare

Claude può sbagliare una cifra letta da una foto storta o con un riflesso, e lo fa con lo stesso tono di quando legge bene, quindi la richiesta che funziona gli fa prima ricopiare quello che vede e solo dopo gli chiede di spiegarlo, così controlli la lettura prima di fidarti della spiegazione.

```text
Ti mando [una foto di / uno screenshot di] [cosa].
Prima ricopia quello che leggi, numeri compresi,
e segna con un punto di domanda le parti che non leggi bene.
Poi spiegami [cosa vuol dire / cosa devo fare / dove devo cliccare].
```

> [!procedura]
> 1. Fai la foto dritta, con buona luce e senza riflessi, oppure lo screenshot della finestra intera.
> 2. Copri i dati che non vuoi mandare, come il codice cliente, l'IBAN o il nome di altre persone, con lo strumento di modifica delle foto del telefono.
> 3. Manda l'immagine con il prompt qui sopra, completato.
> 4. Confronta la trascrizione con l'immagine, soprattutto i numeri, e correggi quello che Claude ha letto male.
> 5. Solo dopo leggi la spiegazione, e se riguarda soldi o scadenze controlla le cifre sul documento.

Con uno screenshot di un programma puoi chiedere dove cliccare, e con quello di un errore cosa vuol dire e come si risolve: conviene prendere tutta la finestra, perché il menu o il titolo intorno all'errore dicono a Claude in che programma sei.

> [!errore]
> **La cifra letta male.** Un 8 che diventa un 3 su una foto sfocata cambia un totale, quindi i numeri si confrontano con l'immagine prima di usarli, e una foto che Claude legge male va rifatta invece di corretta a mano.

> [!errore]
> **I dati che non servivano.** Una bolletta o un documento fotografati interi portano con sé indirizzo, codici e firme che per la domanda non servono, e vanno coperti prima di mandare la foto.

## Il mio caso

Per il giro dell'app di questo sito, Claude ha fatto gli screenshot di claude.ai e li ha segnati con frecce e riquadri, uno per ogni voce da trovare, oscurando la mia email prima di metterli nella lezione. Una schermata con una freccia sopra spiega dove cliccare meglio di un paragrafo, e chi legge la lezione può fare lo stesso al contrario, mandando a Claude lo screenshot di dove si è perso.

> [!esercizio]
> Fotografa con il telefono un documento con dei numeri, come uno scontrino, una bolletta o un'etichetta, dopo aver coperto i dati personali, e mandalo a Claude con il prompt della trascrizione.
> - Confronta la trascrizione con la foto e conta gli errori.
> - Se ce ne sono, rifai la foto con più luce e confronta di nuovo.
> - Fatti spiegare una voce che non capivi.

> [!verifica]
> - [ ] Hai coperto i dati personali prima di mandare la foto.
> - [ ] Claude ha ricopiato quello che leggeva prima di spiegarlo.
> - [ ] Hai confrontato i numeri della trascrizione con la foto.
