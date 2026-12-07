---
# BOZZA dall'intervista del 06/12/2026, fusione del 07/12 delle lezioni «PDF e documenti lunghi» e «Foto e screenshot»: il testo va riletto e approvato da Alberto.
titolo: File, PDF e foto
descrizione: Allegare un contratto, un bando, uno scontrino o uno screenshot, farsi dire cosa contiene, tirare fuori cifre e scadenze con la pagina di ognuna, e controllare quello che Claude ha letto prima di usarlo.
lingua: it
gradino: chiedere
ordine: 7
tempo: 30 min
serve: la lezione Quando finiscono i messaggi
stato: pubblicato
---

Un contratto di cinquanta pagine, una bolletta fotografata dal telefono o un errore sullo schermo si capiscono in pochi minuti se li dai a Claude, che legge quello che c'è scritto, ti dice cosa vuol dire e ti indica dove l'ha trovato, così puoi controllare invece di fidarti. La regola è la stessa per un PDF e per una foto: prima Claude ti dice cosa ha letto, poi risponde alle domande.

## Come si allega

Dal computer il file si allega dal pulsante **+** in basso a sinistra nella casella della chat, scegliendo **Carica o aggiungi file** (Add files or photos), oppure trascinandolo nella chat, e uno screenshot si può anche incollare con Ctrl+V. Dall'app sul telefono tocchi **+** e scegli **Fotocamera** per scattare la foto al momento, o **Foto** per prenderla dalla galleria, come nella lezione [Web, app desktop o telefono](/it/percorso/dove-usare-claude/).

Al 06/12/2026 ([Help Center, caricare file](https://support.claude.com/it/articles/8241126-carica-file-su-claude)):

- in una chat puoi caricare fino a 20 file da 500 MB l'uno;
- i PDF arrivano fino a 1000 pagine: **fino a 100 pagine** Claude legge il testo e anche immagini, grafici e tabelle disegnate, **da 101 a 1000** legge solo il testo, **oltre 1000** il file va diviso;
- le immagini possono essere JPEG, PNG, GIF e WebP fino a 8000 per 8000 pixel, e l'Help Center consiglia almeno 1000 per 1000 pixel, perché in una foto piccola o sfocata i numeri si leggono male.

Un PDF lungo consuma molto limite, come nella lezione [Quando finiscono i messaggi](/it/percorso/quando-finiscono-i-messaggi/), quindi se ti serve solo un capitolo conviene caricare solo quello.

## Un documento lungo: prima l'inventario

Con un PDF la mossa che rende di più è chiedere a Claude cosa c'è nel documento prima di fargli domande, perché dall'elenco vedi subito se ha letto tutto e se il file è quello giusto, e poi farti dare le cose che ti servono in una tabella, con la pagina di ognuna.

```text
Ti allego [il documento]. Prima di tutto dimmi cosa contiene:
le parti, di cosa parla ognuna e da che pagina a che pagina.
Poi fammi una tabella con [le scadenze, le cifre, gli obblighi]:
per ogni riga la cosa, il valore e la pagina del PDF dove l'hai trovata.
Se una cosa non c'è, scrivi che non c'è invece di dedurla.
```

Le pagine da usare sono quelle del lettore PDF, cioè il numero che vedi in alto quando scorri il file, e non quello stampato in fondo al foglio, che spesso parte da un altro numero.

## Una foto: prima la trascrizione

Claude può sbagliare una cifra letta da una foto storta o con un riflesso, e lo fa con lo stesso tono di quando legge bene, quindi gli fai prima ricopiare quello che vede e solo dopo gli chiedi di spiegarlo, così controlli la lettura prima di fidarti della spiegazione.

```text
Ti mando [una foto di / uno screenshot di] [cosa].
Prima ricopia quello che leggi, numeri compresi,
e segna con un punto di domanda le parti che non leggi bene.
Poi spiegami [cosa vuol dire / cosa devo fare / dove devo cliccare].
```

Con uno screenshot di un programma puoi chiedere dove cliccare, e con quello di un errore cosa vuol dire e come si risolve: conviene prendere tutta la finestra, perché il menu o il titolo intorno all'errore dicono a Claude in che programma sei.

> [!procedura]
> 1. Prima di allegare, copri i dati che non vuoi mandare, come il codice cliente, l'IBAN o il nome di altre persone. Per una foto, falla dritta, con buona luce e senza riflessi.
> 2. Apri una chat nuova, allega il file e incolla il prompt giusto, completato.
> 3. Leggi l'inventario o la trascrizione: se mancano parti o i numeri non tornano, dillo a Claude prima di andare avanti.
> 4. Scegli le tre cose che contano di più e controllale sul documento, alla pagina indicata o sulla foto.
> 5. Se un valore è diverso, scrivi a Claude quello giusto e fagli correggere la tabella o la spiegazione.

> [!errore]
> **Il riassunto preso per buono.** Un riassunto di un contratto sembra completo anche quando salta una clausola, quindi le cose che contano, come scadenze, penali e cifre, vanno sempre nella tabella con la pagina e controllate nel PDF.

> [!errore]
> **Il grafico che Claude non ha visto.** In un PDF di più di 100 pagine Claude non legge le immagini, quindi una tabella fatta come immagine o un grafico per lui sono vuoti: se ti servono, carica a parte solo le pagine che li contengono.

> [!errore]
> **La cifra letta male.** Un 8 che diventa un 3 su una foto sfocata cambia un totale, quindi i numeri si confrontano con l'immagine prima di usarli, e una foto che Claude legge male va rifatta invece di corretta a mano.

> [!errore]
> **I dati che non servivano.** Una bolletta o un documento fotografati interi portano con sé indirizzo, codici e firme che per la domanda non servono, e vanno coperti prima di mandarli.

## Il mio caso

Per filoconduttore, il mio sito di appunti, mi arrivano PDF di appunti scritti a mano, slide e prove d'esame, e Claude prima fa l'inventario di cosa c'è dentro, pagina per pagina, poi lo confronta con quello che c'è già sul sito e mi dice cosa manca. La regola è che il materiale si legge tutto e mai a campione, e quando è troppo lungo per una chat sola lo dividiamo in due, una per la teoria e una per gli esercizi.

Per [Il giro dell'app](/it/percorso/giro-dell-app/) di questo sito, invece, Claude ha fatto gli screenshot dell'app e li ha segnati con riquadri e numeri, uno per ogni voce da trovare, sfocando il mio nome e le mie chat prima di metterli nella lezione. Chi legge può fare lo stesso al contrario, mandando a Claude lo screenshot di dove si è perso.

> [!esercizio]
> Prendi un PDF che ti riguarda, come un contratto, un bando o un manuale, e una foto di un documento con dei numeri, come uno scontrino o una bolletta, dopo aver coperto i dati personali.
> - Fai leggere il PDF con il prompt dell'inventario e controlla almeno tre righe della tabella alla pagina indicata.
> - Fai trascrivere la foto e confronta la trascrizione con l'immagine, contando gli errori.
> - Se la foto ha errori, rifalla con più luce e confronta di nuovo.

> [!verifica]
> - [ ] Hai coperto i dati personali prima di allegare.
> - [ ] Per il PDF, Claude ti ha dato l'inventario prima delle risposte, e ogni riga della tabella ha la pagina.
> - [ ] Per la foto, Claude ha ricopiato quello che leggeva prima di spiegarlo.
> - [ ] Hai controllato almeno tre valori sul documento.
