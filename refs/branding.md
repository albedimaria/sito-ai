# Branding sito-ai: la regola contro il gusto di Simone

Scritto da Claude per Simone (direzione artistica), il 6 dic 2026, 20:40. Dove c'è scritto "mio" è un parere di Claude, non una decisione di Simone. Alberto o il suo Claude: prima di toccare colori, font o grafica leggete questo file; le richieste di Simone sono in `TODO.md`.

## Decisioni già prese (da Alberto, non da Simone)
- 23/11/2026: direzione A «fratello di filoconduttore» (`design/a-fratello.html`): quadretti, Literata, marquee, card col numero grande, blocchi con l'etichetta sul bordo, accento verderame, solo scuro.
- 5/12/2026: titoli in Literata, testo in Public Sans (variante B dei font); etichette in minuscolo senza spaziatura; la frase sotto il titolo di sezione, mai di fianco.

## Decisioni di Simone
- **7 dic, 16:37: palette viola SC** (accento `#b58cff`, neutri `#130b2a`/`#1c1340`, «Claude» arancio `#f08a5d` solo nel titolo). L'azzurro resta a filoconduttore. Eccezione alla regola dell'accento unico: l'arancio sta solo su «Claude». La tabella «Palette» sotto descrive ancora il sito com'è nel codice.
- **8 dic: titoli in Barlow Condensed** (sezioni in maiuscolo; card, numeri e passi del metodo come in `refs/titoli-e-puntini/`), testo in Public Sans, menu, etichette e bottoni in JetBrains Mono maiuscolo spaziato. Superano Literata e, per le etichette, la decisione di Alberto del 5/12 («minuscolo senza spaziatura»).
- **8 dic: logo a puntini a doppia fila** (`refs/logo/`), il puntino è l'elemento di base della grafica, mai per il testo corrente. Il logo sfuma dal crema `#e6e3da` (S) al viola `#b58cff` (ultima N); l'icona è la S che sfuma dall'alto (crema) al basso (viola).

## Com'è oggi (letto dal codice e dal sito, 6 dic 2026)
Sito scuro, verde-nero con quadretti molto tenui, titoli in serif, un solo accento verde-acqua («verderame»). Home: hero, striscia in movimento con le parole chiave, lezione zero, tre card dei gradini, metodo in quattro passi, tre casi, blocco prezzi, piede. Pagine di lezione: indice a sinistra, testo a colonna stretta, blocchi con l'etichetta sul bordo. Tutto è `noindex` finché non si lancia.

## Regole vs gusto
| Tema | La regola dice | Oggi | Nota |
|---|---|---|---|
| Quanti colori | pochi, con un ruolo | 11 valori: 5 neutri, 1 sfondo a quadretti, 3 verderame, 2 per l'errore | ok; l'errore (rosso spento) è l'unico colore fuori dall'accento, ha un ruolo preciso |
| Accento | uno solo, usato poco | verderame su bottone, link, etichette, bordi delle card in evidenza, striscia piena | mio: oggi è usato molto (striscia piena + etichette + bordi + numeri); la striscia è l'uso più pesante |
| Font | al massimo due famiglie | Literata (titoli) + Public Sans (testo) | ok |
| Tema scuro | niente nero/bianco puri | `#121514` e `#e6e3da` | ok |
| Colori fuori palette | o eccezione scritta o fuori | `#8ad6c4` (hover bottone), `#1c2220` (hover card), `#232a27` (sfondo codice) | mio: tre valori hard-coded nel CSS, non sono token; da scrivere come eccezioni o da portare nei token |
| Solo scuro | SPEC: «Solo scuro» | — | la proposta B (chiaro) contraddice questa riga: serve il via di Alberto |

## Palette (da `src/styles/global.css`)
| Ruolo | Nome | Hex | Dove |
|---|---|---|---|
| Sfondo | carta | `#121514` | pagina, testata, piede |
| Superficie | foglio | `#191d1b` | card, blocchi, offerta |
| Testo | inchiostro | `#e6e3da` | testo e titoli |
| Testo secondario | grigio | `#a3a59c` | sottotitoli, etichette |
| Linee | linea | `#2e3431` | bordi e separatori |
| Quadretti | quadretto | `#161a18` | trama dello sfondo |
| Accento | vr | `#6cc0ad` | bottone pieno, link, etichette, striscia |
| Accento scuro | vr-scuro | `#4f9e8c` | bordi delle card in evidenza |
| Testo su accento | su-vr | `#0e1211` | testo sul bottone e sulla striscia |
| Errore bordo / testo | trappola | `#8a4f4f` / `#e08b84` | blocco «errore», avviso, segnaposto |

## Font
Deciso (8 dic 2026): Barlow Condensed (titoli), Public Sans (testo), JetBrains Mono (menu, etichette, bottoni). Mio: sono tre famiglie contro la regola delle due, quindi è un'eccezione scritta. Self-hosted con fontsource, niente Google Fonts a runtime. Corpo 17.5px, interlinea 1.6–1.75.

Nel codice al 6 dic c'erano ancora Literata Variable (titoli) e Public Sans Variable (testo).

## Contrasti misurati (WCAG), oggi
| Coppia | Rapporto | Esito |
|---|---|---|
| inchiostro su carta | 14.32 | passa |
| grigio su carta | 7.37 | passa |
| grigio su foglio | 6.83 | passa |
| verderame su carta | 8.56 | passa |
| verderame su foglio | 7.93 | passa |
| testo scuro su verderame (bottone, striscia) | 8.79 | passa |
| testo errore su carta / su foglio | 7.17 / 6.65 | passa |
| bordo linea su carta | 1.44 | decorativo, non è testo |

## Proposte in prova (6 dic 2026, 20:40; tutte idee mie, nessuna decisa)
Prove fatte sul sito vero (home e «lezione zero», pc e telefono), solo con un foglio di stile sovrapposto: nel repo non è cambiato nulla.
- **A asciugato**: stessa palette e stessi font; via quadretti e striscia; l'accento resta solo su bottone e link; etichette e bordi diventano grigi. Rischio: meno carattere, perde la «parentela» con filoconduttore (la striscia e i quadretti sono la grammatica del fratello).
- **B quaderno (chiaro)**: carta `#f3f1ea`, foglio `#fbfaf6`, inchiostro `#1c201e`, verderame scurito `#16705e` (testo su carta 5.29, testo chiaro sul bottone 5.43, passano). Parere mio: per chi non programma il chiaro è meno «da programmatori» e si legge meglio per testi lunghi; contro: contraddice «solo scuro» e la direzione A scelta da Alberto.
- **C inchiostro blu**: sfondo `#0f1419`, accento giallo burro `#e6c65c` (11.1 su carta). Contro: esce dal verderame, quindi dal «fratello» di filoconduttore (che usa il rame); è la scelta più lontana da quello deciso.

## Direzione viola (idea di Simone, 7 dic 2026, 14:06; proposte di Claude, nessuna decisa)
Idea di Simone: il sito completa Claude, quindi viola/violetto come «complementare» dell'arancio di Claude; riferimento di gusto Spyro e Crash Bandicoot. Solo un riferimento di racconto: si prende l'idea del duo viola più arancio, mai i colori o i motivi dei giochi.
- Mio: sulla ruota RGB il corallo di Claude (`#D97757`, tinta 15°) ha per complementare un azzurro-ciano (195°); il viola (255-270°) non lo è. Il verderame di oggi (166°) ci sta più vicino. Il viola resta difendibile come racconto, non come regola di colore.
- Mio: nella storia di Crash l'arancio è stato scelto per eliminazione, perché il rosso sbavava sui vecchi televisori; per Spyro la fonte parla di un colore che non sparisse negli ambienti verdi.
- **V1 viola freddo**: neutri virati al viola (carta `#13121a`, foglio `#1a1823`, linea `#2f2c3b`, inchiostro `#e8e5ee`, grigio `#a7a3b3`), accento lavanda `#b9a3ff`, accento scuro `#8e77d6`, testo su accento `#120e1f`. Contrasti: testo 14.94, grigio 7.56, accento su carta 8.63, testo su accento 8.79, accento scuro su carta 5.10.
- **V2 viola + arancio a spot**: come V1, con arancio `#ff9a4d` solo su bottone pieno e striscia (testo `#1c1006`, 8.86). Mio: sono due accenti, quindi un'eccezione alla regola dell'accento unico, e l'arancio (tinta 26°) è vicinissimo a quello di Claude, quindi rischia di far sembrare il sito un pezzo di Claude invece del suo complemento.
- **V3 indaco saturo**: più notte (carta `#0e0b1a`, foglio `#161226`, linea `#2a2542`, inchiostro `#ece8f6`, grigio `#a9a3c0`), accento `#a98aff` (7.18 su carta), accento scuro `#7a5fe0` (4.20 su carta: va bene per i bordi, non per il testo piccolo), testo su accento `#0d0820` (7.24).

## Fonti
- `src/styles/global.css`, `src/config/sito.mjs`, `SPEC.md`, `CLAUDE.md`, `design/a-fratello.html`, `design/b-banco.html`, `refs/NOTES.md`.
- Sito online: https://sito-ai.ing-albertodimaria.workers.dev/it/ (6 dic 2026).
