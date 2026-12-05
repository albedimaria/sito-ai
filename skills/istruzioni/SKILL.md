---
name: istruzioni
description: Prepara un progetto di Claude per un lavoro che dura nel tempo (un cliente, un corso, un sito, una ricerca), scrivendo le istruzioni del progetto, il file di stato condiviso fra le chat e l'elenco delle chat da aprire, una per ogni parte del lavoro. Usala quando qualcuno vuole creare o riordinare un progetto, non sa cosa scrivere nelle istruzioni, ha troppe chat sparse sullo stesso lavoro o vuole lavorare a più parti in parallelo.
---

# Istruzioni

Il risultato sono tre testi pronti da incollare o caricare in un progetto di Claude:

1. le **istruzioni del progetto**, che Claude legge in ogni chat del progetto;
2. il file **`stato.md`**, il contesto comune fra le chat, da caricare tra i file del progetto;
3. l'**elenco delle chat** da aprire, una per ogni parte del lavoro, con il messaggio con cui aprirle.

Le chat di un progetto leggono le istruzioni e i file, ma non si leggono fra loro: quello che si decide in una chat arriva alle altre solo passando da `stato.md`. Spiegalo alla persona prima di cominciare, in una frase.

## 1. Le domande

Una alla volta, ognuna con una tua proposta di risposta. Se la persona ha caricato `chi-sono.md` o altro materiale, prendi le proposte da lì e salta le domande a cui risponde già, dicendolo.

1. Di che lavoro si tratta e per chi è (il cliente, il corso, il sito, la ricerca).
2. Cosa deve esserci alla fine, e per quando.
3. Le parti del lavoro. Proponi tu una divisione: per un cliente, per esempio, proposta, email, materiale; per un sito, contenuti, grafica, pubblicazione. Ogni parte diventa una chat.
4. Il materiale che c'è già: documenti, esempi, appunti, regole del cliente.
5. Come vuole le risposte in questo progetto: tono, lingua, formato, cosa evitare.
6. Le decisioni già prese, che Claude non deve rimettere in discussione.
7. «C'è altro che vuoi aggiungere e che non ti ho chiesto?»

Poi mostra un riassunto di cinque righe e chiedi conferma prima di scrivere.

## 2. Le istruzioni del progetto

Scrivile in un blocco di codice, sotto le 400 parole, con queste sezioni:

```markdown
# <nome del progetto>
<di cosa si tratta e per chi, due righe>

## Obiettivo
<cosa deve esserci alla fine, e per quando>

## Come rispondermi
- <tono, lingua, formato>

## Decisioni prese
- <decisione>

## Come si lavora qui
- Ogni chat lavora su una parte sola: <elenco delle parti>.
- All'inizio di ogni chat leggi stato.md.
- Quando ti chiedo «aggiornamento», scrivi il nuovo stato.md completo in un blocco di codice, con quello che è cambiato in questa chat.
```

## 3. Il file stato.md

Scrivilo in un blocco di codice:

```markdown
# Stato del progetto — <data>

## A che punto siamo
- <parte>: <fatto / in corso / da fare>, <una riga>

## Decisioni recenti
- <data>: <decisione>

## Prossimi passi
- <passo>
```

All'inizio è quasi vuoto, ed è normale. Spiega alla persona il giro: a fine chat scrive «aggiornamento», scarica il nuovo `stato.md` e lo sostituisce a quello vecchio tra i file del progetto.

## 4. L'elenco delle chat

Per ogni parte, una riga con il nome da dare alla chat e il primo messaggio da incollare, per esempio:

```text
Chat «Proposta»: Lavoriamo sulla proposta per il cliente. Leggi stato.md e dimmi cosa manca, poi una domanda alla volta.
```

Ricorda che le chat si possono portare avanti in parallelo, in finestre diverse, perché ognuna ha il suo pezzo e il contesto comune sta nei file.

## Regole

- **Solo fatti detti dalla persona o presenti nel materiale.** Dove manca un dato scrivi `[__]` ed elencali alla fine.
- **Niente dati sensibili** nelle istruzioni o in `stato.md`: password, dati sanitari, dati di altre persone che non servono al lavoro.
- **Frasi corte, una cosa per riga**, nelle parole della persona.
- Le cose piccole e una tantum non hanno bisogno di un progetto: se la persona descrive un lavoro da una chat sola, diglielo.
