---
# BOZZA dall'intervista del 27/11/2026: il testo va riletto e approvato da Alberto.
titolo: Le attività programmate
descrizione: Un lavoro che Claude fa da solo a un orario fisso, per esempio leggere le mail della giornata e lasciarti un riassunto, con le regole che servono perché giri bene anche quando non guardi.
lingua: it
gradino: affidare
ordine: 19
tempo: 30 min
serve: un piano a pagamento e la lezione Prima di iniziare
stato: pubblicato
---

Un'attività programmata è un compito che Claude fa da solo a un orario fisso, come leggere le mail arrivate nella giornata e lasciarti un riassunto con le cose urgenti in cima, e il punto della lezione è scriverla in modo che faccia la cosa giusta proprio quando tu non stai guardando.

Questa lezione chiede un piano a pagamento, perché le attività programmate ci sono solo da Pro in su ([Help Center](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork)).

## Il mio caso

Tre sere a settimana alle 19 un'attività legge le mail con le offerte di lavoro, toglie quelle già viste, dà a ognuna un punteggio e mi lascia un riassunto con il CV da usare già scelto. Io leggo e decido dove candidarmi, e l'attività non manda niente.

## Crearla con la skill

La skill **attività** ti fa le domande (cosa deve fare, da dove legge, quando, dove lascia il risultato, cosa conta) e ti scrive le istruzioni da incollare, con le regole di sicurezza già dentro.

> [!procedura]
> 1. Scarica [attivita.zip](/scarica/attivita.zip) e caricalo come nella lezione Prima di iniziare.
> 2. In una chat scrivi: «Usa la skill attività: vorrei che ogni [quando] tu [cosa]».
> 3. Rispondi alle domande e copia le istruzioni che Claude ti scrive.
> 4. Apri le attività programmate, da **Pianificate** (Scheduled) nella barra laterale o, se hai il menu nuovo, da **Libreria > Programmate**, crea un'attività nuova, incolla le istruzioni e scegli la frequenza.
> 5. Falla girare una volta a mano e controlla il risultato prima di lasciarla andare da sola.

## I tre errori

> [!errore]
> **L'attività dipende dal computer.** Quando le attività giravano sul computer funzionavano solo con il computer acceso e l'app aperta, e a me è saltata due volte su quattro in un mese. Oggi girano nel cloud anche a computer spento e quelle create sul computer ci si spostano da sole, quindi controlla fra le attività programmate che le tue siano passate, e ricorda che un'attività nel cloud usa i connettori e i file salvati nel tuo account Claude, e non le cartelle del computer ([Help Center](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork)).

> [!errore]
> **La fonte non si raggiunge e il riassunto esce vuoto.** Un riassunto vuoto sembra «oggi non è arrivato niente», quindi l'attività deve scrivere in cima che non è riuscita a leggere la fonte invece di consegnare un risultato vuoto che sembra a posto.

> [!errore]
> **L'attività agisce mentre non ci sei.** Un'attività che manda mail, paga o cancella da sola sbaglia senza che nessuno se ne accorga, quindi le mie attività leggono e preparano, e l'invio resta a me.

> [!esercizio]
> Pensa a una cosa che controlli a mano tutti i giorni o tutte le settimane, come una casella di posta, una cartella condivisa o una pagina che si aggiorna, e trasformala in un'attività programmata con la skill attività.
> - Fai leggere e preparare all'attività, e tieni per te l'invio o la decisione.
> - Falla girare una volta a mano e correggi le istruzioni finché il risultato ti serve.
> - Per la prima settimana controlla tutti i risultati, poi solo quando qualcosa non torna.

> [!verifica]
> - [ ] L'attività è fra quelle programmate, con la frequenza giusta.
> - [ ] Il primo giro a mano ha prodotto il risultato nel posto previsto.
> - [ ] Hai provato a staccare la fonte (per esempio togliendo l'accesso a una cartella) e l'attività ha scritto che non riusciva a leggerla.
> - [ ] Le istruzioni dicono che l'attività non manda, non paga e non cancella niente.

Il caso studio sull'invoice agent racconta un'automazione più grande, quella delle mie fatture.
