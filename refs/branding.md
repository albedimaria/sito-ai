# Branding sito-ai: la regola contro il gusto di Simone

Scritto da Claude per Simone (direzione artistica), il 6 dic 2026, 20:40. Dove c'è scritto "mio" è un parere di Claude, non una decisione di Simone. Alberto o il suo Claude: prima di toccare colori, font o grafica leggete questo file; le richieste di Simone sono in `TODO.md`.

## Decisioni già prese (da Alberto, non da Simone)
- 23/11/2026: direzione A «fratello di filoconduttore» (`design/a-fratello.html`): quadretti, Literata, marquee, card col numero grande, blocchi con l'etichetta sul bordo, accento verderame, solo scuro.
- 5/12/2026: titoli in Literata, testo in Public Sans (variante B dei font); etichette in minuscolo senza spaziatura; la frase sotto il titolo di sezione, mai di fianco.
- 7/12/2026: **direzione viola SC e stile «segnale»**, su proposta di Simone (riga in `SPEC.md`). Sostituisce il verderame e i titoli in Literata. Nel codice sul ramo `direzione-segnale`.

## Decisioni di Simone
- **7 dic, 16:37: palette viola SC** (accento `#b58cff`, neutri `#130b2a`/`#1c1340`, «Claude» arancio `#f08a5d` solo nel titolo). L'azzurro resta a filoconduttore. Eccezione alla regola dell'accento unico: l'arancio sta solo su «Claude».
- **8 dic: titoli in Barlow Condensed** (sezioni in maiuscolo; card, numeri e passi del metodo come in `refs/titoli-e-puntini/`), testo in Public Sans, menu, etichette e bottoni in JetBrains Mono maiuscolo spaziato. Superano Literata e, per le etichette, la decisione di Alberto del 5/12 («minuscolo senza spaziatura»).
- **8 dic: logo a puntini a doppia fila** (`refs/logo/`), il puntino è l'elemento di base della grafica, mai per il testo corrente. Il logo sfuma dal crema `#e6e3da` (S) al viola `#b58cff` (ultima N); l'icona è la S che sfuma dall'alto (crema) al basso (viola).

## Com'è oggi (ramo `direzione-segnale`, 8 dic 2026)
Sito scuro, viola notte a fondo pieno, titoli condensati, menu, etichette e bottoni in mono maiuscolo spaziato, un solo accento viola. Logo «Shannon» a puntini a doppia fila, dal crema al viola. Home: hero con «Claude» in arancio, la fascia dell'animazione a puntini, la striscia viola piena, lezione zero e tre card dei gradini con i puntini (sparsi, a metà, in ordine), il metodo in quattro passi, tre casi, blocco prezzi, piede. Pagine di lezione: indice a sinistra, testo a colonna stretta, blocchi con l'etichetta sul bordo. Tutto è `noindex` finché non si lancia.

## Regole vs gusto
| Tema | La regola dice | Oggi | Nota |
|---|---|---|---|
| Quanti colori | pochi, con un ruolo | 14 token: 7 neutri, 3 viola, 1 testo su accento, 1 arancio, 2 per l'errore | ogni valore è un token in `@theme`, nessun colore scritto a mano nel CSS |
| Accento | uno solo, usato poco | viola pieno solo sul bottone; poi link, etichette, puntini della striscia e disegni dentro la finestra dell'animazione | eccezione scritta: l'arancio `#f08a5d` sta solo sulla parola «Claude» nel titolo dell'hero |
| Gradienti | niente gradienti viola (PM, 7/12/2026) | nessuno: il viola è sempre pieno su fondo scuro, niente bagliori né ombre | l'unica `linear-gradient` è il taglio netto della barra di avanzamento |
| Font | al massimo due famiglie | tre: Barlow Condensed, JetBrains Mono, Public Sans | eccezione scritta (Simone, 8/12/2026); Literata tolta |
| Corsivo | niente corsivo, nemmeno nel logo | nessuno: i file italic non si caricano e `em` è reso in peso | — |
| Tema scuro | niente nero/bianco puri | `#130b2a` e `#e6e3da` | ok |
| Solo scuro | SPEC: «Solo scuro» | solo scuro | ok |
| Angoli | più squadrati | 2px su card, bottoni e blocchi; 0 sui tag | — |
| Trame | una sola | fondo pieno, i puntini sono l'unico motivo; i quadretti di filoconduttore sono stati tolti il 7/12/2026 | — |
| Superfici | piene solo dove c'è un oggetto da aprire | card separate come nella prova: lezione zero in una fascia, tre card dei gradini con i puntini, casi e blocco offerta | — |

## Palette (da `src/styles/global.css`)
| Ruolo | Nome | Hex | Dove |
|---|---|---|---|
| Sfondo | carta | `#130b2a` | pagina, testata, piede, scena dell'animazione |
| Superficie | foglio | `#1c1340` | card, blocchi, offerta |
| Superficie al passaggio | foglio-su | `#241a50` | card con il puntatore sopra |
| Sfondo del codice | codice | `#2a1f5c` | codice in linea nelle lezioni |
| Testo | inchiostro | `#e6e3da` | testo e titoli |
| Testo secondario | grigio | `#a3a0b5` | sottotitoli, dati, puntini sparsi |
| Linee | linea | `#34286a` | bordi e separatori |
| Accento | accento | `#b58cff` | bottone pieno, link, etichette, puntini della striscia |
| Accento chiaro | accento-chiaro | `#cbb0ff` | bottone pieno al passaggio |
| Accento scuro | accento-scuro | `#8a63d9` | solo bordi delle card in evidenza |
| Testo su accento | su-accento | `#130b2a` | testo sul bottone pieno |
| «Claude» | claude | `#f08a5d` | solo la parola «Claude» nel titolo dell'hero |
| Errore bordo / testo | trappola | `#a0555c` / `#f09a94` | blocco «errore», avviso, segnaposto |

## Font
Tutti self-hosted con fontsource, niente Google Fonts a runtime.
| Famiglia | Ruolo | Come |
|---|---|---|
| Barlow Condensed 700 | titoli di pagina e di sezione e scritte dell'animazione in maiuscolo; titoli delle card, passi del metodo, numeri delle lezioni e titoli dentro il testo in minuscolo | — |
| JetBrains Mono Variable | menu, etichette e bottoni in maiuscolo spaziato; tag, prezzi, briciole e piede in minuscolo | — |
| Public Sans Variable | testo, descrizioni, indice delle lezioni | corpo 17.5px, interlinea 1.6–1.75 |

## Contrasti misurati (WCAG), ramo `direzione-segnale`
| Coppia | Rapporto | Esito |
|---|---|---|
| inchiostro su carta / su foglio | 14.76 / 13.45 | passa |
| grigio su carta / su foglio / su foglio-su | 7.44 / 6.78 / 6.17 | passa |
| accento su carta / su foglio / su foglio-su | 7.36 / 6.71 / 6.10 | passa |
| testo scuro su accento (bottone) | 7.36 | passa |
| testo scuro su accento-chiaro (bottone al passaggio) | 10.09 | passa |
| «Claude» arancio su carta | 7.66 | passa |
| testo errore su carta / su foglio | 8.80 / 8.02 | passa |
| inchiostro sul fondo del codice | 12.04 | passa |
| accento-scuro su carta / su foglio | 4.39 / 4.00 | solo bordi, mai testo piccolo |
| bordo linea su carta | 1.49 | decorativo, non è testo |

## Animazione della home (versione C, approvata il 7/12/2026)
Rifatta l'8/12/2026 sulle risposte di Simone e sul video in `refs/animazione-home/`. Una fascia a tutta larghezza fra l'hero e la striscia (340px, telefono 240px), con la scritta centrata sopra: puntini grigi sparsi e quattro idee di esempio si compongono con lo scroll in una finestra tutta a puntini (cornice, barra con tre quadratini, titolo, due righe, bottone). Non resta bloccata: avanza da quando la fascia è tutta visibile a quando il suo bordo alto arriva al 20% dello schermo, e torna indietro. Scritte: «Le tue idee sparse» e, dal 55%, «Il tuo progetto costruito da te». Con «riduci movimento» si vede subito la finestra finita; senza JS la fascia non si mostra. Canvas e GSAP ScrollTrigger in `src/components/Segnale.astro`.

## Proposte in prova (6 dic 2026, 20:40; tutte idee mie, superate dalla scelta del 7/12)
Prove fatte sul sito com'era con il verderame (home e «lezione zero», pc e telefono), solo con un foglio di stile sovrapposto: nel repo non è cambiato nulla.
- **A asciugato**: stessa palette e stessi font; via quadretti e striscia; l'accento resta solo su bottone e link; etichette e bordi diventano grigi. Rischio: meno carattere, perde la «parentela» con filoconduttore (la striscia e i quadretti sono la grammatica del fratello).
- **B quaderno (chiaro)**: carta `#f3f1ea`, foglio `#fbfaf6`, inchiostro `#1c201e`, verderame scurito `#16705e` (testo su carta 5.29, testo chiaro sul bottone 5.43, passano). Parere mio: per chi non programma il chiaro è meno «da programmatori» e si legge meglio per testi lunghi; contro: contraddice «solo scuro» e la direzione A scelta da Alberto.
- **C inchiostro blu**: sfondo `#0f1419`, accento giallo burro `#e6c65c` (11.1 su carta). Contro: esce dal verderame, quindi dal «fratello» di filoconduttore (che usa il rame); è la scelta più lontana da quello deciso.

## Direzione viola (idea di Simone, 7 dic 2026, 14:06; storia delle prove, scelta la SC)
Idea di Simone: il sito completa Claude, quindi viola/violetto come «complementare» dell'arancio di Claude; riferimento di gusto Spyro e Crash Bandicoot. Solo un riferimento di racconto: si prende l'idea del duo viola più arancio, mai i colori o i motivi dei giochi.
- Mio: sulla ruota RGB il corallo di Claude (`#D97757`, tinta 15°) ha per complementare un azzurro-ciano (195°); il viola (255-270°) non lo è. Il verderame di oggi (166°) ci sta più vicino. Il viola resta difendibile come racconto, non come regola di colore.
- Mio: nella storia di Crash l'arancio è stato scelto per eliminazione, perché il rosso sbavava sui vecchi televisori; per Spyro la fonte parla di un colore che non sparisse negli ambienti verdi.
- **V1 viola freddo**: neutri virati al viola (carta `#13121a`, foglio `#1a1823`, linea `#2f2c3b`, inchiostro `#e8e5ee`, grigio `#a7a3b3`), accento lavanda `#b9a3ff`, accento scuro `#8e77d6`, testo su accento `#120e1f`. Contrasti: testo 14.94, grigio 7.56, accento su carta 8.63, testo su accento 8.79, accento scuro su carta 5.10.
- **V2 viola + arancio a spot**: come V1, con arancio `#ff9a4d` solo su bottone pieno e striscia (testo `#1c1006`, 8.86). Mio: sono due accenti, quindi un'eccezione alla regola dell'accento unico, e l'arancio (tinta 26°) è vicinissimo a quello di Claude, quindi rischia di far sembrare il sito un pezzo di Claude invece del suo complemento.
- **V3 indaco saturo**: più notte (carta `#0e0b1a`, foglio `#161226`, linea `#2a2542`, inchiostro `#ece8f6`, grigio `#a9a3c0`), accento `#a98aff` (7.18 su carta), accento scuro `#7a5fe0` (4.20 su carta: va bene per i bordi, non per il testo piccolo), testo su accento `#0d0820` (7.24).

## Fonti
- `src/styles/global.css`, `src/config/sito.mjs`, `SPEC.md`, `CLAUDE.md`, `design/a-fratello.html`, `design/b-banco.html`, `refs/NOTES.md`.
- Sito online: https://sito-ai.ing-albertodimaria.workers.dev/it/ (6 dic 2026).
