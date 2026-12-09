---
# BOZZA scritta da Claude il 05/12/2026 dal metodo frontend di Alberto: va riletta.
titolo: Riconoscere il look da AI
descrizione: Le scelte che Claude fa quando nessuno gli dà una direzione, come chiamarle per nome nel prompt e perché il modello scelto cambia molto il risultato.
lingua: it
ordine: 1
tempo: 30 min
serve: un sito o una pagina fatta con Claude, oppure l'idea di farne una
stato: pubblicato
---

Un sito fatto con Claude senza indicazioni si riconosce subito, perché quando nessuno gli dà una direzione Claude ricade su poche scelte di default, e chiedergli di «evitare il look da AI» non basta, dato che sostituisce un default con un altro, mentre funziona chiamare per nome le scelte da evitare.

## I default più comuni

- sfondo crema o bianco sporco con accenti terracotta;
- una parola del titolo in corsivo e in un altro colore;
- etichette numerate «01 / 02 / 03» sopra le sezioni;
- etichette piccole in monospace o in maiuscolo spaziato;
- bottoni a pillola;
- gradiente viola, oppure fondo quasi nero con un verde acido;
- un titolo centrato sopra tre card uguali con un'icona ciascuna.

Uno o due di questi possono essere una scelta, e se ti piacciono restano, ma quando ce ne sono quattro o cinque insieme la pagina sembra un template.

## Il modello conta

Molto dipende dal modello che scegli, e il consiglio è usare il modello migliore che hai, compatibilmente con quello che devi fare, e tenere i modelli più piccoli per le modifiche precise. Come sceglierlo è nella lezione [Prima di iniziare](/it/percorso/prerequisiti/).

> [!approfondimento] Con un piano a pagamento
> I modelli più grandi si trovano sotto **Altri modelli** (More models): con Fable 5.2 è più facile arrivare a qualcosa di quasi pronto, perché propone già una direzione sua, mentre con Opus 5.5 servono prompt più tecnici, la lista dei default da evitare e più tentativi.

## La skill occhio

La skill **occhio** guarda la tua pagina, trova i default presenti e ti scrive il prompt per la versione successiva, con i divieti chiamati per nome.

> [!procedura]
> 1. Scarica [occhio.zip](/scarica/occhio.zip) e caricalo come nella lezione Prima di iniziare. In Claude Code puoi installare [il file della skill](/scarica/occhio/SKILL.md) come nella lezione Il primo progetto.
> 2. Fai uno screenshot della pagina, intera se puoi.
> 3. In una chat nuova carica lo screenshot e incolla il prompt qui sotto.
> 4. Dai a Claude il prompt che ti ha scritto la skill, guarda la nuova versione e ripeti.

```text
Usa la skill occhio.
Ti ho caricato lo screenshot di [cosa è la pagina], fatta per [per chi].
Deve dare la sensazione di [due o tre parole tue].
Trova i default da AI e scrivimi il prompt per la prossima versione.
```

> [!errore]
> Dopo il primo giro Claude toglie i default che hai vietato e spesso ricade su un altro della lista, quindi il prompt va allungato a ogni giro, e di solito servono due o tre giri prima che la pagina non abbia più segni da AI.

## Dove prendere il gusto

La lista dei divieti toglie il look da template, ma la direzione deve venire da qualcosa che ti piace: siti che ammiri, anche fuori dal tuo settore, e se vuoi capire perché una pagina funziona, un buon libro di design. Come raccogliere le reference e ricavarne i colori e i font è l'argomento della prossima lezione della sezione.

> [!esercizio]
> Prendi una pagina che hai fatto con Claude, o fanne una al volo per un'attività tua, e passala alla skill occhio.
> - Scrivi un prompt che nomina uno per uno i default che ha trovato.
> - Rifai la pagina con quel prompt e confronta le due versioni affiancate.
> - Se puoi, prova lo stesso prompt con un modello diverso e guarda cosa cambia.

> [!verifica]
> - [ ] La skill ti ha elencato i default presenti, ognuno con dove si vede.
> - [ ] Il prompt nomina i default uno per uno, senza dire solo «evita il look da AI».
> - [ ] Dopo due o tre giri la pagina non ha più di uno o due default, e quelli che restano li hai scelti tu.
