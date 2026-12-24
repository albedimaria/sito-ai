---
# BOZZA del 24/12/2026, lezione 3 del blocco «ricerca lavoro», chiesta da Alberto lo stesso giorno: il testo va riletto. «Il mio caso» manca: va chiesto ad Alberto. Siti verificati il 24/12/2026.
titolo: Scegliere le piattaforme e iscriversi
descrizione: Farsi consigliare i siti di annunci in base a ruolo, paese, lingue e contratto, e preparare con Claude i testi del profilo.
lingua: it
ordine: 3
gruppo: Ricerca lavoro
tempo: 60 min
serve: la lezione Preparare la cartella della ricerca
stato: pubblicato
---

Ogni profilo online va compilato con cura e tenuto aggiornato, quindi conviene iscriversi a due o tre siti adatti. Claude ti aiuta a sceglierli, scrive i testi a partire da `profilo.md` e ti accompagna durante l'iscrizione.

## I tipi di piattaforma

| tipo | quando serve | esempi |
|---|---|---|
| siti generici | per quasi tutti i ruoli | [Indeed](https://it.indeed.com), [LinkedIn](https://www.linkedin.com/jobs/) |
| settore pubblico | per i concorsi | [inPA](https://www.inpa.gov.it/), il portale di reclutamento della pubblica amministrazione italiana |
| estero, in Europa | per trasferirsi | [EURES](https://eures.europa.eu/index_en), gestito dall'Autorità europea del lavoro, copre i paesi UE ed EFTA |
| laureati | dopo l'università | [AlmaLaurea](https://www.almalaurea.it/), consorzio di università italiane |
| startup | per ruoli in aziende giovani | [Wellfound](https://wellfound.com/), gratuito per i candidati |
| lavoro da remoto | per lavorare con aziende di altri paesi | [Himalayas](https://himalayas.app/) |

L'elenco serve a orientarsi e cambia nel tempo: InfoJobs, per esempio, in Italia ha chiuso. Per questo a Claude si chiede sempre di controllare che un sito sia attivo.

## Farsi consigliare

```text
Leggi profilo.md e consigliami le piattaforme per la mia ricerca.
Tieni conto di: ruolo, paese in cui vivo, paesi in cui posso lavorare,
lingue, sede o remoto, tipo di contratto.

Per ogni piattaforma cerca sul sito ufficiale e dimmi:
- perché è adatta a me, con un esempio di annuncio attivo;
- se accetta candidati dal mio paese;
- se è gratuita per chi cerca lavoro;
- che cosa chiede per iscriversi;
- che cosa dicono le condizioni sugli strumenti automatici.
Se un'informazione non si trova, scrivi «non verificato».

Ordinale dalla più utile, al massimo 5, e scrivi quali hai escluso e perché.
```

**Come lavora Claude.** Legge il profilo, cerca i siti, apre le loro pagine pubbliche e confronta le condizioni con i tuoi dati. La ricerca sul web è disponibile anche con il piano gratuito.

**Che cosa consegna.** Un esempio inventato, per un'addetta all'accoglienza che parla italiano e tedesco e vuole trasferirsi:

| piattaforma | perché | da sapere |
|---|---|---|
| 1. portale europeo | annunci in Austria e Germania per il settore alberghiero | registrazione gratuita: non verificato |
| 2. sito generico, versione tedesca | molti annunci recenti per receptionist | serve un CV in tedesco |
| 3. pagine «Lavora con noi» di cinque catene alberghiere | moduli aperti tutto l'anno | una candidatura per ogni catena |
| esclusa: piattaforma per startup | quasi solo ruoli tecnici | |

**Se non funziona.** Quando un sito blocca la lettura automatica Claude scrive «non verificato»: apri tu la pagina e incolla il testo. Se consiglia un sito senza annunci per il tuo ruolo, chiedigli di ripartire dagli annunci e risalire ai siti che li pubblicano.

## Preparare i testi del profilo

Prima di iscriverti apri la pagina di registrazione e copia i nomi dei campi. In alternativa manda uno screenshot, dopo aver tolto i dati personali.

```text
Mi iscrivo a [piattaforma]. Questi sono i campi, con i limiti di caratteri:
[elenco]

Leggi profilo.md e scrivi il testo per ogni campo:
- usa solo fatti presenti nel profilo;
- scrivi in [lingua];
- nel titolo metti il ruolo che cerco e le due competenze più richieste;
- segna «da chiedere» dove manca un dato.
Alla fine elenca i campi che devo compilare io.
```

**Che cosa consegna.** Con la stessa persona inventata:

```text
Titolo (max 80): Addetta all'accoglienza, italiano e tedesco, check-in e prenotazioni
Presentazione (max 500): Lavoro alla reception di un albergo stagionale, dove seguo
check-in, prenotazioni e richieste dei clienti in italiano e tedesco. […]
Competenze: accoglienza, gestione delle prenotazioni, tedesco
Da chiedere: livello certificato di tedesco, data di disponibilità
Compili tu: password, telefono con codice di verifica, condizioni, privacy
```

Salva i testi approvati in `profilo.md`, in una sezione per ogni piattaforma. Quando un dato cambia saprai quali profili aggiornare.

## Iscriversi

> [!procedura]
> 1. Apri il sito digitando l'indirizzo o cercandolo tu, e controlla che sia quello ufficiale.
> 2. Crea l'account con la tua email e una password diversa da quelle che usi altrove.
> 3. Inserisci il codice di verifica e leggi le condizioni prima di accettarle.
> 4. Copia i testi preparati nei campi del profilo e carica il CV.
> 5. Controlla chi può vedere il profilo, soprattutto se il tuo datore di lavoro attuale non sa che stai cercando.
> 6. Crea due avvisi via email con criteri diversi.
> 7. Rileggi il profilo pubblicato e fai aggiungere la piattaforma alla cartella della ricerca.

> [!approfondimento] Con un piano a pagamento
> Dopo che hai creato l'account e fatto l'accesso, Claude in Chrome può inserire i testi nei campi al posto tuo, sui siti che lo permettono. Scegli **Manual**, apri la pagina del profilo e scrivi: «Inserisci nei campi i testi che ti incollo. Fermati prima di salvare e davanti a password, codici, documenti e condizioni da accettare». Su LinkedIn e Indeed copia i testi a mano: LinkedIn vieta gli strumenti automatici non autorizzati ([condizioni](https://www.linkedin.com/legal/user-agreement)) e nelle regole di Indeed c'è il divieto di automatizzare la candidatura ([condizioni](https://it.indeed.com/legal)).

## Che cosa resta a te

- creare l'account e scegliere la password;
- inserire i codici di verifica;
- caricare documenti, quando sono necessari;
- leggere e accettare le condizioni;
- decidere la visibilità del profilo e il compenso richiesto.

> [!errore]
> **Il sito che imita quello ufficiale.** Un risultato di ricerca o un'email può portare a una copia della pagina di accesso. Raggiungi il sito dal suo indirizzo e controllalo prima di scrivere la password.

> [!errore]
> **L'abbonamento preso subito.** Molti siti propongono un piano a pagamento durante l'iscrizione. Usa prima la versione gratuita per qualche settimana e valuta quanti annunci adatti trovi.

> [!errore]
> **Il profilo diverso dal CV.** Chi seleziona può confrontare i due documenti. Se una data cambia, correggi `profilo.md` e poi ogni piattaforma.

> [!esercizio]
> Scegli le piattaforme e completa la prima iscrizione.
> - Chiedi i consigli e apri tu i siti dei primi due posti, per controllare quello che Claude ha scritto.
> - Prepara i testi per uno dei due e correggi le frasi che non diresti a voce.
> - Completa il profilo e crea due avvisi via email.

> [!verifica]
> - [ ] Per ogni piattaforma scelta sai perché è adatta a te.
> - [ ] Hai controllato sul sito che accetti candidati dal tuo paese.
> - [ ] I testi pubblicati contengono solo fatti di `profilo.md`.
> - [ ] Password, codici e condizioni li hai gestiti tu.
> - [ ] Gli avvisi arrivano nella tua posta.

Con gli avvisi attivi puoi passare a [Trovare gli annunci](/it/lavoro/trovare-annunci/).
