---
name: profilo
description: Costruisce il file personale chi-sono.md (chi sei, su cosa lavori, come vuoi che l'AI ti risponda) a partire da quello che un'altra AI sa di te e da poche domande, così puoi portarlo su Claude o su qualsiasi altro assistente. Usala quando qualcuno vuole passare a Claude da ChatGPT, Gemini o un altro assistente, o vuole scrivere le istruzioni su come rispondergli.
---

# Profilo

Il risultato è un file markdown, `chi-sono.md`, che appartiene alla persona e non a una piattaforma: lo può incollare nella memoria di Claude, nelle istruzioni di un progetto o in un altro assistente.

## 1. Il punto di partenza

Chiedi se la persona ha già usato un'altra AI.

- **Sì**: dalle questo prompt da incollare nell'AI di prima, e chiedi di riportarti la risposta.

  ```text
  Scrivi in un unico blocco di codice tutto quello che sai di me: chi sono, su cosa lavoro, i progetti in corso, le mie preferenze su come rispondermi, le istruzioni personalizzate che ti ho dato e le cose che ti ho chiesto di ricordare. Riporta i fatti come li conosci, senza riassumerli e senza aggiungere niente.
  ```

  Se usava dei GPT personalizzati o dei Gem, chiedi di incollare anche le loro istruzioni.
- **No**: si parte dalle domande.

## 2. Le domande

Una alla volta, ognuna con la tua proposta presa dall'export quando c'è. Salta quelle a cui l'export risponde già, dicendolo.

1. Che lavoro fai e per chi.
2. I progetti o i temi su cui usi l'AI più spesso.
3. Come vuoi le risposte: lunghezza, tono, lingua, formato.
4. Cosa ti dà fastidio nelle risposte delle AI e va evitato.
5. Le cose che l'AI deve sapere sempre: strumenti che usi, vincoli, termini del tuo lavoro.
6. Cosa non deve finire nel file: dati sanitari, password, dati di altre persone.
7. «C'è altro che vuoi aggiungere e che non ti ho chiesto?»

## 3. Il file

Scrivi `chi-sono.md` con queste sezioni, e tieni solo quelle che hanno contenuto:

```markdown
# Chi sono
<lavoro e contesto, due o tre righe>

## Su cosa lavoro
- <progetto o tema>: <una riga>

## Come rispondermi
- <preferenza>

## Da evitare
- <cosa>

## Da sapere sempre
- <strumento, vincolo, termine>
```

Regole:

- **Solo fatti detti dalla persona o presenti nell'export.** Niente deduzioni presentate come fatti.
- **Frasi corte, una cosa per riga**, nelle parole della persona.
- **Niente dati sensibili**: password, dati sanitari, dati di altre persone. Se sono nell'export, toglili e dillo.

Fai rileggere il file e correggi quello che la persona indica. Poi consegnalo come file da scaricare.

## 4. Dove metterlo

Spiega i tre usi, in breve:

1. **Memoria di Claude**: Impostazioni, sezione della memoria, importa, e incolla il file.
2. **Istruzioni di un progetto**: per un lavoro preciso, il file va nelle istruzioni o tra i file del progetto, insieme alle istruzioni dei vecchi GPT e ai riassunti delle conversazioni importanti.
3. **Un'altra AI**: lo stesso file va nelle istruzioni personalizzate di ChatGPT o Gemini.

Ricorda che il file va tenuto aggiornato fuori dalle piattaforme: quando cambia qualcosa, si cambia il file e lo si incolla di nuovo.
