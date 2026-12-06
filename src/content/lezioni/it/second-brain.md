---
# BOZZA dall'intervista del 27/11/2026: il testo va riletto e approvato da Alberto.
titolo: Il tuo second brain
descrizione: Una cartella di file sul tuo computer che Claude legge e aggiorna, così ogni chat nuova sa già chi sei, cosa stai facendo e cosa hai deciso.
lingua: it
gradino: affidare
ordine: 12
tempo: 40 min
serve: l'app desktop di Claude, la lezione Prima di iniziare, e meglio la lezione sulla migrazione
stato: pubblicato
---

Ogni chat nuova con Claude parte senza sapere niente di te, e un second brain è una cartella di file sul tuo computer che Claude legge prima di rispondere e aggiorna quando finisci, così il contesto non va rispiegato e quello che decidi resta.

## A cosa serve

- **Riparti da dove eri.** Dici «riprendiamo» e Claude legge dove eravate rimasti prima di rispondere.
- **Le correzioni restano.** Quello che correggi su come Claude lavora finisce nel file `chi-sono.md` e vale in tutte le chat dopo.
- **Le domande attraversano i progetti.** Dopo qualche settimana puoi chiedere cosa hai già deciso su un tema in un altro progetto, e la risposta arriva dalle tue pagine invece che dalla tua memoria.

Il metodo viene da uno schema di Andrej Karpathy, l'LLM Wiki: l'AI scrive e tiene aggiornate delle pagine che si accumulano, e legge quelle al posto dei documenti grezzi. Io lo uso da giugno 2026 con circa cento pagine e duecento sessioni salvate.

## Com'è fatta la cartella

| file o cartella | cosa contiene |
|---|---|
| `chi-sono.md` | chi sei e come vuoi le risposte |
| `oggi.md` | dove sei rimasto, riscritto a ogni salvataggio |
| `diario.md` | una riga per ogni sessione salvata |
| `indice.md` | l'elenco delle pagine |
| `fonti/` | i materiali originali, che non si toccano |
| `pagine/` | una pagina per persona, progetto o concetto |

## Crearlo

> [!procedura]
> 1. Scarica [second-brain.zip](/scarica/second-brain.zip) e caricalo come nella lezione Prima di iniziare.
> 2. Crea sul computer una cartella vuota, per esempio `Documenti/second-brain`.
> 3. Apri l'app desktop di Claude e dagli accesso a quella cartella.
> 4. Scrivi: «Usa la skill second-brain e crea il mio second brain in questa cartella».
> 5. Se hai già `chi-sono.md` dalla lezione sulla migrazione, caricalo quando Claude lo chiede.

<!-- Da verificare sull'app desktop: il nome esatto del comando per dare accesso a una cartella (dopo il 16/09/2026 Cowork e chat sono un solo Claude). -->

## Usarlo

Le frasi che servono sono tre:

- **«Aggiungi questa fonte»**, con un file o un testo: Claude lo salva in `fonti/` e aggiorna le pagine di cui parla.
- **«Cosa so su…»**: Claude risponde dalle tue pagine e ti dice da quali.
- **«Salva la sessione»**, alla fine: Claude riscrive `oggi.md`, aggiunge una riga al diario e aggiorna le pagine dei progetti.

All'inizio della chat dopo, basta «riprendiamo».

> [!errore]
> Se `oggi.md` si allunga a ogni salvataggio, dopo qualche settimana Claude impiega metà della chat a leggerlo, quindi va riscritto da capo, ed è quello che fa la skill. A me è arrivato a 149 KB prima di accorgermene.

## Guardarlo

La cartella è fatta di file di testo che si aprono con qualsiasi programma. Se vuoi vedere come le pagine si collegano fra loro, [Obsidian](https://obsidian.md) è gratuito: apri la cartella come vault e hai la vista a grafo dei link.

Visto che la cartella è sul tuo computer, il backup lo fai tu: basta metterla dentro una cartella sincronizzata, come OneDrive, Google Drive o iCloud.

> [!esercizio]
> Crea il tuo second brain con la skill second-brain e dagli in pasto le fonti di un argomento che ti interessa, come il tuo lavoro, un corso che segui o un progetto personale.
> - Comincia da tre o quattro fonti e guarda quali pagine crea Claude.
> - Usalo per una settimana, chiudendo le sessioni con il salvataggio.
> - Alla fine fagli una domanda che mette insieme due fonti diverse e controlla da dove prende la risposta.

> [!verifica]
> - [ ] La cartella ha `chi-sono.md`, `oggi.md`, `diario.md`, `indice.md`, `fonti/` e `pagine/`.
> - [ ] Hai aggiunto una fonte e Claude ha creato almeno una pagina.
> - [ ] Hai salvato una sessione, e in una chat nuova «riprendiamo» ti dice dove eri rimasto.

## Per chi sale a costruire

Con Claude Code lo stesso schema si fa con il plugin `claude-obsidian`, che aggiunge comandi per controllare i link rotti e le pagine orfane: è quello che uso io, e lo spiego nel gradino costruire.
