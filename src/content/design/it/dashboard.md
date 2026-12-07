---
# BOZZA del 07/12/2026 dalla skill dashboard-template di Alberto, scritta senza intervista: il PM la conferma con Alberto, testo e caso vanno riletti.
titolo: Una dashboard che si legge
descrizione: Far costruire a Claude una dashboard partendo da chi la guarda, con l'essenziale in vista per il cliente e i dettagli in una sezione a parte, ogni numero con un riferimento per capire se va bene, e uno stile scelto per quella dashboard.
lingua: it
ordine: 7
tempo: 40 min
serve: la lezione Due o tre direzioni, e un elenco dei numeri che vuoi vedere
stato: pubblicato
---

Una dashboard fatta da Claude senza indicazioni mette tutti i numeri che trova in una griglia di riquadri uguali, con lo stesso peso e senza dire se un valore è buono o cattivo, e chi la apre deve capire da solo cosa guardare. Una dashboard che si legge parte invece da una domanda, cioè chi la guarda e cosa deve decidere dopo averla guardata, e da lì si decide cosa sta in vista, cosa va in una sezione a parte e come si legge ogni numero.

## Chi la guarda

La stessa dashboard ha spesso due pubblici, e conviene progettarli separati.

| chi | cosa cerca | cosa vede |
|---|---|---|
| il cliente, o chi usa il servizio | se va tutto bene e cosa deve fare | tre o quattro numeri, lo stato, le azioni |
| chi gestisce, cioè tu | perché un numero è cambiato | i dettagli, i registri, i costi, in una sezione a parte |

I dettagli per chi gestisce non spariscono, stanno in un pannello che si apre o in una pagina separata, così non tolgono spazio a quello che il cliente deve vedere subito.

## Ogni numero con un riferimento

Un numero da solo non dice niente: «82 chiamate» è tanto o poco? Accanto a ogni numero ci va un riferimento per leggerlo, come il valore della settimana prima, un obiettivo o una soglia oltre la quale qualcosa non va, e un colore solo quando il numero esce dalla soglia, così il colore attira l'occhio dove serve.

## Lo stile, scelto per quella dashboard

Lo stile si decide come nella lezione [Due o tre direzioni](/it/design/direzioni/), partendo da chi la usa e dove: una dashboard che il cliente apre dal telefono una volta al giorno non è quella che tu tieni aperta sul monitor tutto il pomeriggio. I componenti, come tabelle, grafici e filtri, si installano già pronti come nella lezione [Componenti già pronti](/it/design/componenti/), e prima di mostrarla si controllano gli allineamenti, il contrasto e la dimensione dei testi come nella lezione [I controlli prima di pubblicare](/it/design/controlli/).

```text
Mi serve una dashboard per [chi la guarda], che la apre [dove e quanto spesso] per decidere [cosa].
I numeri che ho sono: [elenco].
Prima di scrivere codice:
1. dividi i numeri fra quelli che il cliente deve vedere subito e i dettagli per chi gestisce;
2. per ogni numero proponi un riferimento per capire se va bene (periodo prima, obiettivo o soglia);
3. proponimi due o tre direzioni di stile pensate per questa dashboard, senza partire da uno stile predefinito.
Aspetta che scelga prima di costruire.
```

> [!errore]
> **La griglia di riquadri uguali.** Dieci numeri con lo stesso peso costringono chi guarda a leggerli tutti, mentre tre numeri in grande e il resto nella sezione a parte gli dicono subito se va tutto bene.

> [!errore]
> **Lo stile che si ripete.** Se dai a Claude uno stile pronto come punto di partenza, tutte le tue dashboard finiranno per somigliarsi, quindi uno stile collaudato si usa solo quando serve fare in fretta, e per il resto lo stile si propone su misura per ogni pubblico nuovo.

> [!approfondimento] Se lavori su claude.ai
> Una prima versione della dashboard, con dati di esempio, si può fare anche come artifact, come nella lezione [Artifacts](/it/percorso/artifacts/), per far vedere a chi la userà come sarà prima di costruirla con Claude Code.

## Il mio caso

Le dashboard dei miei voice agent le costruisco con una skill che segue questo metodo, con la parte del cliente chiara e la parte di chi gestisce più scura, in una sezione a scomparsa, e i numeri per chi gestisce solo lì. Per mesi la skill partiva da uno stile collaudato, e il 15/10/2026 mi sono accorto che per questo tutte le mie interfacce avevano gli stessi colori: da allora di default Claude propone uno stile su misura per ogni dashboard, e quello collaudato resta solo per quando voglio fare in fretta. [da confermare con Alberto: se vuole la lezione, e se racconta così il caso del 15/10.]

> [!esercizio]
> Scegli una cosa che controlli spesso, come le vendite, le prenotazioni o le ore di lavoro, e fai progettare a Claude la sua dashboard con il prompt della lezione.
> - Dividi i numeri fra quelli in vista e quelli nella sezione a parte.
> - Dai un riferimento a ogni numero in vista.
> - Scegli uno stile fra quelli che Claude ti propone prima di costruirla.

> [!verifica]
> - [ ] In vista ci sono al massimo quattro numeri, ognuno con il suo riferimento.
> - [ ] I dettagli per chi gestisce stanno in una sezione a parte.
> - [ ] Il colore compare solo quando un numero esce dalla soglia.
> - [ ] Lo stile l'hai scelto fra due o tre proposte pensate per questa dashboard.
