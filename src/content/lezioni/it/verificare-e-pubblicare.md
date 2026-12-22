---
# BOZZA dall'intervista del 27/11/2026: il testo va riletto e approvato da Alberto.
titolo: Verificare e mettere online
descrizione: Costruire a giri brevi controllando la pass bar finché regge, rileggere le modifiche e pubblicare gratis, con le trappole che fanno sembrare finito un lavoro che non lo è.
lingua: it
gradino: costruire
ordine: 28
tempo: 60 min
serve: la lezione La prima versione funzionante
stato: pubblicato
---

Il lavoro è finito quando ogni controllo della pass bar è stato eseguito e passa, e la skill **verifica** fa costruire Claude a giri brevi, controllando a ogni giro, finché succede.

## Il giro

Scrivi «Usa la skill verifica e costruisci il progetto seguendo la SPEC», e Claude lavora a pezzi piccoli: fa un pezzo, esegue i controlli che quel pezzo tocca, segna cosa passa con la prova e sistema quello che non passa. Tu guardi le prove.

## Le trappole

> [!errore]
> **Il verde bugiardo.** Un controllo che non trova niente da controllare dà verde lo stesso: se il test che conta le lezioni ne trova zero, zero errori sembra un successo. Per questo nel mio sito il controllo dei contenuti fallisce apposta quando non trova niente, e un controllo che passa troppo facilmente va provato rompendo qualcosa.

> [!errore]
> **Le chiavi nel codice.** Una chiave o una password salvata nei file finisce su git e da lì online, quindi va in un file `.env` escluso da git, e se è già finita su git va cambiata nel servizio da cui viene.

> [!errore]
> **Il sito online diverso da quello sul computer.** Dopo la pubblicazione i controlli vanno rifatti sul link pubblico, perché la versione online può servire file vecchi o avere impostazioni diverse.

## La review

Quando la pass bar è verde, Claude rilegge tutte le modifiche dall'inizio cercando errori, file dimenticati e testo segnaposto. Su Claude Code c'è anche il comando `/code-review`, che fa la stessa cosa in modo più approfondito.

## Online, gratis

Per un sito statico bastano [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) o [Netlify](https://www.netlify.com), che hanno un piano gratuito: crei tu l'account e colleghi il repository, e la skill ti dice cosa fare passo per passo. I limiti dei piani gratuiti e il collegamento di un dominio tuo sono nella lezione [Hosting, deploy e dominio](/it/lezioni/hosting-deploy-e-dominio/).

> [!procedura]
> 1. Chiedi: «Usa la skill verifica: voglio mettere online il progetto».
> 2. Crea l'account sull'hosting che Claude ti propone e collega il repository quando te lo chiede.
> 3. Dai il «vai» per la pubblicazione.
> 4. Controlla che Claude rifaccia la pass bar sul link online.

> [!esercizio]
> Porta online il progetto della lezione Il primo progetto nella scheda Code, o un altro piccolo progetto tuo, seguendo la skill verifica fino al link pubblico.
> - Prova almeno un controllo rompendo apposta qualcosa, per vedere che se ne accorge.
> - Prima di pubblicare chiedi a Claude di cercare chiavi e password nei file.
> - Apri il link dal telefono e da un altro computer, e passa di nuovo la pass bar da lì.

> [!verifica]
> - [ ] Ogni riga della pass bar è spuntata con la sua prova.
> - [ ] Almeno un controllo è stato provato rompendo qualcosa apposta.
> - [ ] Nessuna chiave o password è nei file del progetto.
> - [ ] Il sito si apre dal link e la pass bar passa anche lì.
