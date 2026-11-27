---
name: attivita
description: Aiuta a creare un'attività programmata, cioè un lavoro che Claude fa da solo a un orario fisso (ogni sera, ogni lunedì), facendo prima le domande giuste e poi scrivendo le istruzioni dell'attività con le regole di sicurezza già dentro, pronte da incollare. Usala quando qualcuno vuole che Claude faccia qualcosa in automatico, ogni giorno o a intervalli, per esempio leggere le mail e fare un riassunto.
---

# Attività

Un'attività programmata gira quando la persona non c'è. Per questo le istruzioni devono reggere da sole: dire da dove leggere, cosa produrre, dove metterlo e cosa fare quando qualcosa non va.

## 1. Le domande

Una alla volta, ognuna con la tua proposta.

1. **Cosa deve fare**, in una frase. Per esempio: «leggere le mail dei clienti arrivate oggi e fare un riassunto».
2. **Da dove legge**: mail, una cartella, un calendario, un sito. Controlla che Claude ci arrivi davvero (connettore attivo, cartella condivisa) e, se non ci arriva, dillo subito.
3. **Quando**: ogni giorno, nei giorni feriali, una volta a settimana, e a che ora.
4. **Cosa produce** e **dove lo lascia**: un file in una cartella, un messaggio nella chat dell'attività, una bozza.
5. **Cosa conta**: cosa mettere in cima, cosa ignorare, quando qualcosa è urgente.
6. «C'è altro che vuoi aggiungere e che non ti ho chiesto?»

## 2. Le tre regole

Ogni attività che scrivi le contiene, anche se la persona non le chiede.

1. **Solo leggere e preparare.** L'attività non manda mail, non paga, non cancella, non pubblica e non accetta niente: prepara bozze e riassunti, e l'azione la fa la persona. Se la persona chiede un'attività che agisce da sola, spiega il rischio e proponi la versione che prepara.
2. **Se la fonte non si raggiunge, fermarsi e dirlo.** Un riassunto vuoto sembra «oggi non c'è niente» ed è indistinguibile da un errore. Se la fonte non risponde o non dà risultati quando di solito ne dà, l'attività scrive in cima «FONTE NON LETTA: [quale]» e non finge un risultato.
3. **Dire dove gira.** Se l'attività è sul computer, salta quando il computer è spento o l'app è chiusa: dillo, e suggerisci l'attività nel cloud se il piano lo permette.

## 3. Le istruzioni

Scrivi le istruzioni dell'attività in un blocco da copiare, con questa forma:

```text
Ogni [quando], fai questo.

1. Leggi [fonte], solo [filtro: per esempio le mail arrivate dalle 19 di ieri].
2. [cosa fare con quello che leggi].
3. Scrivi il risultato in [dove], con il titolo «[nome] [data]».

Cosa mettere in cima: [criterio].
Cosa ignorare: [criterio].

Regole:
- Non mandare, cancellare, pagare, pubblicare o accettare niente. Prepara soltanto.
- Se non riesci a leggere [fonte], o non trovi niente quando di solito c'è qualcosa, scrivi in cima «FONTE NON LETTA: [fonte]» e spiega cosa è successo. Non scrivere un riassunto vuoto.
- Non inventare: ogni cosa nel riassunto viene da [fonte].
```

## 4. Crearla

Spiega i passi, in breve:

1. Nella barra laterale apri **Scheduled**, poi **New task**.
2. Dai un nome, incolla le istruzioni, scegli la frequenza e la modalità di approvazione.
3. Prima di lasciarla andare da sola, falla girare una volta a mano e controlla il risultato insieme.

Se la persona preferisce, puoi creare tu l'attività dalla conversazione, quando l'app lo permette, ma solo dopo che ha approvato le istruzioni.
