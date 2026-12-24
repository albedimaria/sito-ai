import { defineCollection } from 'astro:content';
import { GRUPPI_LAVORO } from './lib/gruppi';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
 * Ogni collezione vive in src/content/<collezione>/<lingua>/<slug>.md, quindi l'id di
 * un elemento è "<lingua>/<slug>" (es. "it/primo-progetto").
 *
 * Due campi comuni a tutte:
 *  - `stato`: solo `pubblicato` finisce sul sito;
 *  - `segnaposto`: true sugli esempi dello scheletro. Si vedono sul sito con un'etichetta,
 *    ma `npm run check:content` non li conta mai verso le soglie della SPEC.
 */
const lingua = z.enum(['it', 'es', 'en']);
const stato = z.enum(['bozza', 'pubblicato']).default('bozza');
const segnaposto = z.boolean().default(false);

/**
 * Una lezione del percorso. `gradino` dice su quale azione della scala sta: chiedere
 * (chat, progetti, artifact), affidare un compito (cartelle, permessi, attività
 * programmate), costruire (Claude Code). Nomi per azione, non per prodotto (SPEC, 24/11).
 */
const lezioni = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lezioni' }),
  schema: z.object({
    titolo: z.string().min(1),
    descrizione: z.string().min(1),
    lingua,
    gradino: z.enum(['chiedere', 'affidare', 'costruire']),
    /** Posizione nel percorso, unica per lingua: le lezioni si leggono in quest'ordine. */
    ordine: z.number().int().nonnegative(),
    /** La lezione zero: mostra in testa il percorso in breve, con lezioni e tempi per gradino. */
    panoramica: z.boolean().default(false),
    /** Le righe della scheda in testa alla lezione. */
    tempo: z.string().optional(),
    serve: z.string().optional(),
    stato,
    segnaposto,
    aggiornato: z.coerce.date().optional(),
  }),
});

/**
 * Un caso studio: il racconto di un progetto vero. `lezioni` sono gli id delle lezioni
 * che spiegano i suoi passaggi ("it/<slug>"); il gate controlla che esistano.
 */
const casi = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/casi' }),
  schema: z.object({
    titolo: z.string().min(1),
    descrizione: z.string().min(1),
    lingua,
    gradino: z.enum(['chiedere', 'affidare', 'costruire']).optional(),
    lezioni: z.array(z.string()).default([]),
    /** Gli id delle lezioni della sezione Design ("it/<slug>"), se il caso ne parla. */
    design: z.array(z.string()).default([]),
    /** La scheda per il cliente su albertodimaria.com, se c'è. */
    scheda: z.string().url().optional(),
    ordine: z.number().int().default(0),
    stato,
    segnaposto,
  }),
});

/**
 * Una scheda della sezione "Capire" (SPEC, 24/11/2026), per chi fa vibe coding e vuole
 * capire cosa ha costruito. Il corpo è la spiegazione.
 *  - `tipo`: `concetto` (API, database, deploy, segreti, git, token…) oppure
 *    `study-guide` (il metodo study guide applicato a un progetto);
 *  - `esercizi`: le domande in fondo alla scheda (le ex domande da colloquio);
 *  - `lezioniCollegate`: id "<lingua>/<slug>" di lezioni del percorso.
 * "Capire" resta fuori dal gate di lancio: `check:content` non conta le schede.
 */
const schede = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/schede' }),
  schema: z.object({
    titolo: z.string().min(1),
    descrizione: z.string().optional(),
    lingua,
    tipo: z.enum(['concetto', 'study-guide']),
    livello: z.enum(['base', 'avanzato']),
    esercizi: z.array(z.string().min(1)).optional(),
    lezioniCollegate: z.array(z.string()).optional(),
    ordine: z.number().int().default(0),
    stato,
    segnaposto,
  }),
});

/**
 * La pagina dell'offerta 1:1, un file per lingua (src/content/pacchetto/<lingua>.md).
 * Prezzi confermati il 07/12/2026 (SPEC, «Business»): si vende un risultato a prezzo fisso,
 * non ore. `avvio` ha listino e lancio; `progetto` ha un listino a fascia (`listinoMin`,
 * `listinoMax`) e nessun prezzo di lancio. `formato` è la riga che dice com'è fatta la formula.
 * I prezzi accettano una stringa solo perché una lingua nuova possa nascere con `TBD`: il gate
 * pretende numeri, lancio < listino, fascia ordinata e Progetto più caro dell'Avvio.
 */
const prezzo = z.union([z.number().positive(), z.string()]);
const pacchetto = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pacchetto' }),
  schema: z.object({
    titolo: z.string().min(1),
    descrizione: z.string().min(1),
    lingua,
    avvio: z.object({ formato: z.string().min(1), listino: prezzo, lancio: prezzo }),
    progetto: z.object({ formato: z.string().min(1), listinoMin: prezzo, listinoMax: prezzo }),
    /** La voce per aziende e team: senza cifra, si chiede un preventivo per mail (10/12/2026). */
    aziende: z.object({ titolo: z.string().min(1) }).optional(),
    valuta: z.enum(['EUR', 'USD']).default('EUR'),
    include: z.array(z.string()).default([]),
    segnaposto,
  }),
});

/**
 * Una lezione della sezione "Design" (SPEC, 05/12/2026): il metodo frontend di Alberto
 * per chi costruisce un sito o un'app con Claude Code e vuole evitare il look da AI.
 * Sezione a sé, con il suo ordine, fuori dai gradini e fuori dal gate di lancio.
 */
const design = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/design' }),
  schema: z.object({
    titolo: z.string().min(1),
    descrizione: z.string().min(1),
    lingua,
    ordine: z.number().int().positive(),
    tempo: z.string().optional(),
    serve: z.string().optional(),
    stato,
    segnaposto,
  }),
});

/**
 * Una lezione della sezione "Ricerca lavoro" (SPEC, 06/12/2026): leggere un annuncio, il CV,
 * la lettera e il colloquio, ognuna con la sua skill. Stessa forma di Design: sezione a sé,
 * con il suo ordine, fuori dai gradini e fuori dal gate di lancio.
 */
/* Le lezioni di Lavoro: `gruppo` dice in quale dei due blocchi sta la lezione (src/lib/gruppi.ts).
   Una lezione senza gruppo finisce in fondo all'indice, senza titolo. */
const lavoro = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lavoro' }),
  schema: z.object({
    titolo: z.string().min(1),
    descrizione: z.string().min(1),
    lingua,
    ordine: z.number().int().positive(),
    tempo: z.string().optional(),
    serve: z.string().optional(),
    gruppo: z.enum(GRUPPI_LAVORO).optional(),
    stato,
    segnaposto,
  }),
});

/**
 * Una lezione della sezione "Usi di ogni giorno" (SPEC, 07/12/2026): ricette con una skill,
 * utili ma fuori dalla scala del percorso (scrivere con il proprio stile, le domande prima
 * di decidere, imparare una cosa nuova). Stessa forma di Lavoro e Design: sezione a sé,
 * con il suo ordine, fuori dai gradini e fuori dal gate di lancio.
 */
const usi = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/usi' }),
  schema: z.object({
    titolo: z.string().min(1),
    descrizione: z.string().min(1),
    lingua,
    ordine: z.number().int().positive(),
    tempo: z.string().optional(),
    serve: z.string().optional(),
    stato,
    segnaposto,
  }),
});

/**
 * Una pagina della sezione «Skill che uso» (10/12/2026): le skill che Alberto usa nei suoi
 * progetti. Stesso schema di `usi`, più `gruppo`, che dice in quale momento del lavoro serve
 * e raggruppa l'indice. Una pagina può raccogliere due skill piccole: resta un file solo.
 * Sezione a sé, fuori dai gradini e fuori dal gate di lancio.
 */
export const GRUPPI_SKILL = ['prima di iniziare', 'mentre costruisci', 'prima di consegnare', 'la routine'] as const;
const skill = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/skill' }),
  schema: z.object({
    titolo: z.string().min(1),
    descrizione: z.string().min(1),
    lingua,
    ordine: z.number().int().positive(),
    tempo: z.string().optional(),
    serve: z.string().optional(),
    gruppo: z.enum(GRUPPI_SKILL).optional(),
    stato,
    segnaposto,
  }),
});


/**
 * Un corso a risultato (PERCORSI.md, SPEC approvata il 12/12/2026): un lavoro finito a
 * settimana, gratis per mail oppure con la revisione dei lavori e una diretta settimanale.
 *  - `settimane[].lezioni` e `settimane[].usi`: id "<lingua>/<slug>" delle pagine che spiegano
 *    il lavoro della settimana; il gate controlla che esistano e siano pubblicate;
 *  - `prezzo`: listino, prezzo di lancio e per quanti iscritti vale (`primi`);
 *  - `cohort`: la data d'inizio della cohort con revisione e i posti, un limite vero; per un corso
 *    a sere (`unita: sera`) anche la fine e l'ora delle dirette;
 *  - `gratis` e `revisione` sono le due strade: un corso ne ha almeno una (il gate lo controlla).
 *    Il gratuito non ha date: ognuno lo inizia quando si iscrive.
 *  - `unita`: come si chiamano le tappe in pagina, settimane (una mail a settimana) o sere (dirette);
 *  - `livello`: il gradino del catalogo (1, 2, 3), solo per i corsi a pagamento.
 */
const settimana = z.object({
  numero: z.number().int().nonnegative(),
  titolo: z.string().min(1),
  riga: z.string().min(1).optional(),
  lezioni: z.array(z.string()).default([]),
  usi: z.array(z.string()).default([]),
});
const corsi = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/corsi' }),
  schema: z.object({
    titolo: z.string().min(1),
    descrizione: z.string().min(1),
    lingua,
    ordine: z.number().int().default(0),
    livello: z.number().int().min(1).max(3).optional(),
    unita: z.enum(['settimana', 'sera']).default('settimana'),
    settimane: z.array(settimana).min(1),
    gratis: z.object({ titolo: z.string().min(1), testo: z.string().min(1), bottone: z.string().min(1) }).optional(),
    revisione: z.object({ titolo: z.string().min(1), testo: z.string().min(1).optional(), bottone: z.string().min(1) }).optional(),
    prezzo: z.object({ listino: prezzo, lancio: prezzo, primi: z.number().int().positive() }).optional(),
    valuta: z.enum(['EUR', 'USD']).default('EUR'),
    cohort: z
      .object({ inizio: z.coerce.date(), fine: z.coerce.date().optional(), ora: z.string().optional(), posti: z.number().int().positive() })
      .optional(),
    stato,
    segnaposto,
  }),
});

export const collections = { lezioni, casi, schede, pacchetto, design, lavoro, usi, skill, corsi };
