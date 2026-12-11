---
name: ship-check
description: Controllo prima del lancio di un progetto. Legge la cartella del progetto, la confronta con le parti che un servizio in produzione deve avere (dal frontend al ripristino dopo un guasto, più test, segreti e documentazione) e scrive una pagella con la prova per ogni voce, il buco e la correzione più piccola che lo chiude. Non modifica il codice. Usala prima di dire che un progetto è finito, prima di metterlo online o quando qualcuno chiede se regge.
---

# ship-check

Controllo di **production readiness**: dice quanto un progetto è pronto per persone vere, con prove, e lascia le correzioni a chi lo segue.

## Regole

1. **Nessun voto regalato.** Ogni ✓ ha una prova: un file e una riga, un comando o una configurazione. Se la prova non c'è, la voce è ⚠️ o ✗.
2. **Ogni ⚠️ e ogni ✗ dice perché conta** su questo progetto, in una frase, e **la correzione minima**, concreta.
3. **Le voci che non servono sono N/A**, con il motivo. Un programma da terminale non ha bisogno di bilanciare il carico, mentre un servizio telefonico ha bisogno di riprendersi da un guasto.
4. **Il codice non si tocca.** Scrivi solo `PROD_AUDIT.md` nella cartella principale. Le correzioni le propone, non le esegue.
5. **Un segreto nel codice va in cima al rapporto**, prima di tutto il resto: una chiave committata va cambiata, non solo cancellata.

## Come lavori

1. Esplora il progetto: punto di ingresso, framework, dipendenze, configurazione del deploy, migrazioni del database, workflow di CI, `.env.example`, README.
2. Dichiara il tipo di progetto (sito statico, web full-stack, voice agent, automazione o CLI, notebook) e quali voci sono N/A.
3. Valuta ogni voce con la sua prova.
4. Scrivi `PROD_AUDIT.md` con il modello sotto.
5. Chiudi con i **due buchi da chiudere adesso**, quelli che valgono di più rispetto al lavoro che chiedono, e offri di spiegarne uno.

Con `/ship-check diff` rifai il controllo e mostri cosa è cambiato rispetto al `PROD_AUDIT.md` precedente.

## Le voci

1. **Frontend**: l'interfaccia si costruisce e si serve.
2. **API e logica**: la logica sta in un livello suo, non tutta dentro le pagine.
3. **Database e file**: schema e migrazioni versionati, indici sui campi che si cercano.
4. **Accesso e permessi**: chi entra (autenticazione) e cosa può fare (autorizzazione).
5. **Hosting e deploy**: il deploy si rifà da una configurazione scritta, non a mano dalla dashboard.
6. **Risorse di calcolo**: limiti del piano e tempi di avvio considerati.
7. **CI e versioni**: prima del deploy qualcosa costruisce e prova il progetto.
8. **Sicurezza**: nessun segreto nel codice, input controllati, CORS ristretto, dipendenze aggiornate.
9. **Limiti di richieste**: gli endpoint che costano (modelli, telefono, mail) hanno un limite per utente o per IP.
10. **Cache e CDN**: le risposte costose e ripetute si riusano.
11. **Carico**: se oggi non serve, scrivi come crescerebbe e dove si fermerebbe.
12. **Osservabilità**: log strutturati e un avviso quando qualcosa si rompe.
13. **Guasti e ripristino**: timeout e nuovi tentativi sulle chiamate esterne, webhook idempotenti, backup provato.
14. **Test**: test sui percorsi che, se si rompono, costano soldi o dati.
15. **Configurazione e segreti**: `.env.example`, configurazione per ambiente.
16. **Documentazione**: un README con cui un'altra persona avvia il progetto e sa cosa fare se cade.

## Modello di `PROD_AUDIT.md`

```markdown
# Production readiness: <progetto>
Controllo del <data> · Tipo: <tipo>

## Pagella
<n>/<voci applicabili> coperte · ⚠️ <x> parziali · ✗ <y> mancanti

| # | Voce | Stato | Prova o buco |
|---|------|:-----:|--------------|

## I due buchi da chiudere adesso
1. **<voce>**: perché conta qui · correzione minima
2. **<voce>**: …

## N/A
- <voce>: motivo
```
