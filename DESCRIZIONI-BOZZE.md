# Description mancanti: bozze da approvare

25 pagine escono senza `<meta name="description">` (la 404 è esclusa). Sono bozze: dove possibile
riprendono frasi che sono già sulla pagina. Nessuna è pubblicata. Dopo l'approvazione di Alberto
vanno in `src/i18n/index.ts` (un campo `descrizione` per sezione e lingua) e si passano a `<Base>`.

Lunghezza indicativa: 120-160 caratteri.

**Da decidere prima:** le home e le sezioni ES ed EN oggi mostrano solo «in preparazione».
Una description che descrive contenuti assenti promette più di quello che c'è: l'alternativa è
tenerle in `noindex` (e fuori dalla sitemap) finché non hanno contenuti.

## IT (7)

| Pagina | Bozza |
|---|---|
| `/it/percorso/` | Le lezioni del percorso divise in tre gradini, chiedere, affidare un compito e costruire, con il tempo di ciascuna e quello che serve per seguirla. |
| `/it/casi/` | Progetti realizzati con Claude e raccontati passo per passo, con gli errori incontrati e i collegamenti alle lezioni che ne spiegano i passaggi. |
| `/it/capire/` | Schede per capire cosa hai costruito con Claude, dalle API ai database fino alla pubblicazione e ai segreti, con gli esercizi in fondo a ciascuna. |
| `/it/design/` | Il metodo che uso sui miei siti per costruire con Claude Code un sito che non sembri fatto da Claude, dalle reference ai controlli prima di pubblicare. |
| `/it/lavoro/` | Il metodo che uso per le mie candidature con Claude, dalla lettura dell'annuncio al CV, alla lettera e al colloquio, con una skill per ciascun passo. |
| `/it/usi/` | Quattro usi di Claude con la loro skill per fare una presentazione da zero, scrivere con il tuo stile, prepararti a una decisione e studiare una cosa nuova. |
| `/it/cerca/` | Cerca fra le lezioni, i casi studio e le schede del sito. |

## ES (9)

| Pagina | Bozza |
|---|---|
| `/es/` | Un recorrido para quien no tiene bases y para quien Claude todavía es un misterio, desde cómo escribirle bien hasta automatizar las tareas que hoy haces a mano. |
| `/es/percorso/` | Las lecciones del recorrido en tres escalones, preguntar, encargar una tarea y construir, con el tiempo de cada una y lo que necesitas para seguirla. |
| `/es/casi/` | Proyectos realizados con Claude y contados paso a paso, con los errores encontrados y los enlaces a las lecciones que explican cada parte. |
| `/es/capire/` | Fichas para entender lo que has construido con Claude, desde las API y las bases de datos hasta la publicación y los secretos, con ejercicios al final. |
| `/es/design/` | El método que uso en mis sitios para construir con Claude Code un sitio que no parezca hecho por Claude, desde las referencias hasta los controles finales. |
| `/es/lavoro/` | El método que uso para mis candidaturas con Claude, desde la lectura de la oferta hasta el CV, la carta y la entrevista, con una skill para cada paso. |
| `/es/usi/` | Cuatro usos de Claude con su skill para hacer una presentación desde cero, escribir con tu estilo, prepararte para una decisión y estudiar algo nuevo. |
| `/es/lavoriamo-insieme/` | Formo a empresarios y profesionales en el uso de Claude en su trabajo, para que puedan automatizar las tareas repetitivas y ahorrar tiempo y dinero. |
| `/es/cerca/` | Busca entre las lecciones, los casos y las fichas del sitio. |

## EN (9)

| Pagina | Bozza |
|---|---|
| `/en/` | A path for people with no background who still find Claude a mystery, from writing to it the right way to automating the tasks you do by hand today. |
| `/en/percorso/` | The lessons of the path in three steps, asking, delegating a task and building, with the time each one takes and what you need to follow it. |
| `/en/casi/` | Projects built with Claude and told step by step, with the mistakes along the way and links to the lessons that explain each part. |
| `/en/capire/` | Sheets to understand what you built with Claude, from APIs and databases to deployment and secrets, with exercises at the end of each one. |
| `/en/design/` | The method I use on my own sites to build with Claude Code a site that does not look made by Claude, from references to the checks before publishing. |
| `/en/lavoro/` | The method I use for my job applications with Claude, from reading the posting to the CV, the cover letter and the interview, with a skill for each step. |
| `/en/usi/` | Four uses of Claude with their skill, to make a presentation from scratch, write in your own style, prepare for a decision and learn something new. |
| `/en/lavoriamo-insieme/` | I train business owners and professionals to use Claude in their work, so they can automate repetitive tasks and save time and money. |
| `/en/cerca/` | Search the lessons, case studies and sheets on the site. |

## Titoli sopra i 60 caratteri (copy, da accorciare a mano)

Il conteggio comprende « · Shannon» (10 caratteri). Google taglia intorno ai 60.

| Car. | Pagina | Titolo |
|---|---|---|
| 67 | `/it/percorso/connettori/` | Collegare Claude alla posta, al calendario e ai documenti |
| 67 | `/it/percorso/cowork-e-chrome/` | Affidare un compito intero, con Cowork e Claude in Chrome |
| 65 | `/it/percorso/skill-e-connettori-trovati-online/` | Skill e connettori trovati online, prima di installarli |
| 62 | `/it/percorso/domande-di-produzione/` | Prima di dire che è pronto, le domande di produzione |
| 61 | `/it/lavoro/colloquio/` | Prepararsi al colloquio, anche alla parte difficile |

Nota a margine: gli indici di sezione hanno come titolo l'etichetta del menu in minuscolo
(«percorso · Shannon», «usi · Shannon»). Per la ricerca conviene un titolo descrittivo, per esempio
il titolo che la pagina mostra già («I gradini del percorso», «Usi di ogni giorno»).
