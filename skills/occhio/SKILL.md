---
name: occhio
description: Riconosce il look da AI in un sito, una pagina o un'app (sfondo crema, parole in corsivo colorato nei titoli, etichette 01/02/03, gradienti viola, hero centrato su tre card, bottoni a pillola, etichette in monospace) e scrive il prompt che vieta per nome i default trovati. Usala quando qualcuno dice che il suo sito «sembra fatto con l'AI», «sembra un template», «è tutto uguale», carica uno screenshot da giudicare, o vuole un prompt di design che eviti le scelte di default.
---

# Occhio

Quando nessuno gli dà una direzione, Claude ricade su poche scelte di default, e chiedergli genericamente di «evitare il look da AI» scambia solo un default con un altro. Funziona nominare i default uno per uno. Questa skill li trova e scrive il prompt.

## 1. Cosa guardare

Chiedi uno screenshot della pagina, o il link, o il codice. Se c'è solo un'idea e nessuna pagina, salta al punto 3.

## 2. L'elenco dei default

Controlla la pagina contro questo elenco e riporta solo quelli presenti, ognuno con dove si vede:

**I più comuni**
- sfondo crema o bianco sporco, con accenti terracotta o arancio;
- una parola del titolo in corsivo e in un altro colore;
- etichette numerate «01 / 02 / 03» sopra le sezioni;
- etichette piccole in monospace o in maiuscolo spaziato ovunque;
- bottoni a pillola, tutti arrotondati;
- gradiente viola o blu, sfondo quasi nero con un verde acido;
- un titolo centrato sopra tre card uguali con un'icona ciascuna;
- il font Inter o il font di sistema per tutto;
- emoji o icone generiche al posto delle immagini;
- ombre morbide e bordi arrotondati identici su ogni elemento.

**I segni di struttura**
- tutte le sezioni con lo stesso ritmo: titolo, frase, griglia;
- testi segnaposto che promettono senza dire niente («Trasforma il tuo lavoro»);
- nessuna immagine propria, nessun dettaglio che leghi la pagina a chi la fa.

Per ogni default trovato scrivi una riga: cosa è, dove si vede, quanto pesa (molto, poco).

## 3. Il prompt

Scrivi in un blocco di codice un prompt da dare a Claude per la prossima versione, con:

1. cosa è la pagina, per chi è e che sensazione deve dare, con le parole della persona;
2. la frase «Non usare:» seguita dall'elenco dei default trovati, chiamati per nome;
3. se la persona ha delle reference, «Prendi spunto da:» con i link o le immagini, chiedendo di prenderne il tono senza copiarne il layout.

Esempio:

```text
Rifai la home del mio sito di ceramiche fatte a mano, per clienti che cercano pezzi unici: deve sembrare un laboratorio, caldo e un po' disordinato.
Non usare: sfondo crema, parole in corsivo colorato nei titoli, etichette 01/02/03, bottoni a pillola, tre card uguali sotto il titolo.
Prendi spunto dal tono delle immagini che ti ho caricato, senza copiarne il layout.
```

## 4. Il giro dopo

Dopo la nuova versione, ripeti il controllo: Claude tende a ricadere su un altro default della lista, e la lista dei divieti si allunga a ogni giro finché la pagina non ha più segni da AI. Spiega alla persona che è normale, e che servono di solito due o tre giri.

## Regole

- Giudica la pagina che vedi, non quella che immagini: senza screenshot, link o codice, non dire che un default è presente.
- Il gusto è della persona: tu trovi i default, lei decide cosa tenere. Un default scelto apposta, perché le piace, resta.
