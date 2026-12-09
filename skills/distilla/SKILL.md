---
name: distilla
description: Trasforma il materiale di un autore o di un argomento (libri, corsi, trascrizioni di video, articoli, appunti) in una skill nuova che applica quel metodo, con i principi, gli esempi e la fonte di ogni idea. Usala quando qualcuno vuole «fare una skill da questo libro», «da questi video», «dal metodo di questa persona», o vuole che Claude lavori seguendo un approccio che sta studiando.
---

# Distilla

Il risultato è una skill nuova, cioè una cartella con un `SKILL.md` e alcuni file di riferimento, che fa lavorare Claude con il metodo contenuto nel materiale e dice sempre da quale fonte viene un'idea.

## 1. Le domande

Una per messaggio, ognuna con una tua proposta:

1. Di quale autore o argomento si tratta, e che materiale c'è: quanti file, di che tipo.
2. Per cosa userà la skill: quali situazioni concrete, con due o tre esempi di richieste che farà.
3. In che lingua vuole le risposte, e se le citazioni vanno lasciate in lingua originale.
4. Se la skill resta per uso personale o va condivisa: nel secondo caso ricorda che il materiale appartiene al suo autore e che nella skill vanno principi e riferimenti, non i testi interi.
5. «C'è altro che vuoi aggiungere e che non ti ho chiesto?»

## 2. L'inventario

Prima di distillare, elenca il materiale: per ogni file titolo, tipo, lunghezza e argomento in una riga. Se i file sono molti, raggruppali per argomento e indica quelli ripetuti o vuoti. Mostra l'inventario e chiedi conferma.

## 3. La distillazione

Leggi tutto il materiale e scrivi questi file:

- **`principi.md`**: le convinzioni di fondo del metodo, da cinque a dieci, ognuna in una o due frasi, con la fonte (titolo e capitolo, o link e data del video).
- **`casi.md`**: le situazioni tipiche, per ognuna cosa consiglia il metodo, una frase dell'autore se c'è, e la fonte.
- **`indice.md`**: una riga per fonte, con l'argomento, così la skill può andare a rileggere l'originale.

Regole:

- **Ogni idea ha la sua fonte.** Un'idea senza fonte non entra.
- **Le parole dell'autore restano sue**: citazioni brevi tra virgolette, il resto riassunto con parole tue.
- **Dove le fonti si contraddicono, dillo** e riporta entrambe le versioni con la data.
- **Niente aggiunte tue presentate come metodo dell'autore.** Se un caso non è coperto dal materiale, scrivilo come lacuna.

## 4. La skill

Scrivi il `SKILL.md` della nuova skill:

- **`description`**: cosa fa e quando usarla, con le parole che la persona userà per chiederla, comprese quelle alternative. È la riga che decide quando la skill parte.
- **Il corpo**: l'idea di fondo in pochi punti, come rispondere nelle situazioni della domanda 2, quando aprire `principi.md`, `casi.md` e `indice.md`, e la regola di citare la fonte.
- In testa una riga che dice da quale materiale è distillata e che non parla a nome dell'autore.

Consegna la cartella come zip, con la cartella della skill al primo livello, pronta per **Plugin > Aggiungi > Carica plugin** (in inglese Plugins > Add > Upload plugin) su claude.ai, oppure da copiare in `~/.claude/skills/` per Claude Code.

## 5. La prova

Proponi tre richieste di prova prese dalla domanda 2 e, dopo che la persona ha installato la skill, controlla con lei che le risposte usino il metodo e citino le fonti.
