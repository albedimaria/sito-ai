---
# BOZZA del 22/12/2026, dalla scaletta approvata da Alberto lo stesso giorno: il testo va riletto. Prezzi, limiti e regole degli hosting verificati il 22/12/2026 nelle documentazioni ufficiali.
titolo: Hosting, deploy e dominio
descrizione: La differenza fra il computer che ospita un sito, la pubblicazione di una versione e l'indirizzo che si paga ogni anno, con i limiti dei piani gratuiti e i passaggi per comprare un dominio e collegarlo.
lingua: it
gradino: costruire
ordine: 29
tempo: 30 min
serve: un progetto già online con un link gratuito, come alla fine della lezione Verificare e mettere online
stato: pubblicato
---

Un sito pubblicato con un piano gratuito riceve un indirizzo che contiene il nome del servizio, come `mio-sito.netlify.app`. Per averne uno tuo, come `mionome.it`, serve un dominio, che si compra a parte e si collega al sito già online.

## Le tre parole

| parola | che cos'è | quanto costa |
|---|---|---|
| **Hosting** | il servizio che tiene i file del sito su computer sempre accesi e li manda a chi apre la pagina | per un sito piccolo basta spesso un piano gratuito |
| **Deploy** | l'operazione che carica sull'hosting una nuova versione del sito | è compreso nell'hosting, a volte con un limite mensile |
| **Dominio** | l'indirizzo che le persone scrivono nel browser | un canone annuale, pagato a un servizio che si chiama registrar |

Hosting e dominio sono indipendenti: puoi comprare il dominio da un'azienda e tenere il sito su un'altra. Se un giorno cambi hosting l'indirizzo resta lo stesso, perché basta modificare il DNS, cioè la configurazione che dice a quale computer porta quel nome.

## Che cosa succede in un deploy

Quando il repository è collegato all'hosting, ogni modifica mandata su GitHub fa partire un deploy: l'hosting prende i file, costruisce il sito e sostituisce la versione online. Finché il deploy non è concluso, chi apre il link vede la versione precedente.

Molti hosting creano anche un'anteprima, cioè un link separato su cui guardare una modifica prima di pubblicarla, e conservano le versioni passate. Se una pubblicazione rompe qualcosa, puoi chiedere a Claude di rimettere online quella precedente.

## Scegliere l'hosting

Questi sono i piani gratuiti di quattro servizi diffusi, con il limite da conoscere prima di scegliere. I dati sono del 22 dicembre 2026 e cambiano spesso, quindi conviene ricontrollarli nella pagina collegata.

| servizio | il limite del piano gratuito |
|---|---|
| [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) | le visite alle pagine di un sito statico sono gratuite e illimitate; per usare un dominio tuo bisogna affidarne il DNS a Cloudflare |
| [Netlify](https://www.netlify.com/pricing/) | 300 crediti al mese, e ogni pubblicazione ne consuma 15, quindi al massimo 20 pubblicazioni |
| [Vercel](https://vercel.com/legal/terms) | solo per uso personale o non commerciale |
| [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) | vietato per negozi online e servizi a pagamento, con un massimo di 1 GB per sito |

Se il sito serve a un'attività, la prima cosa da leggere è la regola sull'uso commerciale.

## Quando serve un dominio

Il link gratuito basta per una prova, per uno strumento che usi solo tu e per un progetto da mostrare a poche persone. Il dominio serve quando l'indirizzo finisce su un biglietto da visita, in un curriculum o davanti a un cliente, e quando vuoi un'email con lo stesso nome del sito.

## Comprarlo e collegarlo

L'acquisto lo fai tu, con un account intestato a te e i tuoi dati di pagamento. La configurazione puoi affidarla a Claude.

> [!procedura]
> 1. Scegli un nome corto, facile da dettare al telefono, e controlla sul sito di un registrar che sia libero.
> 2. Confronta il prezzo del **rinnovo**, perché quello del primo anno è spesso scontato.
> 3. Compra il dominio e attiva il rinnovo automatico.
> 4. Apri l'email di verifica che ricevi dopo l'acquisto e conferma l'indirizzo.
> 5. Aggiungi il dominio nelle impostazioni dell'hosting, poi chiedi a Claude di configurare il DNS con il prompt qui sotto.

```text
Ho comprato il dominio [nome] da [registrar] e il sito è su [hosting].
Leggi la documentazione aggiornata dell'hosting sui domini personalizzati e collegalo.
Prima di modificare qualcosa mostrami i record DNS che ci sono già e quelli che vuoi
cambiare, e aspetta il mio ok.
Alla fine controlla che:
- il sito si apra con https, con e senza www;
- il vecchio indirizzo gratuito non compaia più nei link e nelle impostazioni del sito.
```

La modifica può richiedere fino a un giorno per arrivare ovunque, quindi un errore nei primi minuti non indica per forza uno sbaglio.

> [!approfondimento] I domini .it
> Un `.it` si compra da un registrar accreditato presso il [Registro .it](https://www.nic.it/it/faq), dura un anno e si rinnova di anno in anno. Può registrarlo un maggiorenne con cittadinanza o residenza in un Paese dello Spazio economico europeo, in Svizzera, nel Regno Unito, a San Marino o in Vaticano. Cloudflare vende i domini al prezzo di costo, ma il `.it` non compare nel [suo elenco](https://www.cloudflare.com/tld-policies/): in quel caso si compra altrove e si collega cambiando i nameserver, cioè i server che ne gestiscono il DNS.

## Gli errori

> [!errore]
> **Il dominio intestato a un altro.** Se lo compra chi ti fa il sito, con il suo account, il giorno in cui smettete di lavorare insieme l'indirizzo resta a quella persona. L'account del registrar deve essere tuo, e a chi ti aiuta dai solo l'accesso che gli serve.

> [!errore]
> **L'email di verifica ignorata.** Se non confermi l'indirizzo, il dominio può essere sospeso e il sito smette di aprirsi. Prima di cliccare controlla che il mittente sia il registrar da cui hai comprato, perché chi ha un dominio riceve anche email false sui rinnovi.

> [!errore]
> **Il DNS modificato alla cieca.** Se il dominio ha già un'email collegata, i suoi record stanno nello stesso elenco di quelli del sito, e cancellarli blocca la posta. Per questo il prompt chiede di vedere i record prima di cambiarli.

## Il mio caso

Il mio portfolio è su GitHub Pages, con un dominio comprato da Cloudflare a circa 10 dollari l'anno. Quando l'ho collegato il deploy risultava riuscito, eppure il dominio rispondeva con un errore 404. Il nome era scritto in un file del progetto, che GitHub ignora quando la pubblicazione passa dalle sue automazioni: andava inserito nelle impostazioni del repository, e da lì il sito si è aperto.

> [!esercizio]
> Prendi un tuo progetto già online e ricostruisci come arriva a chi lo apre. Non serve comprare niente.
> - Scrivi in tre righe qual è l'hosting, che cosa fa partire il deploy e qual è l'indirizzo.
> - Cambia una frase del sito, pubblicala e controlla sul link che sia cambiata.
> - Chiedi a Claude come tornare alla versione precedente su quell'hosting, senza farlo.
> - Cerca un nome che ti piacerebbe e segna il prezzo del rinnovo di due registrar.

> [!verifica]
> - [ ] Sai dire dove sta il tuo sito, come si aggiorna e chi gestisce il suo indirizzo.
> - [ ] Hai visto online una modifica pubblicata da te.
> - [ ] Sai come rimettere online la versione precedente.
> - [ ] Hai letto se il piano gratuito che usi permette l'uso commerciale.
> - [ ] Se hai comprato un dominio, è intestato a te, l'email è verificata e il sito si apre con https, con e senza www.
