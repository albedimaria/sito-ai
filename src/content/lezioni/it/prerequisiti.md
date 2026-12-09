---
# BOZZA dall'intervista del 25/11/2026: il testo va riletto e approvato da Alberto.
titolo: Prima di iniziare
descrizione: Le impostazioni da attivare, come scegliere il modello e la skill kickoff da installare una volta sola, che serve a tutte le lezioni del percorso.
lingua: it
gradino: chiedere
ordine: 1
tempo: 15 min
serve: un account Claude, anche gratuito
stato: pubblicato
---

Ogni lezione del percorso ti dà una skill da scaricare, cioè un file che insegna a Claude come fare un lavoro preciso, e tutte partono dalla stessa skill, il kickoff, che ti fa le domande giuste prima di iniziare.

## Le impostazioni

> [!procedura]
> 1. Apri il menu dell'account in basso a sinistra e vai in **Impostazioni > Funzionalità** (Settings > Capabilities).
> 2. Controlla che **Creazione e modifica di file** sia accesa: senza questa opzione le skill non funzionano ([Help Center](https://support.claude.com/it/articles/12512180), consultato il 09/12/2026).

## La skill kickoff

Il kickoff è la skill che chiede a cosa serve il lavoro, chi lo guarda, che materiale c'è, che tono vuoi e in che formato ti serve, e chiude con un riassunto da confermare prima di iniziare.

> [!procedura]
> 1. Scarica [kickoff.zip](/scarica/kickoff.zip) e non aprirlo.
> 2. Apri **Plugin** (Plugins) dal menu a sinistra, oppure vai su claude.ai/plugins.
> 3. Premi **Aggiungi** (Add), poi **Carica plugin** (Upload plugin).
> 4. Carica lo zip così com'è.
> 5. Controlla che **kickoff** compaia fra i tuoi plugin, nel filtro **Skills**.

> [!errore]
> Se Claude dice che lo zip non contiene una skill, di solito lo zip è stato aperto e richiuso: scaricalo di nuovo e caricalo senza aprirlo.

## Il modello giusto

Il modello si sceglie dal suo nome accanto al pulsante di invio, e da lì anche l'**Impegno** (Effort), cioè quanto Claude ragiona prima di rispondere, su più livelli. Per le cose di tutti i giorni le impostazioni di partenza vanno bene, mentre per un lavoro complesso, come analizzare un documento lungo o pianificare un progetto, conviene alzare l'impegno, e il modello si può cambiare anche a metà chat ([Help Center](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)).

Se non sai quale scegliere, chiedilo a Claude stesso descrivendo il lavoro:

```text
Devo [descrivi il lavoro]. Quale modello e quale livello di impegno mi consigli tra quelli del menu, e perché?
Se non sei sicuro dei modelli disponibili oggi, dimmelo e ti scrivo io quelli che vedo nel menu.
```

> [!errore]
> Claude conosce i modelli usciti fino a quando è stato addestrato, quindi a volte consiglia un modello che nel menu non c'è più: incollagli i nomi che vedi tu e chiedigli di scegliere tra quelli.

> [!approfondimento] Con un piano a pagamento
> Le skill funzionano anche sul piano gratuito, ma le interviste delle skill richiedono parecchi messaggi e sul gratuito il limite arriva presto, quindi per seguire tutto il percorso conviene un piano a pagamento.
>
> I piani a pagamento hanno anche più modelli, compresi i più potenti, che si trovano sotto **Altri modelli** (More models). I modelli più grandi e gli effort più alti consumano il limite di utilizzo più in fretta, quindi conviene tenerli per i lavori che ne hanno bisogno.

## Facoltativo: ui-ux-pro-max

<!-- Da provare su claude.ai prima di pubblicare: gli script Python della skill devono girare con l'esecuzione del codice. -->

[ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) è una raccolta di skill gratuita, con licenza MIT, che contiene palette e coppie di font già provate: le skill del percorso la usano se c'è, e funzionano anche senza.

> [!esercizio]
> Pensa a una cosa che devi preparare nei prossimi giorni, come una mail importante, un piano o un testo da consegnare, e falla partire con la skill kickoff invece di scrivere subito la richiesta.
> - Rispondi alle domande con il materiale che hai già, anche se è disordinato.
> - Alla fine chiedi a Claude quale modello conviene per quel lavoro e prova la differenza.
> - Tieni il riassunto che ti mostra la kickoff, perché ti serve per le richieste dopo.

> [!verifica]
> - [ ] L'esecuzione del codice è attiva.
> - [ ] **kickoff** è nella lista delle skill, acceso.
> - [ ] In una chat nuova, scrivendo «aiutami a preparare una presentazione», Claude ti fa una domanda per messaggio.

Fonte per il caricamento: [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude), Help Center di Anthropic.
