# TODO direzione artistica sito-ai

Note di Simone (direzione artistica) per Alberto. Branding e regole in `refs/branding.md`. Claude qui non scrive codice: registra solo decisioni, idee e domande. Dove c'è scritto "mio" è un parere di Claude.

## Decisioni di Simone (2026-12-06, 20:40)
- Nessuna decisione grafica ancora. Simone ha chiesto di partire da com'è oggi il sito e da 2-3 direzioni con prova visiva.

## Decisioni di Simone (2026-12-07, 16:37)
- [x] (Nel codice dal 7 dic, ramo `direzione-segnale`.) **Colore: viola (SC).** Accento `#b58cff`, neutri `#130b2a`/`#1c1340`, «Claude» arancio `#f08a5d` nel titolo. K2 (azzurro) scartato: l'azzurro resta a filoconduttore, "per non confondere le robe". La SPEC dice che l'estetica è di Alberto (verderame): va detto a lui.
- **Animazione in home (puntini che da sparsi si mettono in ordine, con lo scroll):** tra onda e nome preferisce il nome ("nettamente meglio"). Ideale per lui: far capire al cliente che i puntini sparsi sono le sue idee e che quello che si compone è **il suo progetto**.
- Mio, versione C: idee di esempio inventate che si compongono in una finestra. Scelta alle 16:50, vedi sotto; video in chat, non nel repo.

## Decisioni di Simone (2026-12-07, 16:50)
- [x] (Nel codice dal 7 dic, ramo `direzione-segnale`; scritte approvate da Alberto.) **Animazione: versione C approvata** ("si va benissimo"), con le scritte **senza virgole** ("la virgola mi da furia chatgpt"): «Le tue idee sparse» → «Il tuo progetto costruito da te». Su telefono le righe vanno bilanciate (`text-wrap: balance`) per non lasciare «TE» da solo.
- Le scritte e le idee di esempio sono testi di prova: il copy del sito è di Alberto (CLAUDE.md), le deve approvare lui.

## Da decidere (Simone)
- [x] (Chiusa alle 16:37: scelto SC, viola.) Simone (7 dic, 14:28): gli piacciono SC (viola + «Claude» arancio) e K2 (azzurro + «Claude» arancio). Le proporrà lui ad Alberto con le immagini, prima di procedere: nessuna scelta finale ancora.
- [ ] Scegliere la direzione fra oggi, A asciugato, B quaderno (chiaro), C inchiostro blu. Descrizione e contrasti in `refs/branding.md`; le prove stanno nella chat, non nel repo.
- [ ] Se si sceglie B: serve il via di Alberto, perché la SPEC dice «solo scuro».
- [ ] Se si sceglie C: si lascia il verderame, quindi la parentela con filoconduttore; da dire ad Alberto.

## Idee aperte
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
- [x] 2026-12-07: direzione viola SC e stile «segnale» costruiti nel codice sul ramo `direzione-segnale` (palette e token, quattro font, angoli a 2px, niente corsivo, animazione C in home, menu del telefono che si apre). Contrasti misurati: testo su carta 15.73, grigio su carta 8.44 e su foglio 7.70, accento su carta 7.36 e su foglio 6.71, testo sul bottone 7.36, «Claude» arancio su carta 7.66, testo errore su carta 8.80. Da fare: `refs/branding.md` descrive ancora il verderame, perché `CLAUDE.md` vieta di toccare `refs/` e serve il via di Alberto.
- [x] 2026-12-06, 20:40: letti sito e repo, scritto lo stato di oggi in `refs/branding.md`.
