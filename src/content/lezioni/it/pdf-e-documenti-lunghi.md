---
# BOZZA dall'intervista del 06/12/2026: il testo va riletto e approvato da Alberto.
titolo: PDF e documenti lunghi
descrizione: Allegare un contratto, un bando o un manuale, farsi dire cosa contiene, tirare fuori scadenze e cifre in una tabella con la pagina di ognuna, e controllare le pagine citate.
lingua: it
gradino: chiedere
ordine: 7
tempo: 20 min
serve: la lezione Quando finiscono i messaggi
stato: pubblicato
---

Un contratto, un bando o un manuale di cinquanta pagine si capisce in pochi minuti se lo dai a Claude, che può dirti cosa contiene, tirare fuori le scadenze e le cifre e dirti in quale pagina sono, così puoi andare a controllarle invece di fidarti del riassunto.

## Cosa si può caricare

Il file si allega dal pulsante **+** in basso a sinistra nella casella della chat, scegliendo **Aggiungi file o foto** (Add files or photos), oppure trascinandolo nella chat. Al 06/12/2026, in una chat puoi caricare fino a 20 file da 500 MB l'uno, e i PDF fino a 1000 pagine ([Help Center, caricare file](https://support.claude.com/it/articles/8241126-carica-file-su-claude)).

Conta soprattutto la lunghezza:

- **fino a 100 pagine** Claude legge il testo e anche le immagini, i grafici e le tabelle disegnate;
- **da 101 a 1000 pagine** legge solo il testo, quindi un grafico o una tabella fatta come immagine per lui non esiste;
- **oltre 1000 pagine** il file non si carica, e va diviso in parti.

Un PDF lungo consuma molto limite, come nella lezione [Quando finiscono i messaggi](/it/percorso/quando-finiscono-i-messaggi/), quindi se ti serve solo un capitolo conviene caricare solo quello.

## Prima l'inventario, poi le domande

La mossa che rende di più è chiedere a Claude di dirti cosa c'è nel documento prima di fargli domande, perché dall'elenco vedi subito se ha letto tutto e se il file è quello giusto. Poi gli chiedi le cose che ti servono in una tabella, con la pagina di ognuna.

```text
Ti allego [il documento]. Prima di tutto dimmi cosa contiene:
le parti, di cosa parla ognuna e da che pagina a che pagina.
Poi fammi una tabella con [le scadenze, le cifre, gli obblighi]:
per ogni riga la cosa, il valore e la pagina del PDF dove l'hai trovata.
Se una cosa non c'è, scrivi che non c'è invece di dedurla.
```

> [!procedura]
> 1. Apri una chat nuova, allega il PDF e incolla il prompt qui sopra, completato.
> 2. Leggi l'inventario: se mancano delle parti, o le pagine non tornano, dillo a Claude prima di andare avanti.
> 3. Nella tabella scegli le tre righe che contano di più e aprile nel PDF alla pagina indicata.
> 4. Se un valore è diverso, scrivi a Claude la pagina e il valore giusto e fagli correggere la tabella.

Le pagine da usare sono quelle del lettore PDF, cioè il numero che vedi in alto quando scorri il file, e non quello stampato in fondo al foglio, che spesso parte da un altro numero.

> [!errore]
> **Il riassunto preso per buono.** Un riassunto di un contratto sembra completo anche quando salta una clausola, quindi le cose che contano, come scadenze, penali e cifre, vanno sempre nella tabella con la pagina e controllate nel PDF.

> [!errore]
> **Il grafico che Claude non ha visto.** In un PDF di più di 100 pagine Claude non legge le immagini, quindi una tabella fatta come immagine o un grafico per lui sono vuoti: se ti servono, carica a parte solo le pagine che li contengono.

## Il mio caso

Per filoconduttore, il mio sito di appunti, mi arrivano PDF di appunti scritti a mano, slide e prove d'esame, e Claude prima fa l'inventario di cosa c'è dentro, pagina per pagina, poi lo confronta con quello che c'è già sul sito e mi dice cosa manca. La regola è che il materiale si legge tutto e mai a campione, perché da lì nasce tutto il resto, e quando è troppo lungo per una chat sola lo dividiamo in due, una per la teoria e una per gli esercizi.

> [!esercizio]
> Prendi un PDF lungo che ti riguarda, come un contratto, un bando, un regolamento o il manuale di qualcosa che hai comprato, e fallo leggere a Claude con il prompt dell'inventario.
> - Controlla che l'inventario copra tutte le pagine.
> - Fatti fare la tabella delle cose che ti servono, con la pagina.
> - Apri almeno tre righe nel PDF e controlla che il valore sia quello.

> [!verifica]
> - [ ] Claude ti ha dato l'inventario prima di rispondere alle domande.
> - [ ] Ogni riga della tabella ha la pagina del PDF.
> - [ ] Hai controllato almeno tre righe nel PDF, alla pagina indicata.
