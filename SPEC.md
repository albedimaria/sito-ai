# sito-ai (nome di lavoro, il .com è da scegliere)

> SPEC approvata da Alberto il 23/11/2026.

## Obiettivo
Un sito .com in italiano, poi spagnolo, poi inglese, che insegna a chi non programma a costruire con Claude seguendo un metodo, e porta clienti al pacchetto di training 1:1 di Alberto. Ha anche una sezione "Capire" per chi fa vibe coding e vuole capire cosa ha costruito, che cresce con lo studio di Alberto.

## Decisioni prese (grilling del 19-21/11/2026)
- **Cliente**: professionisti che non programmano (founder, PM, consulenti, designer, insegnanti). Perché: è la storia di Alberto, che è un vibe coder con prodotti spediti, e la doc ufficiale di Anthropic li serve male.
- **Home su Claude.** Accanto al percorso c'è la sezione **"Capire"** (decisa il 24/11/2026, sostituisce il "quaderno" di sole domande), per chi fa vibe coding e vuole capire cosa ha costruito. È il metodo `/study-guide` di Alberto. Contiene due tipi di schede: (1) i concetti che si incontrano costruendo, cioè API, database, deploy, segreti e variabili d'ambiente, git, build che fallisce, contesto e token; (2) il metodo study guide applicato a un progetto, con le domande per difenderlo davanti a un cliente o a un colloquio. Le domande da colloquio diventano gli esercizi in fondo alle schede. Perché: è lo stesso cliente un passo dopo "costruire", ed è anche un servizio 1:1 ("la study guide del tuo progetto"). In IT non è stato trovato nulla di dedicato (`D:\Personale\freelance\research\sito-ai-concorrenti.md`, §6). **Resta fuori dal gate di lancio** e cresce solo come effetto dello studio di Alberto.
- **Sezione Claude = percorso sul metodo**, cioè lezioni in ordine. Il metodo è il loop di Alberto: allineamento, pass bar, build e verifica, review. Ogni lezione è ancorata a un suo progetto vero. Perché: chi non programma ha bisogno di una strada, il metodo invecchia meno delle feature, e il percorso fa da programma del pacchetto 1:1.
- **Scala per azione** (decisa il 24/11/2026): i gradini si chiamano per quello che fai, cioè **chiedere** (chat, progetti, artifact), **affidare un compito** (cartelle, permessi, attività programmate) e **costruire** (Claude Code). Valori del campo `gradino`: `chiedere`, `affidare`, `costruire`. Ogni gradino dice quando basta e quando conviene salire. Perché: dal 16/09/2026 Cowork e la chat sono un solo Claude, quindi i nomi dei prodotti cambiano e le azioni restano. Le risorse ufficiali da citare per lezione sono in `D:\Personale\freelance\research\sito-ai-anthropic-map.md`. Si linka con un riassunto proprio, non si traduce.
- **Casi studio** in una sezione a parte, "per i curiosi". Ogni caso rimanda alle lezioni del percorso che lo spiegano. Non deve fare doppione con le card di albertodimaria.com: là c'è la scheda per il cliente, qui il racconto del metodo, con un link fra le due.
- **Lingue**: prima IT, poi ES (per la Spagna e per l'America Latina che paga in USD), poi EN solo per "Capire" e i casi. Il prezzo resta in EUR/USD per tutti (regola: prezzi EU/US).
- **Offerta**: training 1:1 sul progetto del cliente, a ora singola o a pacchetto da 4 ore, più una **prima call gratuita da 30'** per i nuovi, che serve a organizzarsi (obiettivo, setup, accesso al codice). **Prezzo visibile sul sito**, ancorato al listino. Questa scelta vale solo per questo sito: su albertodimaria.com resta il preventivo. Le cifre le decide Alberto.
- **Il sito non monetizza da solo**: niente corso a pagamento, perché lì vincono Platzi e i corsi gratuiti. Analisi in `D:\Personale\freelance\research\sito-ai-concorrenti.md`.
- **Base tecnica**: repo nuovo, con lo scheletro copiato da `D:\Projects\filoconduttore` (Astro, content collections, Pagefind, Tailwind, Cloudflare Pages). **Non è un fork**: la history di filoconduttore contiene nomi di studenti (dal commit `afd138a`).
- **Tempi**: la build parte a gennaio 2027. Fino al lancio il sito resta `noindex`.

- **Direzione estetica A, "fratello di filoconduttore"** (scelta il 23/11/2026). Riferimento: `design/a-fratello.html` e `design/a-fratello-full.png`. Usa la grammatica di FC: fondo scuro con quadretti, Literata, etichette in maiuscoletto spaziato, marquee, card con il numero grande, blocchi con l'etichetta sul bordo. L'accento è il **verderame** `#6cc0ad` al posto del rame. Niente palette Anthropic, e in fondo la riga "non affiliato ad Anthropic". Scartata la B "banco" (`design/b-banco.html`). Refs e token in `refs/NOTES.md`.
- **Copy, anche quello segnaposto**: titoli di una sola frase, senza code dopo la virgola e senza antitesi. È la memoria `copy-one-tight-sentence-no-trailing-qualifier`.

- **Prenotazione e pagamento** (deciso il 24/11/2026): **Cal.com Free solo per le disponibilità**, senza pagamenti online. Fattura privata come sempre (Fiscozen, marca da bollo al cliente, anche cumulativa a fine mese), preparata con l'invoice agent o con Claude. Perché: volumi da tutor (≤30 studenti a settimana), zero commissioni e nessun account in più, e la call da 30' fa da filtro. Il pagamento online (Stripe o TidyCal) si aggiunge solo se compaiono buchi o insoluti. Il 29/11 è stata valutata la pagina di prenotazione di filoconduttore (`/prenota/`, con D1, Google Calendar e Meet), fatta al posto di Calendly: funziona con un codice per studente, quindi non va bene per la prima call di chi arriva da fuori. Resta Cal.com, collegato allo stesso Google Calendar delle ripetizioni così gli orari non si sovrappongono. Account creato il 29/11: `cal.com/albertodimaria`, disponibilità lun-ven 9-17 ora di Bogotá, Google Meet, due eventi: «Prima call gratuita» (30') e «Lezione» (60, 90 o 120'). Le prenotazioni finiscono sul calendario Google dell'account outlook, quello delle ripetizioni. I conflitti si controllano su quel calendario, su quello del Cubo e su quello di ing. Ricerca in `D:\Personale\freelance\research\sito-ai-prenotazione.md`.

- **Prezzi** (decisi il 24/11/2026, struttura delegata a Claude): due formule, entrambe prenotabili. **Ora singola**: listino €60, lancio €45, per chi vuole un'ora e basta. **Pacchetto da 4 ore**: listino €200 (€50/h), lancio €160 (€40/h), conviene rispetto all'ora singola sia a listino sia al lancio. Sul sito, per entrambe, il listino barrato accanto al prezzo di lancio. La call iniziale da 30' è gratuita, senza sessione di prova. **Gli interventi di Alberto sul progetto del cliente sono a preventivo**, senza tariffa oraria sul sito. Fatturazione mensile come per le lezioni. Il lancio vale per i primi 10 clienti: l'etichetta sul sito lo dice, senza contatori, poi si passa al listino.

- **Priorità delle lezioni** (24/11/2026): **la prima da scrivere è «fare le slide con Claude»**, perché i clienti la chiedono già (un cliente l'ha chiesta il 24/11). Va nel gradino `affidare`: Claude Slides (beta sui piani a pagamento dal 16/09/2026), artifact e skill pptx per il file da scaricare. Le altre lezioni seguono la mappa in `D:\Personale\freelance\research\sito-ai-anthropic-map.md` §3.

- **Lezione 0 e lezione 1** (intervista del 25/11/2026). La lezione sulle slide non insegna a fare un deck: insegna a usare una **skill per le slide** che si scarica dal sito, come fa Alberto con `/filo-materiale`, cioè dai il materiale e la skill sa già cosa fare.
  - **Lezione 0, «Prerequisiti»** (gradino `chiedere`, ordine 1): piano a pagamento consigliato (il Free funziona ma i limiti interrompono l'intervista), esecuzione del codice attiva, e la skill **kickoff** per claude.ai da installare una volta sola. La kickoff fa le domande una alla volta (scopo, pubblico, materiale, tono con le refs, vincoli, formato, altro) e la richiamano tutte le lezioni dopo. ui-ux-pro-max (MIT) è un prerequisito facoltativo con il link al repo, solo per palette e coppie di font. shadcn no: si usa da terminale in un progetto React, e una slide non ne ha bisogno.
  - **Lezione 1, «Le slide con Claude»** (gradino `chiedere`, ordine 2): lo zip della skill **slide**, e fuori dallo zip, nella lezione, il prompt con gli spazi da completare che spiega a Claude cosa fare. Deve essere a prova di principiante.
  - **Domande della skill slide**: a cosa servono e chi le guarda; durata e quindi numero di slide; il materiale da caricare; il tono, con due o tre slide di riferimento; logo, colori e font obbligati; se servono le note del relatore; PDF o pptx modificabile; «c'è altro che vuoi aggiungere?».
  - **Output**: sempre il modello Slides di Claude, che si scarica sia in .pptx sia in PDF.
  - **Regole del copy** nella skill: titoli di una frase, senza code, senza «non X, ma Y» e senza slogan; la seconda frase solo se porta un fatto; mai numeri, citazioni o nomi inventati (al loro posto `[__]`, elencati alla fine); le parole del materiale; una lista di parole vietate da ripassare prima di consegnare.
  - **Regole visive**: la direzione viene dalle refs del cliente, e senza refs ci sono due direzioni con una slide di prova ciascuna; vietati gradienti viola, emoji come icone, tre card centrate, slide di soli elenchi e foto stock, e al massimo due font. Dal deck di un colloquio vengono l'etichetta sopra il titolo, i numeri grandi, il piè di pagina n/N, due toni di fondo con un accento e le note del relatore per intero.
  - I sorgenti delle skill stanno in `skills/` e gli zip si generano in `public/scarica/` alla build. Il caricamento si fa da Customize > Skills > + > Create skill > Upload a skill, e lo zip ha la cartella della skill al primo livello ([Help Center](https://support.claude.com/en/articles/12512180-use-skills-in-claude)).

- **Lezione sulla migrazione** (richiesta da Alberto il 26/11/2026): come passare a Claude da ChatGPT o Gemini, portandosi dietro memoria, istruzioni e conversazioni. Gradino `chiedere`. La ricerca è in `D:\Personale\freelance\research\sito-ai-migrazione.md`: c'è l'import ufficiale della memoria su tutti i piani, mentre le conversazioni non si importano.
  - Decisioni del 27/11 (intervista, la skill scelta da Claude su delega di Alberto):
    - al centro c'è un **file personale `chi-sono.md`**, tenuto fuori da qualsiasi piattaforma, come ha fatto Alberto portando le istruzioni a Gemini;
    - la skill **profilo** prende l'export dell'AI di prima, chiede quello che manca e consegna il file; nella lezione c'è anche il modello vuoto;
    - il file ha tre usi: l'import della memoria di Claude, le istruzioni di un progetto (dove finiscono anche i GPT e le chat importanti riassunte) e le istruzioni di un'altra AI;
    - la lezione chiude rimandando al second brain. Gradino `chiedere`, ordine 3.

- **Lezione sul second brain** (richiesta da Alberto il 26/11/2026): cos'è, a cosa serve e come si costruisce. La fonte è il vault di Alberto (`D:\Personale\claude\obsidian vault`), che è il suo second brain. Senza nomi di studenti o clienti e senza dati privati.
  - Decisioni del 27/11: gradino `affidare`, ordine 4. È una cartella di markdown sul computer (`chi-sono.md`, `oggi.md`, `diario.md`, `indice.md`, `fonti/`, `pagine/`), aperta dall'app desktop di Claude con l'accesso alla cartella, e Obsidian è facoltativo per guardarla. La skill **second-brain** crea la cartella, aggiunge le fonti, risponde e salva la sessione. Tre usi: ripartire da dove eri, le correzioni che restano, le domande fra progetti. La versione con Claude Code e `claude-obsidian` va nel gradino `costruire`.

- **Lezione sulle attività programmate** (intervista del 27/11/2026): gradino `affidare`, ordine 5. Il caso è il triage serale delle offerte di lavoro di Alberto, generalizzato in «ogni sera Claude legge le mail di un tipo e lascia un riassunto». Ci sono tre blocchi errore: computer spento (la soluzione sono le attività nel cloud sui piani a pagamento), la fonte che non si raggiunge (fermarsi e dirlo, mai un riassunto vuoto) e l'attività che agisce da sola (solo leggere e preparare). La skill **attivita** scrive le istruzioni con queste tre regole già dentro.
- **Lezioni del gradino costruire** (intervista del 27/11/2026): «Il primo progetto nella scheda Code» (ordine 6: app desktop senza terminale, skill **progetto** che scrive `SPEC.md` con la pass bar) e «Verificare e mettere online» (ordine 7: skill **verifica**, con il verde bugiardo, i segreti, il controllo sul link online, la review e l'hosting gratuito). Il caso è questo sito. Per Claude Code non serve lo zip: la build pubblica anche `/scarica/<skill>/SKILL.md` e la lezione fa installare il file a Claude Code. Per claude.ai lo zip resta obbligatorio, perché un `SKILL.md` da solo non si carica ([claude.com/docs/skills/how-to](https://claude.com/docs/skills/how-to)). La versione completa di Alberto (radar, shadcn, `/design`) si cita, non si scarica.
- **Caso studio: l'invoice agent** (Alberto, 27/11/2026), collegato alla lezione sulle attività programmate. Racconto e numeri da intervistare.

## Decisioni aperte (da chiudere prima della build)
- **Nome e dominio .com.** Le parole singole provate sono tutte prese. Le metafore (telaio, banco di prova, lavagna) sono state scartate da Alberto il 20/11. Il nome lo trova lui, Claude controlla la disponibilità via RDAP.
- **Rifinitura estetica**: la versione mobile del mock A, il corsivo colorato nel titolo (tenerlo o toglierlo), `/frontend-radar` prima della build.
- **Copy**: è la voce di Alberto, nessuna frase inventata.

## Da fare (prove rimandate)
- Alberto carica `kickoff.zip`, `slide.zip`, `profilo.zip`, `second-brain.zip` e `attivita.zip` su claude.ai (Customize > Skills: Chrome non può aprire quella pagina), poi Claude fa una chat di prova con materiale finto e controlla che l'intervista parta.
- Provare gli script di ui-ux-pro-max con l'esecuzione del codice di claude.ai.
- Trovare il nome esatto del menu di Slides per scaricare in PDF o pptx.
- Lezione sulla migrazione: provare il prompt di export della memoria su Gemini.
- Lezioni costruire: provare che Claude Code installi le skill progetto e verifica dal link, e controllare il nome della scheda Code nell'app.
- Lezione sulle attività programmate: provare la skill attivita e controllare i nomi «Scheduled» e «New task» e la modalità di approvazione nell'app.
- Lezione Excel: provare la skill foglio sul file di prova (deve trovare i due errori), e controllare l'etichetta «Create and edit files» in Settings > Capabilities sul piano gratuito.
- Lezione Progetti e memoria: provare la skill istruzioni e controllare le etichette «+ New Project», «Set project instructions», «Use account memory».
- Ripassare le lezioni già scritte con la regola degli approfondimenti (base gratuita, il resto nei blocchi).
- Lezione sul second brain: trovare il nome esatto del comando dell'app desktop per dare accesso a una cartella, e provare la skill second-brain su una cartella vera.

## Lezioni candidate (segnaposto, 04/12/2026)
Argomenti che il percorso non copre ancora. L'elenco è stato confrontato con l'indice di una guida generica su Claude: da lì si prende solo la lista degli argomenti, mai testi o struttura. Ordine, gradino e skill di ognuna si decidono con Alberto in un'intervista come quella delle lezioni già scritte, e prima di scrivere si controllano nomi e menu sulla documentazione ufficiale.
- **Projects e memoria**: quando aprire un progetto invece di una chat, istruzioni e file del progetto, cosa ricorda la memoria. Gradino da decidere (chiedere o affidare). Si collega alla lezione sulla migrazione e al file `chi-sono.md`.
- **Artifacts e documenti lunghi**: pagine, documenti e strumenti piccoli fatti in chat, da condividere con un link. Gradino chiedere.
- **Cowork, Claude in Chrome e Claude in Excel**: Claude che lavora sul desktop, nel browser e nei fogli di calcolo. Gradino affidare. Da decidere se è una lezione o tre: Excel da sola potrebbe interessare molto a chi lavora in ufficio.
- **Connettori e MCP per chi non programma**: collegare Claude a posta, calendario e documenti, e cosa può vedere una volta collegato. Gradino affidare.
- **Limiti e rischi**: cosa non affidare a Claude, privacy dei dati, controllare prima di inviare o pubblicare. Gradino da decidere, forse una scheda «Capire» invece di una lezione.

**Deciso il 05/12/2026:** al lancio di gennaio escono **Projects e memoria** (chiedere, dopo la migrazione) e **Claude in Excel** (affidare). Dopo il lancio, una ogni due-tre settimane: artifacts, Cowork e Chrome, connettori. Limiti e rischi diventa una scheda «Capire». Il lancio non dipende da queste due lezioni: il gate passa già con le sette pubblicate.

**Lezione Progetti e memoria** (intervista del 05/12/2026, bozza scritta): chiedere, ordine 4 (le lezioni dopo slittano di uno). Esempio guidato «un progetto per un cliente». Punto di Alberto: un lavoro complesso si divide in più chat (una per parte) che possono andare in parallelo, e il progetto dà loro il contesto comune, oltre a tenere ordine. Nei progetti classici le chat non si leggono fra loro (Help Center): il contesto comune sta nel file `stato.md`, che si aggiorna a fine chat. Caso di Alberto: questo sito e filoconduttore, organizzati con una chat che coordina e una per parte. Skill **istruzioni**: domande, istruzioni del progetto, `stato.md`, elenco delle chat con il primo messaggio.

**Lezione Claude e i fogli Excel** (05/12/2026, carta bianca di Alberto, che non ha mai usato la funzione: la rilegge online): affidare, ordine 6 (le lezioni dopo slittano di uno). Base gratuita: il file caricato in chat (Create and edit files, 30 MB). Approfondimento a pagamento: il componente aggiuntivo Claude for Microsoft 365 (Pro, Max, Team, Enterprise; web, Windows M365, Mac). Nessun caso personale, perché Alberto non lo usa: al suo posto il file di prova `public/esempi/vendite-esempio.xlsx` (dati inventati, generato da `tools/esempio-excel.py`) con due errori piantati: il totale di marzo nel Riepilogo si ferma quattro righe prima, e una riga con prezzo 0 dà `#DIV/0!` nel margine. Skill **foglio**: mappa del file, celle citate, secondo calcolo, formule nella lingua di Excel, modifiche dopo il sì.

**Home** (Alberto, 05/12/2026): titolo «Ottieni il massimo da Claude *per quello che devi fare*», frase sotto approvata, sezione introduttiva «Lo scopo del corso» con le sue parole (impari a scrivere a Claude nel modo corretto, automatizzare le cose che fai a mano, piccole accortezze come farti consigliare il modello, si aggiornano, e per chi ha già dimestichezza l'ottimizzazione del prompting). La parola «prompting» solo per chi è esperto. Per mantenere la promessa delle accortezze, «Prima di iniziare» ha la sezione «Il modello giusto» con il prompt per farsi consigliare il modello.

**Base per tutti, approfondimenti a parte** (Alberto, 05/12/2026): ogni lezione si regge sul piano gratuito, e quello che serve un piano a pagamento, una funzione in beta o più esperienza va in un blocco `> [!approfondimento] <a chi è rivolto>`, senza togliere informazioni. Vale per tutte le lezioni, anche quelle già scritte.

## Fuori scope v1
- Simulatore di colloquio a voce (agente ElevenLabs). Il pubblico principale non è più il candidato. Si può ripensare in seguito, per esempio come simulatore di una prima call con un cliente.
- Contenuti ES ed EN: le route ci sono, i contenuti arrivano dopo il lancio IT.
- Area riservata, login, corso a pagamento.

## File e interfacce coinvolti
- `D:\Projects\sito-ai\`, il repo nuovo (oggi contiene solo questa SPEC).
- Sorgente dello scheletro: `D:\Projects\filoconduttore`, solo in lettura.
- Collegamento in uscita verso albertodimaria.com per i casi studio.

## Pass bar v1 (definition of done)
- [ ] `npm run build` esce 0.
- [ ] Gate contenuti, script `npm run check:content`, che esce ≠0 se manca anche un solo requisito. **Con 0 elementi deve fallire**, mai dare verde:
  - ≥ 6 lezioni IT pubblicate nel percorso, almeno 2 per ciascun gradino (`chiedere`, `affidare`, `costruire`);
  - ≥ 2 casi studio IT, ognuno con almeno 1 link a una lezione esistente;
  - pagina del pacchetto con il prezzo numerico presente e nessun segnaposto (`TBD`, `XX`, `€?`).
- [ ] Nessun link interno rotto: un link checker sul `dist/` esce 0.
- [ ] Il `noindex` è presente su tutte le pagine finché il gate contenuti non passa, e sparisce solo quando si lancia (verifica con grep sul `dist/`).
- [ ] `git log --all` non contiene nomi di studenti: il repo nasce pulito, con gitleaks o un grep sulla lista dei nomi, che esce 0.
- [ ] Screenshot desktop e mobile di home, una lezione e la pagina del pacchetto, confrontati con `refs/` (criteri da fissare dopo la fase estetica).
- [ ] Verifica end-to-end in preview: home → percorso → lezione → caso studio → pagina del pacchetto → il link di prenotazione apre lo strumento scelto.
- [ ] `/code-review` sul diff prima di dire finito.
