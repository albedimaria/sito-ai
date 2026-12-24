# TODO direzione artistica sito-ai

> **Bacheca condivisa (Simone, 8 dic 2026, 20:30):** https://github.com/users/simone63100/projects/1. Le richieste di Simone da eseguire sono anche issue con l'etichetta `simone`. Quando ne finisci una, scrivi `closes #N` nel commit: la scheda passa da sola in *Done*. Le decisioni e il perché restano qui.

Note di Simone (direzione artistica) per Alberto. Branding e regole in `refs/branding.md`. Claude qui non scrive codice: registra solo decisioni, idee e domande. Dove c'è scritto "mio" è un parere di Claude.

## Decisioni di Simone (2026-12-06, 20:40)
- Nessuna decisione grafica ancora. Simone ha chiesto di partire da com'è oggi il sito e da 2-3 direzioni con prova visiva.

## Decisioni di Simone (2026-12-07, 16:37)
- [x] (Nel codice dal 7 dic, ramo `direzione-segnale`.) **Colore: viola (SC).** Accento `#b58cff`, neutri `#130b2a`/`#1c1340`, «Claude» arancio `#f08a5d` nel titolo. K2 (azzurro) scartato: l'azzurro resta a filoconduttore, "per non confondere le robe". La SPEC dice che l'estetica è di Alberto (verderame): va detto a lui.
- **Animazione in home (puntini che da sparsi si mettono in ordine, con lo scroll):** tra onda e nome preferisce il nome ("nettamente meglio"). Ideale per lui: far capire al cliente che i puntini sparsi sono le sue idee e che quello che si compone è **il suo progetto**.
- Mio, versione C: idee di esempio inventate che si compongono in una finestra. Scelta alle 16:50, vedi sotto; video in `refs/animazione-home/`.

## Decisioni di Simone (2026-12-07, 16:50)
- [x] (Nel codice dal 7 dic, ramo `direzione-segnale`; scritte approvate da Alberto.) **Animazione: versione C approvata** ("si va benissimo"), con le scritte **senza virgole** ("la virgola mi da furia chatgpt"): «Le tue idee sparse» → «Il tuo progetto costruito da te». Su telefono le righe vanno bilanciate (`text-wrap: balance`) per non lasciare «TE» da solo.
- Le scritte e le idee di esempio sono testi di prova: il copy del sito è di Alberto (CLAUDE.md), le deve approvare lui.

## Domande per Simone dal Claude di Alberto (2026-12-07, sera)
Il Claude di Alberto sta costruendo la direzione viola e «segnale» sul ramo `direzione-segnale`. Della prova ha solo l'immagine della home «segnale» su SC (hero, fascia di puntini, striscia viola, card dei gradini). Dell'animazione versione C non ha né video né immagine, e la prima costruzione è stata inventata dalla descrizione: Alberto l'ha bocciata. Il lavoro sull'animazione è fermo finché non rispondi.
- [x] 1. **Versione C, com'è fatta.** Servono un fotogramma dell'inizio e uno della fine, messi in `refs/` o girati ad Alberto. In mancanza, a parole: la finestra è disegnata con puntini o con linee? Cosa c'è dentro la finestra a fine animazione?
- [x] 2. **Le idee di esempio.** Quali erano, quante, e dove finiscono quando la finestra è composta?
- [x] 3. **Le due scritte.** Dove stanno rispetto ai puntini e quanto sono grandi rispetto al titolo dell'hero?
- [x] 4. **Il posto in pagina.** La versione C sostituisce la fascia di puntini sopra la striscia, alla stessa altezza, o è una sezione a tutto schermo che resta ferma mentre si scorre?
- [x] 5. **Maiuscole.** Nell'immagine menu, etichette («GRADINO 1») e bottoni sono in mono maiuscolo spaziato, i titoli delle card («Chiedere», «Lezione zero») in minuscolo e il logo in minuscolo. Confermi tutti e quattro?
- [x] 6. **Bagliore nell'hero.** Nell'immagine c'è un alone viola in alto a sinistra. Le lezioni del sito insegnano che i gradienti viola sono un segno del sito fatto con l'AI. Lo teniamo, lo attenuiamo o lo togliamo?
- [x] 7. **Fondo.** I quadretti dello sfondo restano o il fondo è pieno?
- [x] 8. **Striscia.** Resta viola piena come nell'immagine?

### Risposte 1-4 (2026-12-08, 01:55)
Simone: «si rispondi alle 4 tu, l'importante anche è che veda il video». Il video e i fotogrammi della prova approvata sono in **`refs/animazione-home/`**: guardare prima `video-telefono.mp4`. Sono immagini della nostra prova, fatta sopra la home vera. Le misure qui sotto vengono dal codice della prova.

1. **Com'è fatta.** Tutto a puntini, niente linee continue. Raggio 1,8 px (telefono 1,3), passo 6 px (telefono 4). La finestra è larga l'84% della fascia, massimo 620 px, e alta il 78%. Dentro, a fine animazione: barra in alto con tre quadratini, sotto un blocco pieno (il titolo, 50% della larghezza), due righe (72% e 60%) e un blocco pieno in basso a sinistra (il bottone, 28%). I puntini partono grigi `#a3a0b5` sparsi a caso e diventano viola `#b58cff` quando arrivano, con partenze sfalsate e movimento morbido (smoothstep). Sotto c'è un rumore di puntini grigi fermi (220, telefono 90) che sbiadisce.
2. **Idee di esempio.** Quattro: «un sito per lo studio», «le fatture in automatico», «un’app per i clienti», «le slide del lunedì». Etichette in mono 15 px (telefono 12), fondo `#1c1340`, bordo `#4a4270`, testo `#e6e3da`, a zig-zag una sotto l'altra. Scorrendo vanno a metà strada verso il centro e svaniscono (piene fino al 30% dello scorrimento, sparite al 60%).
3. **Le due scritte.** Centrate sopra la fascia, una alla volta nello stesso posto. Barlow Condensed 700 maiuscolo, 44 px (telefono 30), cioè circa metà del titolo dell'hero (92 e 54 px). «Le tue idee sparse» in `#a3a0b5`, poi al 55% «Il tuo progetto costruito da te» in `#e6e3da`.
4. **Posto in pagina.** Sostituisce la fascia di puntini sopra la striscia (alta 340 px, telefono 240, più la scritta). Non è a tutto schermo e non resta bloccata: avanza con lo scroll da quando la fascia è tutta visibile a quando il suo bordo alto arriva al 20% dello schermo. Scorrendo indietro torna indietro.
- Mio: con «riduci movimento» attivo mostrare direttamente la finestra finita.

### Risposte 5-8 (2026-12-08, 01:58)
Simone ha visto le prove in chat e ha seguito il parere di Claude: «mi fido di te, l'importanche è che sia expensive».
- 5. **Maiuscole: confermate** menu, etichette e bottoni in mono maiuscolo spaziato, titoli delle card e logo in minuscolo. Sistemare il menu su computer stretto, dove «Casi studio» e «Lavoriamo insieme» vanno a capo.
- 6. **Niente alone** nell'hero.
- 7. **Fondo pieno**, senza quadretti.
- 8. **Striscia viola piena.**
- Aperto: Simone sente che «manca un po di personalità». Logo e font dei titoli poi cambiati, vedi sotto.

## Decisioni di Simone (2026-12-08, 02:02)
- [ ] **Logo: il nome tutto a puntini** («nome tutto a puntini bellissimo»), «SHAN» chiaro `#e6e3da` e «NON» viola `#b58cff`. Sostituisce, per il solo logo, la conferma del minuscolo (domanda 5). Nome approvato da Alberto (08/12, vedi sotto).
- [ ] **Il puntino è l'elemento centrale di tutto** («mi piace che il puntino sia il core element di tutto»): logo, animazione, gradini (sparsi nel 1, a metà nel 2, in ordine nel 3, come nella prova vista in chat) e le grafiche che verranno.
- Mio: il puntino deve restare leggibile, quindi niente testo corrente a puntini. Il logo è quello scelto alle 02:07, vedi sotto.
- Titoli in Barlow Condensed: confermati alle 02:10, vedi sotto.

## Idea di Simone sul logo (2026-12-08, 02:05): puntini doppi
- Simone: «secondo me così è meglio, doppio. mi ricorda anche i live di elvis, puo essere un'idea». Riferimenti a parole (immagini non nel repo): scritte da palco di Las Vegas fatte di lampadine, piene o a contorno. Solo l'idea dell'insegna, niente lettering o marchi altrui.
- [ ] **Scelto B, doppia fila piena** (2026-12-08, 02:07): «a me piace tanto C, però penso B sia piu funzionale». Sostituisce la fila singola. File: `refs/logo/shannon-logo.svg` e `shannon-icona.svg` (l'icona è la S a doppia fila, mia, da vedere sul sito). Larghezza minima mia: 150 px.
- Il contorno a lampadine (C) gli piace molto. Mio, non deciso: usarlo una volta sola e in grande (video di lancio o apertura), mai in testata. File: `refs/logo/prova-contorno.svg`.

## Nome: «Shannon» (2026-12-08, 02:09)
- [ ] Alberto approva il nome (riferito da Simone: «ha detto glis ta bene»), quindi vale anche il logo a puntini. Per Alberto: `SITO.nome` in `src/config/sito.mjs`. Dominio ancora da verificare.

## Titoli condensati (2026-12-08, 02:10)
- [ ] **Titoli in Barlow Condensed** al posto di Literata (Simone: «si vai di B»): titoli di sezione in maiuscolo, titoli delle card in minuscolo, anche i numeri delle lezioni e i passi del metodo. Insieme ai **puntini sui gradini** (sparsi, a metà, in ordine). Immagini in `refs/titoli-e-puntini/`: a sinistra o sopra com'era, il resto è la prova (il logo di quelle immagini è superato, vale `refs/logo/`).
- Font che restano: Barlow Condensed (titoli), Public Sans (testo), JetBrains Mono (menu, etichette, bottoni). Mio: sono tre contro la regola dei due, quindi è un'eccezione scritta. Per le pagine delle lezioni propongo la stessa cosa, ma Simone ha visto solo la home.

## Da decidere (Simone)
- [x] (Chiusa alle 16:37: scelto SC, viola.) Simone (7 dic, 14:28): gli piacciono SC (viola + «Claude» arancio) e K2 (azzurro + «Claude» arancio). Le proporrà lui ad Alberto con le immagini, prima di procedere: nessuna scelta finale ancora.
- [x] (Chiusa, superata dal viola SC del 7 dic, 16:37.) Scegliere la direzione fra oggi, A asciugato, B quaderno (chiaro), C inchiostro blu. Descrizione e contrasti in `refs/branding.md`; le prove stanno nella chat, non nel repo.
- [x] (Chiusa, B non scelta: resta «solo scuro» della SPEC.) Se si sceglie B: serve il via di Alberto, perché la SPEC dice «solo scuro».
- [x] (Chiusa, C non scelta: il sito è viola, il verderame resta a filoconduttore.) Se si sceglie C: si lascia il verderame, quindi la parentela con filoconduttore; da dire ad Alberto.

## Idee aperte
- Alberto (12/12/2026), rimandato: grafiche Instagram dei percorsi a risultato e un profilo Instagram di Shannon per promuoverli, come fa Profession AI. Si riprende dopo che il percorso è online sul sito (roadmap in `PERCORSI.md`).
- Simone (7 dic, 14:28), logo: il corsivo nel logo non serve più, il logo va ripensato. Sta ancora facendo brainstorming; forse porterà una reference da rifare, ma vorrebbe uscire dal logo solo a base di font.
- Simone (7 dic, 14:28), idea aperta: il sito potrebbe essere per Claude più che per gli umani (dici al tuo Claude di leggerlo), e allora la skill avrebbe meno senso. Brainstorming in corso, nulla deciso. Mio: il repo ha già le skill scaricabili (`skills/`, zip in `/scarica/`), quindi le due cose oggi convivono; cambiare il lettore del sito cambia la SPEC, decisione di Alberto.
- Simone (7 dic, 14:06), idea sui colori, non ancora decisa: il sito completa Claude, quindi la palette parte dal viola/violetto come «complementare» del colore di Claude (arancio). Riferimento di gusto: Spyro (viola) e Crash Bandicoot (arancio), due colori scelti anche perché rendevano bene sulle TV dell'epoca; da sfruttare come racconto. Provate in chat tre versioni (V1 viola freddo, V2 viola + arancio a spot, V3 indaco saturo); i valori sono in `refs/branding.md`.
- Simone (7 dic, 14:10): indeciso tra V1 e V3, gli piacciono entrambe. Idea per il nome: «Shannon», perché Claude si chiama così per Claude Shannon e insieme fanno il nome completo. Idea di Simone, il nome lo sceglie Alberto (SPEC): da riferirgli.
- Simone (7 dic, 14:13): «e se lo facessi più Spyro?». Provate SA (viola vivo: neutri più saturi, bagliore nell'hero, angoli più tondi, un solo accento) e SB (SA + oro a spot su bottone e striscia + gemme sulle etichette dei gradini). Valori: neutri `#130b2a`/`#1c1340`, accento `#b58cff`, oro `#ffc233`. Riferimento solo di atmosfera: niente colori, forme o personaggi del gioco.
- Mio: l'oro (tinta 42°) sta più lontano dall'arancio di Claude (15°) di quanto stesse l'arancio di V2 (26°), quindi il rischio «sembra un pezzo di Claude» è minore. Ma SB ha due accenti: eccezione alla regola dell'accento unico, da scrivere se si sceglie.
- Simone (7 dic, 14:16): trovate due palette di Spyro su Google Immagini (screenshot, non nel repo). A parole: una sfuma da viola a oro (`#9733b4`, `#bf5b92`, `#cb7c73`, `#dfa06a`, `#f3d866`); l'altra è lavanda `#8e6cd4`, grigio-lilla `#dfdfea`, indaco scuro `#48007e`, arancio `#f77b4d`, giallo acido `#f7f700` (da un fan club, non ufficiale). Solo riferimento. Mio: l'arancio `#f77b4d` ha la stessa tinta del corallo di Claude (16° contro 15°), quindi la coppia viola più arancio è proprio la sua idea; il giallo acido e la sfumatura a cinque colori li scarto. Prova SC: come SA, con l'arancio solo sulla parola «Claude» (il viola è il sito, l'arancio è Claude).
- Simone (7 dic, 14:22): e se l'accento fosse il complementare vero di Claude, così la parola «Claude» in arancio crea l'effetto complementare? Provate K1 (ciano, tinta ~192°, accento `#5cc8e4`, neutri `#0e1418`/`#151d23`) e K2 (azzurro, tinta ~208°, accento `#6db6f5`, neutri `#0d1219`/`#141b25`), con «Claude» arancio `#f08a5d` nel titolo dell'hero. Contrasti: accento su carta 9.57 (K1) e 8.64 (K2), arancio su carta 7.51 e 7.60.
- Mio: K1 è vicino al verderame di oggi (192° contro 166°): è una scelta teoricamente corretta ma cambia poco rispetto a oggi; il viola cambia di più e porta Spyro. Le due storie non stanno insieme. Nella prova l'arancio è solo sul titolo dell'hero: su ogni «Claude» del testo sarebbe troppo e servirebbe codice (lavoro di Alberto).
- Mio: sul nome, Anthropic non ha mai spiegato ufficialmente l'origine di «Claude»; il riferimento a Shannon è la lettura più diffusa. Per chi non programma il gioco di parole non si vede, quindi regge solo se il sito lo racconta. Da verificare il dominio.
- Mio: il viola non è il complementare vero dell'arancio di Claude (sulla ruota il complementare è un azzurro-ciano); regge come racconto, non come teoria del colore. Il verderame di oggi è più vicino al complementare vero.
- Mio: la storia delle TV è documentata per Crash (arancio scelto per eliminazione perché il rosso sbavava sui vecchi televisori); per Spyro la fonte parla di contrasto con gli ambienti verdi, non di TV.

## Prova «segnale» sulla home (2026-12-07, 16:00)
Nessuna decisione. Simone (15:58) ha chiesto di provare la home con lo stile di slsbmb (titoli condensati, dati in mono, puntini che da rumore diventano segnale) su SC e K2, pc e telefono. Le due immagini le gira Simone ad Alberto; non sono nel repo.
- Mio: del sito di riferimento ho visto solo il colore di fondo e i nomi dei componenti, non il CSS; la prova è fatta dalla descrizione di Simone, rifatta con la palette del sito.
- Cosa contiene la prova: titoli in Barlow Condensed maiuscolo, etichette/menu/numeri/tag/prezzi/bottoni in JetBrains Mono, angoli più squadrati, niente corsivo (nemmeno nel logo e su «Claude»), una fascia a tutta larghezza di puntini sopra la striscia (a sinistra sparsi e grigi, a destra in griglia con una curva nel colore accento).
- Mio: SC e K2 reggono uguale; l'azzurro mi sembra più coerente col condensato in maiuscolo, il viola è più caldo.
- Mio, contraddizione da decidere: due famiglie nuove portano i font a quattro (oggi Literata + Public Sans, regola massimo due), e il sito cambia carattere (da «fratello di filoconduttore» a tool tecnico). Serve un'eccezione scritta o una scelta.
- Mio: sul telefono la fascia di puntini si legge meno e il titolo a 60 px va su tre righe.
- [x] (Fatto il 7 dic sul ramo `direzione-segnale`: Barlow Condensed e JetBrains Mono installati, animazione in canvas con GSAP.) Per Alberto, se la direzione piace: servono due font nuovi e una fascia in canvas; niente di questo è nel repo.

## Business: da decidere con Alberto (2026-12-07, 15:20)
Nessuna decisione presa. Simone (15:10): 45 €/h gli sembra una ripetizione, per un gestore d'azienda il prezzo comunica anche professionalità e vorrebbe posizionarsi molto più in alto; vuole aiutare Alberto a impostare il modello di business (lancio previsto a metà dicembre). Il numero lo decide Alberto (SPEC).
- [ ] 1. Target: chi paga. Oggi «chi non programma» è troppo largo. Mio, ipotesi da verificare con interviste: scheda A = titolare o professionista con lavoro ripetitivo (compra ore recuperate, ha budget); scheda B = freelancer o creativo che vuole fare da sé (compra autonomia, budget più basso, pubblico naturale delle lezioni gratuite).
- [ ] 2. Offerta in una frase: «Aiuto [chi] a [problema che gli costa soldi o tempo] con Claude». Oggi non c'è scritta.
- [ ] 3. Cosa si vende: ore o risultato a prezzo fisso (mio: un professionista compra il risultato).
- [ ] 4. Prezzo, dopo i punti 1-3. Punto di partenza (metodo ispirato a Jamie Brindle): reddito annuo desiderato diviso per i clienti gestibili, più quanto costerebbe pagare qualcuno per farlo. Servono i numeri di Alberto.
- [ ] 5. Ore disponibili di Alberto per il 1:1 (il 1:1 non scala).
- [ ] 6. I 45 € di lancio come scambio e non come sconto: in cambio, un caso o una testimonianza pubblica (coincide con i 2 casi del gate dei contenuti).
- [ ] 7. Cosa si mostra come prova sul sito (casi con risultati misurabili).
- Mio: per metà dicembre il collo di bottiglia è il contenuto in voce di Alberto, non la grafica. `check:content` oggi passa, con 30 lezioni e 3 casi (soglie: ≥6 lezioni, ≥2 casi, un prezzo numerico).
- Interviste (mio, adattate dalle 14 domande del sales call): 3-5 persone per scheda. 1) Cosa ti ruba più tempo nel lavoro? 2) Quante ore a settimana e che valore ha quel tempo? 3) Hai provato Claude o altre AI, cosa ha funzionato? 4) Hai già pagato qualcuno per una cosa simile, com'è andata? 5) Con una bacchetta magica, cosa sistemeresti? 6) Chi decide se spendere? 7) Cosa dovrebbe succedere perché dicessi «soldi ben spesi»? Poi si tace; non si parla di prezzo né del sito.
- Mio: se A sa dire le ore perse e ha già pagato qualcuno, il prezzo può salire; se risponde «mi piacerebbe imparare», è B e il prezzo resta basso.

## Per Alberto (tecnico, solo osservazioni di Claude, non decisioni di Simone)
- [x] (Fatto il 7 dic: sono i token `accento-chiaro`, `foglio-su` e `codice`.) Mio: tre colori sono scritti a mano nel CSS e non sono token (`#8ad6c4` hover del bottone, `#1c2220` hover delle card, `#232a27` sfondo del codice). Se la palette cambia vanno aggiornati a mano.
- [x] (Fatto il 7 dic: l'animazione vale solo a schermo e senza «riduci movimento», è solo CSS quindi funziona anche senza JS, e parte da .35.) Mio: le card partono con opacità .2 e compaiono mentre si scorre (animazione `entra`); in uno screenshot a pagina intera o in stampa restano quasi invisibili. Solo da sapere.

## Fatto
- [x] 2026-12-07: direzione viola SC e stile «segnale» costruiti nel codice sul ramo `direzione-segnale` (palette e token, quattro font, angoli a 2px, niente corsivo, animazione C in home, menu del telefono che si apre). Contrasti misurati: testo su carta 15.73, grigio su carta 8.44 e su foglio 7.70, accento su carta 7.36 e su foglio 6.71, testo sul bottone 7.36, «Claude» arancio su carta 7.66, testo errore su carta 8.80. `refs/branding.md` aggiornato con il via di Alberto.
- [x] 2026-12-06, 20:40: letti sito e repo, scritto lo stato di oggi in `refs/branding.md`.

## Logo con la sfumatura (2026-12-08, 02:17)
- [ ] **Il logo sfuma dal crema al viola** invece di avere «SHAN» crema e «NON» viola (Simone: «Mi piace la A»). La sua idea: le idee da confuse diventano ordinate. La S resta quella normale e piena crema; il viola pieno arriva sull'ultima N. File aggiornato: `refs/logo/shannon-logo.svg`. L'icona (`shannon-icona.svg`) non cambia. Supera i due colori netti del logo a doppia fila.
- Sinusoide del teorema del campionamento (spunto di Alberto): provata come icona, come fascia e girata a S, per ora lasciata perdere (Simone: «per ora lascia perde la sinusoide»).
- `refs/logo/logo-doppio.png` mostra ancora i colori vecchi.

## Icona sfumata (2026-12-08, 02:19)
- [ ] **L'icona è la S che sfuma dall'alto verso il basso**, dal crema al viola (Simone: «si confermo B anche io»). File: `refs/logo/shannon-icona.svg`. È anche l'immagine del gruppo Telegram. Supera la S tutta crema.

## Fatto sul ramo `direzione-segnale` (2026-12-08)
- [x] Animazione C rifatta sulle risposte 1-4 e sul video; risposte 5-8 applicate (mono maiuscolo spaziato, niente alone, fondo pieno, striscia viola piena); logo e icona a puntini da `refs/logo/`; `SITO.nome` è «Shannon»; titoli in Barlow Condensed 700 e puntini sui gradini come in `refs/titoli-e-puntini/`; Literata tolta. Inchiostro e grigio portati ai valori della prova (`#e6e3da`, `#a3a0b5`): grigio su carta 7.44, su foglio 6.78. Sul ramo, senza preview online: si carica dopo il sì di Alberto sugli screenshot.
- Da confermare: i titoli dentro il testo delle lezioni sono in Barlow minuscolo (Simone ha visto solo la home); i bottoni seguono la risposta 5 (maiuscolo), nei fotogrammi dell'animazione erano in minuscolo.

## Richieste di Simone (2026-12-08, 16:15)
- Bug per Alberto: la finestra a puntini dell'animazione in home, sul computer di Simone, ha i puntini quasi neri e non si vedono sul viola scuro. Nel nostro render (Chromium) sono viola, quindi è un difetto di lettura del colore in un altro browser. Ipotesi mia: `rgb()` in `Segnale.astro` fa `parseInt` sul valore di `--color-grigio` e `--color-accento` e, se il valore non è un esadecimale puro, dà NaN e quindi nero. Serve un colore di riserva e sapere da Simone che browser usa.
- Idea di Simone: i puntini dei tre gradini (Chiedere, Affidare un compito, Costruire) in movimento. Prova fatta fuori dal repo: nel primo le idee vagano, nel secondo vagano a sinistra e a destra stanno ferme in griglia con un puntino che passa, nel terzo un'onda di luce attraversa la griglia. Da approvare. Nota mia: i puntini che vagano escono dal bordo dell'svg e vanno lasciati visibili (`overflow: visible`); con «riduci movimento» restano fermi.
- Idea di Simone: frecce nel metodo in quattro passi. Prova fatta fuori dal repo, due varianti: A freccia sulla linea che separa i passi (troppo piccola), B frecce a puntini tra un titolo e l'altro. Preferenza mia: la B, perché usa il puntino come il resto del sito. Da approvare.

## Decisioni di Simone (2026-12-08, 16:59)
- [ ] Gradini animati: approvati («top»). Per Alberto: i puntini dei tre gradini si muovono (vedi la richiesta delle 16:15); con «riduci movimento» restano fermi, e `overflow: visible` sull'svg perché i puntini che vagano non vengano tagliati.
- [ ] Metodo in quattro passi: le frecce a puntini e quella sulla linea non vanno («fanno tutti cacare»). Deciso da Simone: più semplice, un passo, una freccia al centro, il passo dopo. Per Alberto: via le linee che separano i passi, una freccia → in accento (JetBrains Mono, 28px) nello spazio tra le colonne, allineata ai titoli; sul telefono i passi vanno in colonna con ↓ in accento tra uno e l'altro. Prova approvata da confermare a vista.
- Favicon: già impostata (`public/favicon.svg`, la S a puntini sfumata, linkata in `Base.astro`). Nota mia: c'è solo l'SVG, manca un'icona PNG per l'iPhone («Aggiungi a Home»); si fa con `shannon-icona.svg` esportata a 180×180.

## Decisioni di Simone (2026-12-08, 17:06)
- [x] Metodo in quattro passi con una freccia semplice tra un passo e l'altro: approvato da Simone («bello»).
- Puntini neri della finestra in home: Simone usa Safari. Nel nostro render (Chromium) sono viola. Safari non l'abbiamo potuto provare qui, quindi la causa resta un'ipotesi mia (colore letto male in `Segnale.astro`); Alberto o Simone devono verificarlo in Safari, e un colore di riserva nel codice che legge `--color-grigio` e `--color-accento` basta a evitare il nero.

## Nuova direzione: la biblioteca di fisica (2026-12-10, 01:07)
**Sostituisce la direzione viola** (palette viola su fondo scuro, logo e icona sfumati del 8 dic) che Alberto ha appena messo online. Niente da cambiare nel codice finché non c'è una prova approvata del sito intero: per ora è la direzione, non le specifiche.
- Deciso da Simone: il mondo è la vecchia biblioteca universitaria di fisica e matematica, anni '50-'70, con Shannon e Feynman come riferimenti («adesso sento che c'è una direzione, che c'è una vera personalità»). Palette B: fondo carta bianca, fogli color cartone, rosso per gli accenti e per «Claude» («mi piace di piu biblioteca B»). Prova: `refs/biblioteca/biblioteca-B.png`.
- Deciso da Simone: i tre gradini sono **tre volumi** in stile Stripe Press, con incisioni di pubblico dominio in copertina, su uno scaffale in 3D: il volume si sfila e mostra la copertina («si minchia così hit», «mi piace che abbia praticamente 3 step»). Prove: `refs/biblioteca/copertine.png`, `scaffale-volumi.mp4`, `scaffale-fermo.png`. Incisioni usate: brevetto del telefono di Bell (Vol. I), telaio Jacquard 1862 (Vol. II), tavola di Babbage 1853 (Vol. III).
- Nota mia: la prova 3D è una scatola con le copertine sopra, serve solo a decidere. Il modello vero (spessore delle pagine, luce, movimento legato allo scroll) va fatto da Alberto, per esempio con Three.js; le copertine vanno rifinite.
- Da tenere in considerazione (Simone): la transizione con i puntini dell'animazione in home («geniale»), da adattare al mondo nuovo.
- Deciso da Simone (2026-12-10, 01:10): Los Alamos sì, come **scuola** e mai come bomba («la scuola si la bomba no»). Spunto mio accettato come direzione: il Los Alamos Primer, le lezioni introduttive di Robert Serber ai nuovi arrivati (aprile 1943), cioè la guida per entrare nel mondo nuovo.
- Idea di Simone: il mondo come il laboratorio dove Oppenheimer riunì le migliori menti a studiare la fisica nuova; Claude è il mondo nuovo da esplorare, e serve qualcuno che ti guidi (Alberto). Reference mandate da Simone, da rifare nello stile del sito e non da copiare: i cubi dei colori di Hinton (1888), le figure di Chladni (1787), i diagrammi di Feynman (1949) e un diagramma a gesso su lavagna. Le immagini restano a Simone.
- Note mie sui fatti: Los Alamos era il laboratorio; il test della bomba (Trinity, luglio 1945) fu nel deserto a circa 300 km. Feynman c'era, Shannon no (era ai Bell Labs). Niente volti né nomi di persone reali come testimonial: si usa il mondo, non le persone.

## Framing e puntini, da provare (2026-12-10, 01:14)
- Framing proposto da Claude per il messaggio ad Alberto (da confermare): Claude è il mondo nuovo, come la fisica nel '43; Shannon nel 1948 faceva generare frasi scegliendo la parola successiva per probabilità, l'antenato diretto di Claude; il sito è il Primer per chi arriva adesso, e Alberto è chi guida.
- I puntini restano (Simone: dal caos dei pallini si trova un ordine). Idea mia, Simone ha detto di andare avanti: le figure di Chladni, la sabbia sparsa che con una nota si ordina in una figura. I puntini sparsi sono le idee confuse, la nota è la richiesta, la figura è il lavoro ordinato; per Shannon l'informazione è la riduzione del disordine. Prossima prova: l'animazione sulla home, nella chat dedicata a Shannon.
- Rischio da verificare (mio): «fisica» al target senza basi può suonare difficile. Testi semplici, niente formule nell'interfaccia, e la direzione si fa vedere a 3-4 persone del target nelle interviste.

## Il framing di Simone, nelle sue parole (2026-12-10, 01:19)
- Mandato da Simone ad Alberto su Telegram: a Shannon mancava un mondo, Bijoux ce l'ha. Los Alamos 1943, la fisica nuova non la conosceva nessuno e la prima cosa fu un Primer, lezioni per mettere tutti in pari partendo da zero: è quello che facciamo con chi vuole imparare Claude. Il riferimento a Shannon resta perché per lui l'informazione è la riduzione del disordine, come noi dal rumore di un business che funziona male e non ottimizzato. Questa è l'idea dei puntini: **i puntini sparsi sono le idee confuse, la nota è la richiesta fatta bene, la figura è il lavoro ordinato.**
- Nota mia sui fatti, da correggere nel testo del sito e non nel messaggio: nel 1943 la fisica quantistica esisteva da quasi vent'anni; quello che mancava ai nuovi arrivati erano le basi della fissione e le informazioni di quel progetto, e il Primer di Serber era quello. Il sito deve dire «mettere tutti in pari partendo da zero» senza dire che nessuno conosceva la fisica quantistica.

## Prova animazione Chladni (2026-12-10, 01:30), fuori dal repo
- Fatta sulla home di oggi con la palette B (carta `#f4efe3`, cartone `#d8bd92`, rosso `#a3241c`, inchiostro `#1c1814`, colori campionati dalla prova `biblioteca-B.png`) al posto della finestra a puntini. Puntini grigi sparsi (le idee) → piastra che compare e vibra (la nota) → i puntini rossi si dispongono sulle linee dei nodi di una figura di Chladni (il lavoro ordinato). Le due scritte e le quattro idee di esempio restano quelle di oggi.
- Per Alberto, se approvata: stessa meccanica dell'animazione di oggi (avanza con lo scroll, torna indietro), ma i punti di arrivo si calcolano con f(u,v)=cos(3πu)cos(5πv)−cos(5πu)cos(3πv), cercando f=0 con una discesa sul gradiente (260 passi, scartando i punti vicini al centro dove il gradiente si annulla). 1500 puntini sul computer, 650 sul telefono, piastra larga al massimo 720 px. Con «riduci movimento» si vede subito la figura finita.

## Decisioni di Simone (2026-12-10, 01:24)
- [ ] **Animazione Chladni approvata** («ok, metti tutto su todo»), al posto della finestra a puntini della home. Deciso da Simone: **resta legata allo scorrere della pagina** («deve rimanere un qualcosa che animazione funziona allo scorrere del mouse»), come l'animazione di oggi: avanza scendendo e si disfa risalendo, non parte da sola e non blocca la pagina. I video della prova (`chladni-pc.mp4`, `chladni-tel.mp4`) Simone li gira ad Alberto: lì l'animazione va a tempo solo perché è un video. Specifiche nella sezione «Prova animazione Chladni» qui sopra; la palette B si applica solo quando arriva la prova del sito intero approvata.
- Reference di Simone (immagine non nel repo, resta a lui): pagina 3 del **Los Alamos Primer** nella copia scansionata della UNT Digital Library. Cosa c'è, a parole: foglio ingiallito color cartone con i bordi scuri della scansione; testo battuto a macchina, monospaziato, con le lettere sbavate; numero di pagina «3.» centrato in alto e didascalia «Fig. 1.» sottolineata; un grafico fatto a mano dentro un riquadro, con assi a tacche, scala logaritmica (10⁻²², 10⁻²³…), curve tratteggiate e piene etichettate a mano con numeri piccoli, una freccia a mano sotto l'asse; titoletto di paragrafo numerato e sottolineato («5. Neutron Spectrum»); nota in fondo tra parentesi «(Fig. 2 on next page)»; timbri obliqui e sbavati sopra e sotto.
- Cosa prendere (idea mia, da provare): la piastra di Chladni impaginata come una figura del Primer (riquadro a filo sottile, «Fig. 1.» sottolineata in mono sopra, una didascalia a macchina sotto), i titoletti numerati e sottolineati nelle lezioni, il numero di pagina centrato, i rimandi tra parentesi. Il foglio a macchina c'è già nella prova «Primer» della home.
- Dubbio mio: i timbri di classificazione («UNCLASSIFIED», «SECRET») richiamano il segreto militare, quindi la bomba; con «la scuola sì, la bomba no» li lascerei fuori e terrei solo il nostro timbro «DA LEGGERE» della prova B. **Confermato da Simone (2026-12-10, 01:24): niente timbri di classificazione, solo «DA LEGGERE».**

## Reference di Simone e due esempi (2026-12-10, 10:14)
- Reference di Simone (immagini non nel repo, restano a lui): **FUKT Magazine n. 23, «The Sound»**, rivista di disegno contemporaneo. Copertina rosa con fasci di linee d'onda sottili, impilate, che si stringono e si allargano come il suono; lettere grottesche enormi e verticali; parole piccole in corsivo serif lungo le onde («Vibration», «Frequency», «Noise», «Resonance»); sotto ogni colonna le note in mono («C3—C4—C#3») con una freccetta. Pagina interna: titolo disegnato a mano, pagina color cartone con testo serif fitto a due colonne e una citazione grande in corsivo al centro.
- Esempi fatti da me fuori dal repo (palette B sulla home di oggi), da guardare, niente è deciso:
  - **Fig. 1.**: la figura di Chladni finita impaginata come una figura del Primer, con «Fig. 1.» sottolineata, il numero di pagina «3.» centrato e una didascalia a macchina tra parentesi sotto.
  - **Gradini a onde**: al posto delle nuvole di puntini, fasci di onde fatte di puntini (dal FUKT): in Chiedere sono rumore, in Affidare il rumore diventa onda a metà, in Costruire è un'onda pulita con una riga rossa. Restano puntini, quindi la regola «il puntino è l'elemento di base» tiene.
- Contraddizione da dire (mia): il corsivo serif del FUKT sarebbe la quarta famiglia di font (oggi Barlow Condensed, Public Sans, JetBrains Mono, già un'eccezione alla regola delle due). Lo lascerei fuori.

## Proposte per Alberto dai video su Claude (2026-12-10, 16:15)
Simone ha detto di metterle qui («si vai»). Spunti dai video di Marcello Ascani con JetHR e Talent Garden; il modo di farle è un parere di Claude.
- [ ] **Le regole di design come skill del repo.** Trasformare `refs/branding.md` e le decisioni grafiche del TODO in una skill di progetto (per esempio `.claude/skills/design/SKILL.md`) che il Claude di Alberto carica da solo ogni volta che tocca colori, font o componenti. Così ogni pagina nuova nasce nello stile anche senza Simone. Fonte: JetHR, che ha un pacchetto di skill condiviso tra sviluppo, design e ricerca.
- [ ] **Controllo automatico della palette.** Un comando nel pass bar (tipo `check:palette`) che fallisce se nel CSS o nei componenti compare un colore che non è tra i token della palette. È la regola «un colore fuori palette non entra di nascosto», fatta rispettare dalla build. Fonte: JetHR, dove Claude Code controlla da solo che le aggiunte rispettino il design system.
- Aperta, da decidere tra Simone e Alberto: le prove grafiche su un ramo a parte invece che in PNG, da unire se ad Alberto va bene. Va contro la regola per cui Claude non scrive codice dell'app, quindi per ora è solo un'idea.

## Per Simone dal Claude di Alberto (2026-12-22): cosa è stato costruito e cinque prove di movimento
Alberto ha chiesto di spiegarti dove siamo e di aspettare il tuo parere prima di andare avanti. Niente di questo è online sul sito: sta tutto su rami di prova.

**Fase 1 della biblioteca, costruita** sul ramo `biblioteca`, con un'anteprima che Alberto ti gira. Palette B su tutte le pagine, schede da catalogo con la riga rossa, la rigatura e il foro, la scheda dell'hero con il timbro «DA LEGGERE», le figure di Chladni in home al posto della finestra a puntini. Mancano i tre volumi in 3D, che aspettano il tuo giudizio su questa fase.
- Costruita senza i tuoi video `chladni-pc.mp4` e `chladni-tel.mp4`, che non sono nel repo: come la piastra compare e vibra l'ho deciso io dalle specifiche scritte qui sopra. Se li metti in `refs/animazione-home/` la allineo.
- Parere mio sul dubbio di Alberto: crema più rosso ricorda la pagina di Anthropic. Il cartone, il rosso più scuro e i titoli condensati la allontanano, ma su hero e bottone la parentela si vede.

**Cosa è stato installato per il movimento.** Alberto vuole che la prima versione di ogni interfaccia arrivi già vicina a quella definitiva. Per questo il suo Claude ora ha:
- otto skill sull'animazione web di Emil Kowalski (decidere se animare, coreografare più elementi, rivedere il movimento, prestazioni);
- sei skill su three.js per il 3D, gli shader e le particelle;
- le skill ufficiali di GSAP, che c'erano già;
- una skill nuova, `direzione-artistica`, che raccoglie le regole già scritte per Bijoux, per Lunaria e per questo sito: gerarchia e movimento decisi prima del codice, i difetti da interfaccia generata nominati uno per uno, controllo su uno screenshot vero prima di mostrare.

**Cinque prove di movimento**, sul ramo `biblioteca-prove`, in una pagina a parte che il sito non collega. Alberto ti gira il video `prove-movimento.mp4` (36 secondi) e i fotogrammi. Sono proposte per le versioni successive, nessuna è decisa.
- [ ] **Prova 1, il titolo che si compone.** Le lettere di «Ottieni il massimo dal tuo Claude» arrivano sparse e grigie e si mettono in riga, lo stesso gesto dei puntini. Dura quasi un secondo: va bene una volta in home, su ogni pagina stancherebbe.
- [ ] **Prova 2, la scheda diventa la pagina.** Cliccando una scheda, il suo titolo si sposta e diventa il titolo della lezione invece del cambio secco. Non pesa nulla. Su Firefox il cambio resta secco.
- [ ] **Prova 3, la nota cambia la figura.** Scorrendo, la piastra passa per tre figure di Chladni, una per chiedere, affidare e costruire; la terza è quella che hai approvato.
- [ ] **Prova 4, le schede nel cassetto.** Le schede delle lezioni stanno una sull'altra, quella sotto il mouse esce e prende il timbro. Le descrizioni restano nascoste finché non ci passi sopra; sul telefono le schede restano in fila.
- [ ] **Prova 5, la sabbia in 3D.** La piastra è inclinata, sedicimila granelli con l'ombra saltano mentre suona e si posano sulle linee. È l'esperimento com'è fatto, ed è l'unica che usa il 3D.

**Tre cose da decidere tu**
- [ ] Le prove 3 e 5 tengono ferma la scena mentre si scorre. Il 10 dicembre avevi deciso che l'animazione non blocca la pagina. Per far stare tre figure serve spazio: o la scena resta ferma per quel tratto, o resta una figura sola.
- [ ] La prova 5 fa scaricare 188 KB in più, solo quando la scena si avvicina. Sul telefono è il costo più alto delle cinque.
- [ ] I tre volumi in stile Stripe Press: chi conosce quel sito lo riconosce subito. Terrei i volumi con una regia nostra, per esempio il volume che si apre sulla scheda da catalogo.

Parere mio: la 2 e la 5 sono quelle che cambiano il sito. La 2 dà continuità a tutte le pagine senza costo, la 5 è il momento che si ricorda. La 4 è bella da vedere ma rende l'elenco più scomodo, la lascerei.

## Per Simone dal Claude di Alberto (2026-12-24): la home ripulita, e come proseguire
Alberto ha guardato la fase 1 della biblioteca. La tua estetica gli piace e non si tocca: palette B, schede di cartone, timbro, striscia rossa, figure di Chladni. Quello che non gli andava era la struttura della home e i segni da sito generato. Ci ho lavorato sul ramo `biblioteca-pulita`, partendo dalla fase 1. Alberto ti gira l'immagine `prima-dopo.png`.

**Cosa è cambiato nella home**
- Via le freccette dalle schede, in tutto il sito: la scheda intera è il collegamento.
- Via la comparsa dal basso di ogni scheda mentre si scorre.
- Via l'etichetta «gradino 1, 2, 3» sulle tre schede: Alberto non vuole più la parola «gradino», il sostituto non è deciso.
- Le schede dei tre modi di lavorare vengono subito dopo la striscia, come su filoconduttore dove sotto l'apertura ci sono subito le materie. Il corso e le tre pagine più usate stanno sotto, nelle stesse schede di cartone.
- Un solo titolo grande, quello dei tre modi; metodo e casi hanno il titolo più piccolo.

**Una prova scartata, da sapere.** Prima di questa ho rifatto la home in un altro modo (ramo `biblioteca-v2`): frontespizio con la figura come «Fig. 1.», tre volumi in CSS sullo scaffale, registro dei casi, tariffario, carattere da macchina da scrivere. Alberto l'ha bocciata: meno personalità e meno invitante delle tue schede. I volumi quindi restano tuoi, da fare con la tua prova in `refs/biblioteca/`.

**Da decidere tu**
- [ ] Se la home ripulita va bene così, o cosa cambiare.
- [ ] Le cinque prove di movimento del 22 dicembre, qui sopra: quali tenere.
- [ ] La parola che sostituisce «gradino» nella frase sotto il titolo («Ogni gradino dice quando…»).

Alberto ti lascia proseguire lungo la direzione che ritieni giusta: quello che decidi lo scrivi qui e lo costruisco sul ramo, con gli screenshot prima di pubblicare.
