---
# BOZZA dall'intervista del 05/12/2026: il testo va riletto e approvato da Alberto.
titolo: Una skill da quello che studi
descrizione: Trasformare un libro, un corso o i video di una persona che segui in una skill che fa lavorare Claude con quel metodo e cita la fonte di ogni idea.
lingua: it
gradino: affidare
ordine: 21
tempo: 40 min
serve: la lezione Prima di iniziare; per centinaia di video, l'app desktop con Claude Code
stato: pubblicato
---

Se stai studiando il metodo di qualcuno, che sia un libro di design, un corso sulla vendita o i video di un creator che segui, puoi farne una skill, cioè dare a Claude quel materiale e chiedergli di ricavarne i principi, così quando gli chiedi aiuto risponde con quel metodo e ti dice da quale capitolo o da quale video viene ogni consiglio.

## Come funziona

La skill **distilla** ti chiede di che materiale si tratta e per cosa userai la skill, fa l'inventario dei file e poi scrive tre file di riferimento, con i principi, i casi tipici e l'indice delle fonti, più il `SKILL.md` della skill nuova. Il risultato è uno zip da caricare come le altre skill del percorso.

> [!procedura]
> 1. Scarica [distilla.zip](/scarica/distilla.zip) e caricalo come nella lezione Prima di iniziare.
> 2. Raccogli il materiale in file di testo o PDF: i capitoli del libro, le dispense del corso, le trascrizioni dei video, i tuoi appunti.
> 3. In una chat nuova carica i file e incolla il prompt qui sotto.
> 4. Scarica lo zip della skill nuova e caricalo dalla pagina **Plugin** (Plugins) con **Aggiungi** e **Carica plugin**.

## Il prompt

```text
Usa la skill distilla.
Il materiale è di [autore o argomento]: ti ho caricato [cosa e quanti file].
La skill mi serve per: [due o tre situazioni concrete in cui la userò].
Voglio le risposte in [lingua].
Prima fammi l'inventario del materiale, poi le domande che mancano.
```

> [!errore]
> Una skill con la `description` vaga non parte mai, perché è da quella riga che Claude decide quando usarla, quindi quando la skill ti mostra la descrizione controlla che contenga le parole che userai tu per chiederle aiuto.

## Il mio caso

Seguo Jamie Brindle, che fa reel su come i freelance trattano con i clienti, e ho trasformato 461 suoi reel in una skill: ogni reel è diventato una trascrizione con la didascalia, e da lì Claude ha ricavato i principi del metodo, le obiezioni dei clienti con le risposte e gli script per le call. Se incollo il messaggio di un cliente che dice «è troppo caro», la skill mi propone due o tre risposte, ognuna con il reel da cui viene.

<!-- Da confermare con Alberto: gli strumenti usati per scaricare e trascrivere i reel, da citare nell'approfondimento se diversi. -->

## Di chi è il materiale

Il materiale resta del suo autore, quindi una skill come questa è per uso personale e di studio: nella skill vanno i principi e i riferimenti, mentre i testi interi restano fuori se la condividi, e i libri che usi sono quelli che hai comprato. La skill stessa dice in testa da quale materiale è ricavata e che non parla a nome dell'autore.

> [!approfondimento] Per centinaia di video, con Claude Code
> Quando il materiale sono centinaia di video, caricarli a mano in chat non è possibile, e il lavoro lo fa Claude Code dall'app desktop: scarica i video con uno strumento come `yt-dlp`, li trascrive sul tuo computer con Whisper, salva una trascrizione per video con la data e il link, e alla fine usa la skill distilla sulla cartella delle trascrizioni. Basta descrivergli il lavoro e chiedergli quali strumenti installare, perché quelli che funzionano cambiano spesso, soprattutto con Instagram, che di solito richiede di essere loggati.
>
> Scaricare in automatico da Instagram, o da altre piattaforme, va contro i loro termini di servizio: si fa a proprio rischio, per uso personale, e mai per ripubblicare i contenuti.

> [!esercizio]
> Scegli un libro, un corso o una persona di cui segui il metodo, e trasforma il materiale in una skill con la skill distilla.
> - Parti da poco materiale, per esempio tre capitoli o dieci video, e allarga dopo.
> - Controlla che ogni principio abbia la sua fonte e togli quelli che non riconosci.
> - Prova la skill su un problema tuo e confronta la risposta con quella che ti darebbe la fonte.

> [!verifica]
> - [ ] La skill nuova compare fra i tuoi plugin, nel filtro **Skills**.
> - [ ] Ogni principio in `principi.md` ha la sua fonte.
> - [ ] Facendo una delle richieste di prova, Claude risponde con il metodo e cita da dove viene.
> - [ ] La skill dice in testa da quale materiale è ricavata.
