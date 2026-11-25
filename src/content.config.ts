import { defineCollection } from 'astro:content';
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
    ordine: z.number().int().positive(),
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
 * La pagina del pacchetto 1:1, un file per lingua (src/content/pacchetto/<lingua>.md).
 * `prezzo` accetta anche una stringa solo perché il segnaposto possa esistere: il gate
 * pretende un numero, e finché c'è `TBD` fallisce.
 */
const prezzo = z.union([z.number().positive(), z.string()]);
const pacchetto = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pacchetto' }),
  schema: z.object({
    titolo: z.string().min(1),
    descrizione: z.string().min(1),
    lingua,
    prezzo,
    prezzoProva: prezzo,
    valuta: z.enum(['EUR', 'USD']).default('EUR'),
    include: z.array(z.string()).default([]),
    /** Il link allo strumento di prenotazione (Cal.com o simile), da decidere. */
    prenotazione: z.string().optional(),
    segnaposto,
  }),
});

export const collections = { lezioni, casi, schede, pacchetto };
