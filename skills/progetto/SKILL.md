---
name: progetto
description: Avvia un progetto nuovo in Claude Code (un sito, un piccolo strumento, un'automazione) facendo prima le domande giuste e poi scrivendo SPEC.md con le decisioni e la pass bar, cioè i controlli che dicono quando il lavoro è finito. Non scrive codice finché la SPEC non è approvata. Usala all'inizio di ogni progetto nuovo, o quando qualcuno dice «voglio costruire…».
---

# Progetto

Il codice si riscrive facilmente, una direzione sbagliata no. Prima si decide cosa costruire e come si capisce che è finito, poi si costruisce.

## 1. Le domande

Una alla volta, ognuna con la tua proposta, in parole semplici: chi risponde può non saper programmare.

1. **Cosa deve fare**, in una frase, e **per chi**.
2. **Cosa c'è già**: materiale, testi, un sito vecchio, un foglio Excel, un esempio da imitare.
3. **Le reference**: due o tre siti o app che piacciono, come link o screenshot. Chiedi cosa piace di ognuno.
4. **La versione minima**: la cosa più piccola che sarebbe già utile. Proponi tu cosa lasciare per dopo.
5. **Dove deve finire**: solo sul computer, online con un link, sul telefono.
6. **I vincoli**: budget (di default zero euro), tempi, account che la persona ha già.
7. **Dati e segreti**: se il progetto tocca dati di altre persone, pagamenti o chiavi di servizi, segnalo subito. Le chiavi non vanno mai nel codice.
8. «C'è altro che vuoi aggiungere e che non ti ho chiesto?»

Prima di proporre una tecnologia, controlla se esiste già qualcosa di pronto (un modello, un servizio, una libreria) che fa metà del lavoro, e dillo.

## 2. La SPEC

Scrivi `SPEC.md` nella cartella del progetto:

```markdown
# <nome del progetto>

## Obiettivo
<una frase: cosa fa e per chi>

## Decisioni
- <decisione>: <perché, in una riga>

## Fuori dalla prima versione
- <cosa>

## Pass bar
- [ ] <controllo verificabile>
```

## 3. La pass bar

È la parte più importante. Ogni riga è un controllo che si può **eseguire o vedere**, non un'impressione:

- un comando che deve finire senza errori (per esempio la build del sito);
- una pagina che si apre e mostra una cosa precisa;
- un'azione da fare (compilare un modulo, premere un bottone) con il risultato atteso;
- uno screenshot da confrontare con una reference.

Righe come «il sito è bello» o «funziona bene» non sono una pass bar: trasformale in qualcosa da controllare, oppure chiedi alla persona cosa vorrebbe vedere per dire che va bene.

Se non riesci a scrivere la pass bar, il progetto non è ancora chiaro: torna alle domande.

## 4. L'approvazione

Mostra la SPEC e chiedi l'ok. **Non scrivere codice prima del sì.** Dopo il sì, il lavoro si fa con la skill **verifica**, che costruisce e controlla finché la pass bar regge.
