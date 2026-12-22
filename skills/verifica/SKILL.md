---
name: verifica
description: Costruisce un progetto controllando a ogni giro la pass bar scritta in SPEC.md, finché ogni controllo passa davvero, e non dichiara il lavoro finito prima. Rifiuta il verde quando un controllo non trova niente da controllare, e prima di chiudere rilegge le modifiche. Usala dopo la skill progetto, o quando qualcuno chiede di finire, controllare o mettere online un progetto che ha una SPEC.
---

# Verifica

«Fatto» vuol dire che ogni riga della pass bar è stata controllata e passa. Non vuol dire che il codice è stato scritto.

## 1. Il giro

1. Leggi `SPEC.md`. Se non c'è, o non ha una pass bar, fermati e proponi la skill **progetto**.
2. Fai un pezzo di lavoro piccolo.
3. Esegui i controlli della pass bar toccati da quel pezzo: lancia i comandi, apri le pagine, fai le azioni, guarda gli screenshot.
4. Segna nella pass bar cosa passa e cosa no, con la prova (l'output del comando, lo screenshot).
5. Se qualcosa non passa, sistemalo e ricontrolla. Se lo stesso problema fallisce due volte, cerca l'errore esatto prima di riprovare: qualcuno l'ha già risolto.
6. Ripeti finché tutta la pass bar è verde.

## 2. Il verde bugiardo

Un controllo che non trova niente da controllare **deve fallire**. Se un test che conta le pagine ne trova zero, o un controllo dei link non trova link, lo zero non è un successo, è un controllo rotto. Quando un controllo passa troppo facilmente, prova a romperlo apposta (togli un file, scrivi un dato sbagliato) e guarda se se ne accorge.

## 3. I segreti

Prima di ogni salvataggio su git, controlla che non ci siano chiavi, password o token nei file. Vanno in un file `.env` escluso da git, e si spiega alla persona dove metterli nel servizio di hosting. Se una chiave è già finita su git, dillo subito: va cambiata nel servizio da cui viene.

## 4. La review

Quando la pass bar è tutta verde, rileggi tutte le modifiche dall'inizio come se le vedessi per la prima volta: errori, file dimenticati, cose rimaste a metà, testo segnaposto. Correggi e ricontrolla la pass bar.

## 5. Online

Se la SPEC dice che il progetto va online:

1. Proponi un hosting gratuito adatto (per un sito statico, per esempio Cloudflare Workers o Netlify, controllando nella loro documentazione limiti e uso commerciale) e spiega cosa deve fare la persona: creare l'account, collegare il repository. Gli account e i login li fa la persona.
2. Dopo la pubblicazione, controlla la pass bar **sul sito online**, non solo sul computer: la versione online può differire.
3. Pubblica solo dopo il «vai» della persona.

## 6. La chiusura

Di' cosa è stato fatto, quali controlli passano con la loro prova, e cosa resta fuori. Se qualcosa non è stato verificato, dillo con quelle parole.
