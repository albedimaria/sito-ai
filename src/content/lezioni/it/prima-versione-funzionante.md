---
# BOZZA dall'intervista ad Alberto del 22/12/2026, dai commit di Bijoux e Parlando e dalla documentazione di Claude Code: il testo va riletto.
titolo: La prima versione funzionante
descrizione: Passare dal piano approvato a un'app che si apre e si usa sul proprio computer, provarne la funzione principale, rifinirne l'aspetto e scrivere la roadmap delle versioni successive.
lingua: it
gradino: costruire
ordine: 27
tempo: 60 min
serve: la lezione Il primo progetto nella scheda Code, con una SPEC approvata
stato: pubblicato
---

La prima versione di un'app si chiama **MVP**, dall'inglese *minimum viable product*, e contiene solo quello che serve perché la funzione principale sia utilizzabile. In questa lezione la costruisci con Claude nella scheda Code e la usi sul tuo computer, senza scrivere codice.

## Che cosa entra nell'MVP

Un'app esiste per fare una cosa, e l'MVP deve farla dall'inizio alla fine. In un'app per le prenotazioni, per esempio, una persona sceglie un orario, conferma e ritrova la prenotazione nell'elenco.

Nei miei progetti lascio sempre alle versioni successive:

- **le altre lingue**, che aggiungo quando l'app funziona già nella prima;
- **le notifiche e le email all'utente**, se l'app ne ha bisogno.

Apri `SPEC.md` e cerca la versione minima. Se contiene una di queste voci, chiedi a Claude di spostarla in una sezione «Dopo l'MVP».

## Costruire e aprire l'app

> [!procedura]
> 1. Apri la scheda **Code** e scegli la cartella del progetto, quella che contiene `SPEC.md`.
> 2. Nella riga sotto la casella del messaggio controlla la modalità. Con **Manual** Claude ti chiede conferma prima di ogni modifica, con **Accept edits** modifica i file da solo e chiede conferma per gran parte dei comandi.
> 3. Incolla il prompt qui sotto.
> 4. Quando Claude avvia l'app, provala nel riquadro **Browser**. Se il riquadro non si apre, premi **Open** nella scheda del server che compare in chat.

```text
Leggi SPEC.md e costruisci solo la versione minima.
Parti dalla funzione principale e falla funzionare dall'inizio alla fine.
Non aggiungere niente che non sia nella SPEC.
Quando si può provare, avvia l'app, aprila nel riquadro Browser
e scrivimi in tre righe che cosa devo provare e che cosa manca ancora.
```

L'app in questo momento funziona solo sul tuo computer e nessun altro la può vedere. I nomi dei comandi vengono dalla [guida di Claude Code Desktop](https://code.claude.com/docs/it/desktop), consultata il 22/12/2026.

## Provare la funzione principale

La prima cosa che controllo in un MVP sono le funzionalità principali. Uso l'app come la userebbe chi la riceve, dall'inizio alla fine, e poi mi chiedo se serve allo scopo per cui l'ho pensata. Se la risposta è sì, è già un ottimo inizio.

Quando qualcosa non funziona, descrivi a Claude tre cose: che cosa hai fatto, che cosa ti aspettavi e che cosa è successo.

```text
Ho scelto le 15:00 e ho premuto Conferma.
Mi aspettavo di vedere la prenotazione nell'elenco.
L'elenco è rimasto vuoto.
Trova la causa, correggila e rifai la stessa prova nel riquadro Browser.
```

> [!errore]
> **Aggiungere funzioni prima che la principale regga.** Se la prenotazione non si salva, una pagina di statistiche aggiunge codice intorno a un difetto e lo rende più difficile da trovare.

## Rifinire l'aspetto

La UI della prima versione è quasi sempre molto basica, e rifinirla è una delle prime cose che faccio dopo l'MVP. Conviene indicare a Claude che cosa cambiare e dove, con uno screenshot dell'app o di una pagina che ti piace. La lezione [Direzioni](/it/design/direzioni/) spiega come scegliere uno stile prima di applicarlo.

## Scrivere la roadmap

Quando l'MVP serve allo scopo, scrivo la roadmap, cioè dove voglio portare l'app e in quale ordine. Di solito comprende:

1. le funzioni da aggiungere;
2. il lavoro sulla UI;
3. il dominio e la pubblicazione;
4. la promozione sui social.

```text
La versione minima funziona. Scrivi ROADMAP.md con le versioni successive.
Parti dalla sezione «Dopo l'MVP» della SPEC e fammi una domanda per volta
su funzioni, aspetto, pubblicazione e promozione.
Per ogni voce indica a che cosa serve e che cosa deve essere pronto prima.
```

## Il mio caso

**Bijoux** è un sito che raccoglie la programmazione dei cinema d'essai. Il 20/11/2026 era una pagina sola, con i film in programma a Milano e le loro locandine. Nelle tre settimane successive la UI è stata rifatta, sono arrivate altre città e poi le altre lingue. Il 13/12/2026 copriva più di 190 cinema in 23 città.

**Parlando** è la mia app per imparare le lingue conversando a voce, e la prima versione faceva questo: una conversazione con un tutor che risponde e corregge. Sono venuti dopo il conteggio dei giorni consecutivi, le notifiche, la UI rifatta, un inizio guidato per chi parte da zero e nuove lingue.

> [!esercizio]
> Costruisci la versione minima della tua SPEC e usala per dieci minuti come se l'avesse fatta qualcun altro.
> - Prova la funzione principale tre volte, con dati diversi, e una volta sbaglia apposta, per esempio lasciando un campo vuoto.
> - Scrivi a Claude ogni difetto con le tre righe: che cosa hai fatto, che cosa ti aspettavi, che cosa è successo.
> - Scegli una sola schermata e rifinisci quella.

> [!verifica]
> - [ ] L'app si apre sul tuo computer e la funzione principale arriva alla fine.
> - [ ] Hai chiuso e riaperto l'app, e sai se i dati inseriti ci sono ancora.
> - [ ] Le altre lingue, le notifiche e le email sono nella sezione «Dopo l'MVP».
> - [ ] `ROADMAP.md` contiene le versioni successive in ordine.
