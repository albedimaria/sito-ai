---
# BOZZA dall'intervista del 06/12/2026: il testo va riletto e approvato da Alberto.
titolo: Claude con Word e PowerPoint
descrizione: Dare a Claude un documento Word o una presentazione e farsi ridare il file corretto con lo stesso formato, dargli indicazioni sul testo perché scriva come te, e con un piano a pagamento lavorare con lui dentro Word e PowerPoint.
lingua: it
gradino: affidare
ordine: 16
tempo: 25 min
serve: la lezione Prima di iniziare; per Claude dentro Word e PowerPoint, un piano a pagamento e Microsoft 365
stato: pubblicato
---

Un documento Word o una presentazione che hai già, con il tuo formato, i tuoi titoli e i tuoi colori, si può dare a Claude perché cambi il testo e ti ridia lo stesso file, invece di rifarlo da zero e poi rimettere a posto l'impaginazione a mano. La parte che chiede più attenzione è il testo, perché senza indicazioni Claude scrive come scrive per tutti, e si vede.

## Due modi di lavorare

| | in chat su claude.ai | dentro Word e PowerPoint |
|---|---|---|
| piano | tutti, anche il gratuito | Pro, Max, Team, Enterprise |
| come | carichi il file .docx o .pptx nella chat | Claude sta in un pannello accanto al documento |
| le modifiche | Claude ti dà un file nuovo, il tuo resta com'era | Claude cambia il file aperto, anche come revisioni da accettare |
| per cosa | rifare il testo di un file che hai già | lavorare sul documento mentre lo scrivi |

## Cambiare il testo, tenere il formato

Per caricare un file in chat serve l'esecuzione del codice e la creazione di file, la stessa impostazione della lezione Prima di iniziare. La richiesta che funziona dice cosa cambiare e cosa lasciare com'è, perché altrimenti Claude può rifare anche quello che andava bene.

```text
Ti allego [il file]. Cambia solo il testo di [quali parti],
per [a cosa serve e per chi].
Lascia uguali impaginazione, stili, titoli, colori e immagini,
e le parti che non ti ho nominato.
Prima di scrivere il file dimmi cosa cambi, parte per parte,
e ridammi lo stesso file con il testo nuovo.
```

> [!procedura]
> 1. Apri una chat nuova, allega il file .docx o .pptx e incolla il prompt qui sopra, completato.
> 2. Leggi l'elenco delle modifiche e correggi quello che non va prima che Claude scriva il file.
> 3. Scarica il file e aprilo in Word o PowerPoint: controlla che impaginazione e stili siano rimasti uguali.
> 4. Se qualcosa si è spostato, dillo nella stessa chat con una frase precisa, come «il titolo della slide 3 è andato su due righe, accorcialo».

## Dare indicazioni sul testo

Un CV, una lettera o le slide di un progetto scritte da Claude senza indicazioni si riconoscono, perché hanno le stesse frasi a effetto, gli stessi elenchi da tre e le stesse parole di tutti i testi fatti con l'AI. Le indicazioni che servono di più sono il tono, le parole e le costruzioni da non usare, e un esempio di un testo tuo, e conviene scriverle una volta sola e tenerle pronte: in un progetto, come nella lezione [Progetti e memoria](/it/percorso/progetti-e-memoria/), o in una skill, come nella lezione [Una skill per il lavoro che rifai sempre uguale](/it/percorso/creare-una-skill/).

```text
Regole per il testo:
- tono: [come parli, per esempio diretto e senza enfasi];
- niente frasi a effetto, niente elenchi da tre messi per ritmo,
  niente parole come [le parole che non sopporti];
- ogni frase dice un fatto: un numero, un nome, una cosa fatta;
- ecco un testo mio da usare come misura: [incollalo].
```

> [!approfondimento] Per chi ha un piano a pagamento e Microsoft 365
> **Claude for Word** e **Claude for PowerPoint** sono due componenti aggiuntivi (add-in) che mettono Claude in un pannello dentro l'app, e si installano insieme a quello per Excel, come nella lezione [Claude e i fogli Excel](/it/percorso/excel/). In Word risponde alle domande sul documento con i rimandi alle sezioni, cambia il testo selezionato tenendo stili e numerazione, scrive le modifiche come revisioni da accettare o rifiutare e lavora sui commenti. In PowerPoint costruisce slide nuove sul modello che usi già, cambia una slide senza rifare le altre e trasforma un elenco in un diagramma o in un grafico. Funzionano su Word e PowerPoint per il web, per Windows con Microsoft 365 e per Mac, mentre non funzionano sulle versioni 2016 e 2019 né su iPad e Android ([Help Center, Word](https://support.claude.com/en/articles/14465370-use-claude-for-word) e [PowerPoint](https://support.claude.com/en/articles/13521390-use-claude-for-powerpoint), al 06/12/2026). Con tutti e tre installati Claude può anche prendere i numeri da Excel e metterli in una slide o in un documento Word nella stessa conversazione.

> [!errore]
> **Il file rifatto da capo.** Se chiedi «sistemami il CV» Claude può darti un documento nuovo con un'impaginazione sua, quindi va detto cosa resta uguale, e il file va aperto e controllato prima di mandarlo.

> [!errore]
> **Il testo da AI.** Un testo senza indicazioni sul tono si riconosce in due righe, e chi lo legge, come un selezionatore o un cliente, ne vede tanti uguali ogni giorno: le regole sul testo vanno date prima, insieme a un esempio tuo.

## Il mio caso

Uso Word per il CV e PowerPoint per le slide con cui presento i miei progetti. Il CV è un file .docx che tengo come originale, e Claude ne cambia solo il testo per l'annuncio, lasciando uguali impaginazione e stile, come nella lezione [Il CV adattato, partendo dal tuo](/it/lavoro/cv/). La cosa a cui sto più attento è il testo: a Claude do tante indicazioni sul modo di scrivere, in una skill e nelle istruzioni che si ricorda fra una chat e l'altra, proprio per non avere un testo che sembri fatto con l'AI.

> [!esercizio]
> Prendi un documento Word o una presentazione che hai già fatto e falla aggiornare a Claude.
> - Scrivi le tue regole per il testo, con un esempio tuo, e incollale prima della richiesta.
> - Usa il prompt che tiene il formato e leggi l'elenco delle modifiche prima del file.
> - Apri il file in Word o PowerPoint e confrontalo con l'originale.

> [!verifica]
> - [ ] Il file che hai scaricato ha la stessa impaginazione e gli stessi stili dell'originale.
> - [ ] Hai dato a Claude le regole per il testo con un esempio tuo.
> - [ ] Hai letto le modifiche prima che Claude scrivesse il file.
