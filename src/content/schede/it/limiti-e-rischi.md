---
# BOZZA del 06/12/2026, dall'intervista con Alberto e dalle pagine ufficiali di Anthropic: il testo va riletto e approvato da Alberto.
titolo: Cosa controllare prima di fidarti di Claude
descrizione: Claude sbaglia con sicurezza, conserva quello che gli scrivi, può agire al posto tuo e può farti scegliere servizi che poi si pagano, quindi conviene sapere dove guardare prima che succeda.
lingua: it
tipo: concetto
livello: base
ordine: 1
esercizi:
  - Claude ti dà un numero preciso con una fonte. Come controlli che la fonte esista e dica quel numero?
  - Cosa non incolleresti mai in una chat, e dove si decide se le tue chat servono ad allenare i modelli?
  - Quali azioni lasci sempre a te quando Claude lavora sulla posta o nel browser, e perché proprio quelle?
  - Claude ti propone un servizio per il tuo progetto. Cosa gli chiedi prima di cominciare per non scoprire un costo dopo?
lezioniCollegate:
  - it/cowork-e-chrome
  - it/connettori
  - it/verificare-e-pubblicare
stato: pubblicato
---

Claude è utile proprio perché risponde con sicurezza e fa le cose al posto tuo, e per lo stesso motivo ci sono quattro punti dove un errore passa senza che te ne accorga, cioè le risposte inventate, i tuoi dati, le azioni che non si annullano e i costi che saltano fuori a lavoro avviato.

## Claude sbaglia con sicurezza

Claude a volte scrive cose sbagliate che sembrano giuste, come una citazione che nessuno ha mai detto, un numero preciso senza una fonte o una notizia vecchia presentata come attuale, e lo fa con lo stesso tono delle risposte corrette. Anthropic lo dice chiaramente nel suo Help Center, dove consiglia di non usare Claude come unica fonte e di controllare le fonti citate quando cerca sul web ([Help Center](https://support.claude.com/en/articles/8525154)).

In pratica, quando una risposta finisce in qualcosa che mandi, pubblichi o usi per decidere, apri la fonte originale e controlla che dica quello che Claude riporta. Se non sei sicuro che Claude sappia una cosa aggiornata, come un prezzo, un limite o il nome di un menu, chiedigli esplicitamente di fare una ricerca online prima di rispondere.

## I tuoi dati

Sui piani Free, Pro e Max sei tu a decidere se le tue chat servono ad allenare i modelli di Anthropic, dall'impostazione **Contribuisci a migliorare i nostri modelli di IA** (Help improve our AI models) in **Impostazioni > Privacy**, e le chat in incognito non vengono usate in nessun caso. Una chat cancellata sparisce subito dalla cronologia e dai server entro 30 giorni ([Privacy Center](https://privacy.claude.com/en/articles/10023548)).

Anche con l'impostazione spenta, in una chat non vanno mai password, codici, numeri di carte o di documenti, dati sanitari e dati di altre persone che non servono al lavoro. Io per esempio nelle istruzioni del progetto di questo sito ho scritto una regola fissa, cioè che nei file e nei commit non entra mai il nome di uno studente, così Claude la segue senza che io debba ricordarglielo.

## Le azioni che non si annullano

Quando Claude lavora sulla posta, nel browser o nelle tue cartelle può mandare, comprare, cancellare e pubblicare, e una pagina o una mail scritta apposta può provare a fargli fare una di queste cose al posto tuo. Per questo inviare, pagare, cancellare e pubblicare restano tue: nelle lezioni [Affidare un compito intero](/it/percorso/cowork-e-chrome/) e [Collegare Claude alla posta](/it/percorso/connettori/) trovi come dirgli di fermarsi a chiedere, e in [Verificare e mettere online](/it/percorso/verificare-e-pubblicare/) come controllare prima di mettere online.

## I costi che saltano fuori dopo

Quando costruisci un progetto Claude ti propone servizi esterni, come un hosting, un database o una voce sintetica, e quasi tutti hanno un piano gratuito che basta per provare e poi un limite che arriva quando il progetto cresce o diventa commerciale. A me è successo di cambiare hosting tre volte sullo stesso progetto, perché i limiti del piano gratuito, come il divieto di uso commerciale o i minuti di build finiti, sono saltati fuori a lavoro avviato.

Ora tengo nelle istruzioni di Claude una regola fissa: prima di scegliere un servizio deve farmi un resoconto di quanto andrò a spendere quando il piano gratuito non basta più, come per Supabase o ElevenLabs, con il minimo di spesa reale e i limiti del gratuito, e se non è sicuro dei prezzi deve cercarli online invece di andare a memoria.
