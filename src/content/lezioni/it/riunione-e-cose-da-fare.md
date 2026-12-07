---
# BOZZA dall'intervista del 06/12/2026: il testo va riletto e approvato da Alberto.
titolo: Da una riunione a un riassunto con le cose da fare
descrizione: Partire dagli appunti o dalla trascrizione di una riunione e ottenere le decisioni, le cose da fare con chi le fa e per quando, le domande rimaste aperte e la mail di riepilogo da mandare.
lingua: it
gradino: affidare
ordine: 12
tempo: 20 min
serve: la lezione Chiedere bene, dalla prima conversazione
stato: pubblicato
---

Dopo una riunione la parte che si perde più spesso è quella che conta, cioè chi ha detto che avrebbe fatto cosa e per quando, perché nessuno la scrive mentre si parla e il giorno dopo ognuno se la ricorda a modo suo. Claude può trasformare gli appunti o la trascrizione in un riassunto con le decisioni e le cose da fare, e scrivere la mail di riepilogo da mandare a tutti, purché non gli lasci inventare i nomi e le date che nella riunione nessuno ha detto.

## Da cosa partire

Al 06/12/2026 su claude.ai non si possono caricare file audio: l'elenco dei file supportati comprende documenti come PDF, Word e testo, e immagini ([Help Center, caricare file](https://support.claude.com/it/articles/8241126-carica-file-su-claude)). Si parte quindi da un testo, che può essere:

- **la trascrizione** che fa il programma della videochiamata, se l'avete attivata, scaricata come file di testo o copiata;
- **i tuoi appunti**, anche disordinati e pieni di abbreviazioni;
- **un riassunto dettato** subito dopo la riunione con il microfono della casella di chat, come nella lezione [Parlare a Claude invece di scrivere](/it/percorso/parlare-invece-di-scrivere/), quando hai ancora tutto in testa.

Una trascrizione contiene le parole di tutti i partecipanti, quindi va detto prima che si registra, e prima di darla a Claude conviene togliere le parti che non servono e i dati delicati, come cifre riservate o questioni personali.

## Il prompt

La richiesta che funziona separa quello che è stato deciso da quello che è stato solo detto, e obbliga Claude a segnare quello che manca invece di riempirlo.

```text
Ti allego [la trascrizione / i miei appunti] della riunione su [argomento],
con [chi c'era].
Scrivi:
1. le decisioni prese, una per riga;
2. le cose da fare, in una tabella con cosa, chi la fa e entro quando;
3. le domande rimaste aperte.
Usa solo quello che c'è nel testo: se manca chi fa una cosa o la scadenza,
scrivi [da decidere] invece di sceglierli tu.
Poi scrivi la mail di riepilogo per i partecipanti, breve,
con le cose da fare in cima.
```

> [!procedura]
> 1. Prepara il testo della riunione e togli le parti che non servono.
> 2. Apri una chat nuova, allega il file o incolla il testo, e incolla il prompt qui sopra, completato.
> 3. Controlla la tabella delle cose da fare contro quello che ricordi, e correggi i nomi e le date sbagliate.
> 4. Decidi tu i [da decidere], oppure portali nella mail come domande.
> 5. Rileggi la mail e mandala tu, dal tuo programma di posta.

> [!approfondimento] Per chi ha un piano Team o Enterprise
> **Claude Meetings**, al 06/12/2026 in beta sui piani Team ed Enterprise, fa entrare Claude in una chiamata Google Meet come partecipante visibile: prende appunti, risponde alle domande e alla fine lascia una pagina con il riepilogo, le cose da fare e la trascrizione. Prima di aggiungerlo bisogna che tutti i partecipanti siano d'accordo con la trascrizione ([Help Center, al 06/12/2026](https://support.claude.com/it/articles/18325154-usa-claude-meetings)).

> [!errore]
> **Il responsabile inventato.** Se nella riunione nessuno ha detto chi fa una cosa, Claude può assegnarla a chi gli sembra più probabile, e nella mail diventa un impegno che quella persona non ha preso: per questo il prompt gli fa scrivere [da decidere].

> [!errore]
> **La discussione presa per decisione.** Una proposta di cui si è parlato a lungo può finire tra le decisioni anche se nessuno l'ha approvata, quindi l'elenco delle decisioni va riletto con chi c'era, o almeno controllato con i tuoi appunti, prima di mandare la mail.

> [!esercizio]
> Prendi gli appunti o la trascrizione dell'ultima riunione a cui hai partecipato, anche una call breve, e usa il prompt.
> - Conta quante cose da fare hanno chi e quando, e quante sono [da decidere].
> - Correggi la tabella con quello che ricordi.
> - Scrivi la mail di riepilogo e confrontala con quella che avresti scritto tu.

> [!verifica]
> - [ ] Le decisioni e le cose da fare sono separate dalle domande aperte.
> - [ ] Nessun nome e nessuna data sono stati aggiunti da Claude senza che qualcuno li avesse detti.
> - [ ] Hai riletto la mail prima di mandarla tu.
