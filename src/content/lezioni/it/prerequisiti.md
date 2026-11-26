---
# BOZZA dall'intervista del 25/11/2026: il testo va riletto e approvato da Alberto.
titolo: Prima di iniziare
descrizione: Le impostazioni da attivare e la skill kickoff da installare una volta sola, che serve a tutte le lezioni del percorso.
lingua: it
gradino: chiedere
ordine: 1
tempo: 10 min
serve: un account Claude, meglio se a pagamento
stato: bozza
---

Ogni lezione del percorso ti dà una skill da scaricare, cioè un file che insegna a Claude come fare un lavoro preciso, e tutte partono dalla stessa skill, il kickoff, che prima di iniziare ti fa le domande giuste una alla volta.

## Il piano

Le skill funzionano anche sul piano gratuito, ma l'intervista iniziale richiede parecchi messaggi e sul gratuito il limite arriva presto, quindi per seguire il percorso conviene un piano a pagamento.

## Le impostazioni

> [!procedura]
> 1. Apri claude.ai e vai in **Impostazioni > Funzionalità**.
> 2. Attiva **l'esecuzione del codice e la creazione di file**: senza questa opzione le skill non si caricano.

## La skill kickoff

Il kickoff è la skill che chiede a cosa serve il lavoro, chi lo guarda, che materiale c'è, che tono vuoi e in che formato ti serve, e chiude con un riassunto da confermare prima di iniziare.

> [!procedura]
> 1. Scarica [kickoff.zip](/scarica/kickoff.zip) e non aprirlo.
> 2. Su claude.ai vai in **Customize > Skills**.
> 3. Premi **+**, poi **Create skill**, poi **Upload a skill**.
> 4. Carica lo zip così com'è.
> 5. Controlla che **kickoff** compaia nella lista con l'interruttore acceso.

> [!errore]
> Se Claude dice che lo zip non contiene una skill, di solito lo zip è stato aperto e richiuso: scaricalo di nuovo e caricalo senza aprirlo.

## Facoltativo: ui-ux-pro-max

<!-- Da provare su claude.ai prima di pubblicare: gli script Python della skill devono girare con l'esecuzione del codice. -->

[ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) è una raccolta di skill gratuita, con licenza MIT, che contiene palette e coppie di font già provate: le skill del percorso la usano se c'è, e funzionano anche senza.

> [!verifica]
> - [ ] L'esecuzione del codice è attiva.
> - [ ] **kickoff** è nella lista delle skill, acceso.
> - [ ] In una chat nuova, scrivendo «aiutami a preparare una presentazione», Claude ti fa una domanda alla volta.

Fonte per il caricamento: [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude), Help Center di Anthropic.
