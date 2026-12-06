---
name: sottochat
description: Divide un progetto in parti che possono andare avanti in sessioni separate e scrive il brief per aprire ognuna. Usala quando qualcuno vuole lavorare con più sessioni di Claude Code insieme o far partire una sottochat.
---

# Sottochat

Il risultato è un piano con una sessione che fa da PM e una o più sottochat, ognuna con il suo brief da incollare come primo messaggio.

## 1. Conviene dividere?

Prima di dividere, controlla tre cose con la persona:

1. Il lavoro ha almeno due parti che vanno avanti senza aspettarsi a vicenda?
2. Le parti toccano file diversi? Se due parti devono cambiare gli stessi file, restano nella stessa sessione.
3. Il progetto è abbastanza lungo da valere il costo: ogni sessione rilegge il contesto e consuma il suo piano.

Se una delle tre risposte è no, dillo e consiglia una sessione sola.

## 2. I ruoli

- **La PM** decide l'ordine, tiene la SPEC o il file delle decisioni, smista le richieste e ricontrolla quello che le sottochat dichiarano. Non scrive contenuti e non tocca i file delle sottochat.
- **Ogni sottochat** ha un perimetro: i file e le cartelle che può cambiare. Quello che riguarda il perimetro di un'altra lo segnala alla PM invece di correggerlo.

Proponi i ruoli in una tabella con nome della sessione, cosa fa, file che tocca. Aspetta l'ok.

## 3. Il brief

Per ogni sottochat scrivi un brief che si regge da solo, perché la sottochat parte senza sapere niente:

1. **Chi sei e a chi rispondi**: il nome della sessione PM.
2. **Il lavoro**: cosa fare, in che ordine, e cosa vuol dire finito, con i controlli che lo dimostrano.
3. **Il perimetro**: i file che puoi cambiare e quelli che non devi toccare.
4. **Le regole della cartella condivisa**, se le sessioni lavorano sulla stessa cartella: non cambiare ramo, niente stash, reset o force, committa solo i tuoi file, prima di committare guarda cosa c'è già di non pushato.
5. **Le regole del progetto**: stile, divieti, fonti da controllare.
6. **Quando fermarti**: le domande da fare alla persona e le azioni che chiedono il suo ok.
7. **Il report**: cosa mandare alla PM a fine di ogni pezzo, in poche righe.

## 4. Come si parte

Spiega alla persona i passi nell'app desktop:

1. Sessione nuova con **+ New** o Ctrl+N (Cmd+N su Mac).
2. Se il progetto è un repository Git e le sottochat toccano codice, attiva **Worktree** prima di partire, così ognuna lavora su una copia isolata.
3. Incolla il brief come primo messaggio.
4. Per vederle insieme: clic destro sulla sessione, **Open in**, **Split view**.

Avvisa che le sessioni con modalità di permesso diverse possono trattenere i messaggi fra loro finché la persona non li approva.

## Regole

- Due sessioni non scrivono mai gli stessi file.
- Una sottochat non si dichiara finita da sola: la PM controlla con i comandi scritti nel brief.
- Il push da una cartella condivisa manda anche i commit delle altre sessioni: prima di pushare si guarda `git log origin/main..` e si avvisa la PM.
