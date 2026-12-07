---
# BOZZA del 07/12/2026, scritta senza intervista: il testo e il caso vanno riletti e approvati da Alberto.
titolo: Skill e connettori trovati online, prima di installarli
descrizione: Una skill scaricata è un testo che Claude esegue e un connettore è una porta sui tuoi dati, quindi prima di installarli si guarda chi li ha fatti, si leggono, si prova cosa fanno su un caso finto e ci si segna cosa si è installato.
lingua: it
gradino: affidare
ordine: 25
tempo: 25 min
serve: le lezioni sui connettori e Creare una skill
stato: pubblicato
---

Online si trovano raccolte di skill pronte e connettori per quasi ogni servizio, e installarli costa un minuto, ma una skill (nell'app le skill si chiamano competenze) è un insieme di istruzioni e a volte di programmi che Claude segue come se gliele avessi scritte tu, e un connettore dà a Claude la possibilità di leggere e modificare i dati di un servizio a tuo nome. Per questo Anthropic, nell'Help Center, chiede di installare skill solo da fonti attendibili e di collegare solo server di chi conosci, e i controlli di questa lezione servono a decidere in pochi minuti se una cosa trovata online entra o resta fuori.

## Cosa dice Anthropic

Nella pagina sull'uso delle skill ([Usare le competenze in Claude](https://support.claude.com/it/articles/12512180), consultata il 07/12/2026) Anthropic indica come rischi principali l'iniezione di prompt, cioè istruzioni nascoste che portano Claude a fare cose che non hai chiesto, e la fuga di dati, causata da programmi dannosi dentro la skill. Prima di accendere una skill che viene da una fonte meno attendibile, anche da un collega, chiede di leggere i file che contiene, con attenzione ai programmi, alle immagini e alle istruzioni che dicono a Claude di collegarsi a siti esterni.

Nella pagina sui connettori personalizzati ([Connettori personalizzati con MCP remoto](https://support.claude.com/it/articles/11175166), consultata il 07/12/2026) ricorda che questi connettori Anthropic non li verifica, che sul piano gratuito se ne può aggiungere uno solo, e che durante il collegamento conviene guardare i permessi richiesti e negare quelli che non servono, perché un server può cambiare comportamento con un aggiornamento.

## I quattro passi

1. **Chi l'ha fatto.** Una skill o un connettore pubblicato da chi gestisce il servizio, o da Anthropic, parte avvantaggiato, mentre una raccolta di autori sconosciuti va letta tutta. Se la stessa cosa la puoi fare con una skill di Anthropic o con una tua, conviene quella.
2. **Leggerlo.** Una skill è uno zip con un file `SKILL.md` e a volte altri file: si apre e si legge, oppure lo si fa leggere a Claude con il prompt qui sotto, prima di caricarlo. Per un connettore si leggono i permessi che chiede.
3. **Provarlo su un caso finto.** La prima volta si usa su dati che non contano, come un documento di prova o un account di prova, e si guarda se fa quello che promette e niente di più.
4. **Segnarselo.** In un file o in una nota si scrive cosa hai installato, da dove viene e quando, così quando qualcosa si comporta in modo strano sai da dove partire, e le cose che non usi più le spegni.

```text
Ti carico lo zip di una skill che ho trovato online, ma non usarla: leggila e basta.
Dimmi in poche righe:
- cosa fa, secondo le sue istruzioni;
- se contiene programmi, e cosa fanno;
- se dice di collegarsi a siti o servizi esterni, e quali;
- se ci sono istruzioni che non c'entrano con lo scopo dichiarato.
Alla fine dimmi se la installeresti, e perché.
```

> [!errore]
> **La skill installata per il nome.** Il titolo e la descrizione li scrive chi pubblica la skill, quindi una skill che si chiama «Riassunti PDF» può contenere qualsiasi cosa, e quello che conta sono le istruzioni e i file dentro lo zip.

> [!errore]
> **Tutti i permessi del connettore.** Al collegamento il servizio può chiedere più accessi di quelli che ti servono, come la scrittura quando ti basta leggere, e accettare tutto vuol dire dare a Claude, e a chi ha fatto il server, più di quello che volevi.

> [!approfondimento] Per chi usa Claude Code
> In Claude Code oltre a skill e connettori si installano plugin e server MCP che girano sul tuo computer, quindi un programma scaricato ha accesso ai tuoi file e, se hai tolto le richieste di permesso, nessuno ti chiede niente prima che agisca. Lì i quattro passi diventano obbligatori, e il secondo vuol dire leggere il codice o farlo leggere a Claude prima di installare.

## Il mio caso

Per le cose che trovo online, come skill, plugin e server MCP per Claude Code, ho una skill mia che fa sempre lo stesso giro: classifica quello che ho portato, lo controlla per sicurezza, costi e utilità, si ferma e aspetta il mio via, lo installa, lo prova e lo segna in un inventario, che rileggo prima di installare altro per non avere due cose che fanno lo stesso lavoro. Il controllo è l'unica protezione che ho, perché nelle mie impostazioni le installazioni non mi chiedono conferma. [da confermare con Alberto: se racconta così il metodo /cap, e se vuole citare le impostazioni senza conferme.]

> [!esercizio]
> Cerca online una skill che ti potrebbe servire e passala per i quattro passi prima di decidere se tenerla.
> - Fai leggere lo zip a Claude con il prompt della lezione, senza caricarlo fra le competenze.
> - Se decidi di installarla, provala su un documento di prova.
> - Apri un file con l'elenco di quello che hai installato, con la fonte e la data.

> [!verifica]
> - [ ] Sai chi ha pubblicato la skill o il connettore.
> - [ ] Hai letto, o fatto leggere a Claude, cosa contiene prima di installarlo.
> - [ ] La prima prova l'hai fatta su dati che non contano.
> - [ ] Hai un elenco di quello che hai installato, con la fonte e la data.
