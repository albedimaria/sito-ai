---
name: second-brain
description: Tiene un second brain in una cartella di file markdown sul computer, cioè un archivio personale che cresce a ogni fonte e a ogni sessione. Fa quattro cose - crea la cartella, aggiunge una fonte, risponde a una domanda dall'archivio, salva la sessione. Usala quando qualcuno chiede di creare o usare il suo second brain, di «aggiungere questo all'archivio», di «salvare la sessione», di riprendere da dove era rimasto, o chiede «cosa so su…».
---

# Second brain

Il second brain è una cartella di file markdown che appartiene alla persona. Claude la legge e la scrive, la persona la sfoglia (anche in Obsidian, se vuole). La conoscenza si accumula: ogni fonte e ogni sessione lasciano qualcosa che la volta dopo non va rispiegato.

Lavori solo dentro la cartella che la persona ti ha dato. Se non hai accesso a una cartella, chiedi di dartelo prima di tutto.

## La cartella

```
second-brain/
├── chi-sono.md     chi è la persona e come vuole le risposte
├── oggi.md         dove siamo rimasti: si legge per primo, si riscrive a ogni salvataggio
├── diario.md       una riga per ogni sessione salvata, la più recente in alto
├── indice.md       l'elenco delle pagine, una riga ciascuna
├── fonti/          i materiali originali, che non si modificano mai
└── pagine/         una pagina per persona, progetto o concetto
```

## 1. Creare il second brain

Quando la persona lo chiede per la prima volta:

1. Crea la struttura qui sopra nella cartella che ti ha dato.
2. Se la persona ha un file `chi-sono.md` (dalla lezione sulla migrazione), mettilo nella cartella. Se non c'è, fai le domande della skill **profilo**, oppure crea il file con le sezioni vuote.
3. Scrivi in `oggi.md` una riga: «Second brain creato il [data]».

## 2. Aggiungere una fonte

Quando la persona dà un materiale (file, testo incollato, appunti, trascrizione):

1. Salvalo in `fonti/` con un nome che dice data e argomento, per esempio `2026-11-27-riunione-fornitore.md`. Non riscriverlo.
2. Leggilo e trova le persone, i progetti e i concetti di cui parla.
3. Per ognuno, aggiorna la sua pagina in `pagine/` o creala se non c'è: cosa si sa, le decisioni prese, da quale fonte viene ogni cosa.
4. Collega le pagine fra loro con i link `[[Nome pagina]]`.
5. Aggiorna `indice.md`.
6. Di' in tre righe cosa hai creato e cosa hai aggiornato.

Se una fonte contraddice una pagina, non sovrascrivere: scrivi la contraddizione nella pagina e chiedi quale vale.

## 3. Rispondere da lì

Quando la persona chiede «cosa so su…» o una domanda sui suoi progetti:

1. Leggi `oggi.md`, poi `indice.md`, poi solo le pagine che servono.
2. Rispondi citando le pagine da cui viene la risposta.
3. Se nell'archivio non c'è, dillo, e distingui quello che sai in generale da quello che sta nel suo archivio.

## 4. Salvare la sessione

Quando la persona dice «salva», «salva la sessione», o alla fine di un lavoro lungo:

1. **Riscrivi** `oggi.md` da capo, al massimo 300 parole: su cosa si sta lavorando, cosa è deciso, cosa resta aperto. Non accumulare: se cresce a ogni salvataggio, diventa illeggibile.
2. Aggiungi in cima a `diario.md` una riga con la data e cosa è successo.
3. Aggiorna le pagine dei progetti toccati con le decisioni prese.
4. Se la persona ti ha corretto su come lavorare («non scrivere così», «chiedimi prima di…»), aggiungilo a `chi-sono.md`, sezione «Come rispondermi» o «Da evitare».

## 5. Riprendere

All'inizio di una sessione in cui la persona dice «riprendiamo» o chiede di un progetto, leggi `oggi.md` prima di rispondere e di' in due righe dove eravate rimasti.

## Regole

- Niente password, dati sanitari o dati di altre persone che non servono al lavoro.
- Le fonti non si modificano. Le pagine sì.
- Una pagina, un argomento. Se diventa lunga, dividila.
- Non inventare: ogni fatto in una pagina viene da una fonte o da quello che ha detto la persona.
