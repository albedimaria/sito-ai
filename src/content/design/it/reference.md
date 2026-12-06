---
# BOZZA scritta da Claude il 05/12/2026 dal metodo frontend di Alberto: va riletta.
titolo: Le reference
descrizione: Raccogliere siti e oggetti che ti piacciono, anche fuori dal tuo settore, e ricavarne colori, font e pattern in un file che Claude usa come direzione.
lingua: it
ordine: 2
tempo: 45 min
serve: la lezione Riconoscere il look da AI
stato: pubblicato
---

Claude senza reference costruisce il sito dalla media di quello che ha visto, e la media è un template, quindi prima di chiedergli delle proposte conviene dargli qualcosa da guardare, cioè sei o più esempi che ti piacciono con scritto cosa prendere da ognuno.

## Dove cercarle

Tre reference le scegli tu, tra i siti, le app o anche gli oggetti che ti piacciono, e altre tre conviene cercarle fuori dal tuo settore, perché i siti dello stesso settore si assomigliano tutti e copiarli porta allo stesso risultato. Un sito di corsi può prendere da un manuale d'uso, un negozio da una rivista, una dashboard da un catalogo industriale.

## Cosa ricavare da ognuna

- **i valori**: il colore di fondo, del testo e degli accenti, il tipo di font, quanto sono arrotondati gli angoli, quanto spazio c'è fra gli elementi;
- **i pattern**: com'è fatto l'header, cosa c'è nel primo schermo, il ritmo delle sezioni;
- **cosa prendere**: la cosa precisa da portare nel tuo sito.

Si prende il tono e i pattern, mai il layout, le immagini o il logo di qualcun altro.

## La skill reference

La skill **reference** ti fa le domande sulla sensazione che vuoi dare, ti propone le reference fuori categoria, legge gli screenshot e scrive `NOTES.md`, il file con la direzione.

> [!procedura]
> 1. Scarica [reference.zip](/scarica/reference.zip) e caricalo come nella lezione Prima di iniziare, oppure installa [il file della skill](/scarica/reference/SKILL.md) in Claude Code.
> 2. Fai gli screenshot delle reference, uno per sito, del primo schermo.
> 3. In una chat nuova carica gli screenshot e incolla il prompt qui sotto.
> 4. Salva `NOTES.md` e gli screenshot nella cartella del progetto, in una sottocartella `refs/`.

```text
Usa la skill reference.
Il sito è [cosa è] per [per chi], e deve dare la sensazione di [tre parole].
Ti ho caricato gli screenshot di [quante] reference che mi piacciono.
Proponimene altre tre fuori dal mio settore, poi scrivi NOTES.md.
```

> [!errore]
> Senza screenshot Claude dice di conoscere il sito e lo descrive a memoria, ma la sua memoria è vecchia e approssimata, quindi se la skill si ferma e ti chiede le immagini è il comportamento giusto.

## Il mio caso

Per questo sito ho provato due direzioni. Per la seconda ho preso come reference un manuale d'uso di un sintetizzatore, il sito di un laboratorio di ricerca e un catalogo industriale, e da lì sono venuti i pattern: dal catalogo le righe etichetta e valore per le schede, dal manuale la procedura numerata e la scheda di fine lezione. Alla fine ho scelto l'altra direzione, più vicina al mio sito di appunti, ma è stato vedere le due proposte fianco a fianco, ognuna con le sue reference, a farmi capire quale volevo.

> [!approfondimento] Con Claude Code: i valori esatti
> Uno screenshot dà i colori a occhio. Con Claude Code puoi leggere i valori esatti dal codice di un sito con [dembrandt](https://github.com/dembrandt/dembrandt), uno strumento gratuito che estrae colori, font, spaziature e ombre e li salva come design token. Si collega a Claude Code con il comando `claude mcp add --transport stdio dembrandt -- npx -y dembrandt mcp`, e da lì basta chiedere a Claude di leggere i token di un indirizzo e aggiungerli a `NOTES.md`.

> [!esercizio]
> Raccogli le reference per un sito o una pagina che vuoi fare, e passale alla skill reference per ricavarne il file `NOTES.md`.
> - Cerca almeno tre reference fuori dal tuo settore, come una rivista, un'etichetta o un'app che usi ogni giorno.
> - Per ognuna scrivi cosa ti piace in una riga, prima di chiedere i valori a Claude.
> - Tieni gli screenshot nella cartella `refs/` del progetto, insieme a `NOTES.md`.

> [!verifica]
> - [ ] Hai almeno sei reference, e tre sono fuori dal tuo settore.
> - [ ] `NOTES.md` ha per ogni reference i valori, i pattern e cosa prendere.
> - [ ] La sezione «Da evitare» nomina i default da AI uno per uno.
> - [ ] Gli screenshot e `NOTES.md` sono nella cartella `refs/` del progetto.
