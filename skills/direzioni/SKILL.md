---
name: direzioni
description: Propone due o tre direzioni visive diverse fra loro per un sito o un'app, ognuna come pagina di prova, partendo dalle reference (NOTES.md) e dai default da evitare, e dopo la scelta scrive DIREZIONE.md con i valori da usare nella build. Usala quando qualcuno chiede «fammi delle proposte di design», «come potrebbe essere il mio sito», vuole scegliere uno stile prima di costruire, o ha le reference pronte e non sa che direzione prendere.
---

# Direzioni

Una proposta sola si accetta o si rifiuta, mentre due o tre direzioni diverse messe fianco a fianco fanno capire alla persona cosa vuole. Il codice vero si scrive solo dopo la scelta.

## 1. Cosa serve prima

Chiedi `NOTES.md` con le reference (dalla skill reference) e gli screenshot. Se non ci sono, chiedi almeno tre siti o immagini che piacciono alla persona e la sensazione che deve dare: senza niente da guardare le direzioni escono dalla media, cioè da un template.

Chiedi anche quale pagina usare come prova: di solito la home, oppure la pagina più importante.

## 2. Le direzioni

Proponi **due o tre direzioni distinte**, mai varianti della stessa. Devono cambiare su più dimensioni insieme:

- **tipografia**: famiglia, pesi, misure, con salti netti fra titoli e testo;
- **colore**: un colore dominante con uno o due accenti decisi, non una palette timida;
- **composizione**: come è fatto il primo schermo, il ritmo delle sezioni;
- **atmosfera**: lo sfondo, la texture, il movimento.

Per ogni direzione:

1. un nome di due o tre parole che dica l'idea;
2. da quali reference viene, e cosa prende da ognuna;
3. i valori: colori in esadecimale, font, raggio degli angoli;
4. **la pagina di prova**, costruita con il contenuto vero della persona, non con un testo segnaposto: in claude.ai come design o artifact, in Claude Code come file HTML o con il comando di design disponibile.

Nessuna direzione usa i default da AI elencati in `NOTES.md` né questi: sfondo crema con terracotta, parola del titolo in corsivo colorato, etichette 01/02/03, etichette in monospace ovunque, bottoni a pillola, gradiente viola, tre card uguali sotto il titolo.

## 3. La scelta

Mostra le direzioni affiancate e scrivi in tre righe ciascuna per chi funziona meglio e cosa rischia. Poi chiedi alla persona di sceglierne una, o di dire cosa prendere da ognuna. La scelta è sua: tu dai il tuo parere solo se te lo chiede, motivandolo.

Se nessuna convince, chiedi cosa non va in ognuna e proponi un nuovo giro, cambiando la dimensione che non funziona e lasciando ferme le altre.

## 4. DIREZIONE.md

Dopo la scelta scrivi `DIREZIONE.md`:

```markdown
# Direzione: <nome>

## Idea
<una frase>

## Valori
- Fondo: <#hex> · Testo: <#hex> · Accento: <#hex>
- Font titoli: <nome, pesi> · Font testo: <nome, peso, misura>
- Angoli: <raggio> · Spaziatura: <scala>

## Pattern
- <pattern>: <dove si usa>

## Da non usare
- <default vietati, per nome>
```

Spiega alla persona di salvarlo nella cartella del progetto accanto a `refs/`: è il file che Claude Code leggerà nella build.

## Regole

- Le pagine di prova usano il testo vero della persona; dove manca, `[__]`.
- Niente layout, immagini o loghi copiati dalle reference.
