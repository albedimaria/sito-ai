/**
 * I nodi schema.org del sito, in un posto solo (stesso schema di filoconduttore).
 *
 * Regola: qui non si dichiara niente che la pagina non mostri. Gli URL sono assoluti e
 * partono da `site`, cioè da SITO.url: il dominio si cambia in src/config/sito.mjs.
 */
import { SITO } from '../config/sito.mjs';
import type { Lingua } from '../i18n';

const LINGUA_BCP47: Record<Lingua, string> = { it: 'it-IT', es: 'es-ES', en: 'en' };

export const assoluto = (percorso: string, sito: URL) => new URL(percorso, sito).href;

/** Alberto, l'autore: lo stesso nome del piede, con il link al suo sito. */
export const autore = () => ({
  '@type': 'Person',
  name: SITO.autore,
  url: SITO.portfolio,
});

/** Il sito, solo in home. La SearchAction punta alla pagina cerca della lingua, che legge ?q=. */
export function sitoWeb(lang: Lingua, sito: URL, descrizione?: string) {
  return {
    '@type': 'WebSite',
    name: SITO.nome,
    url: assoluto(`/${lang}/`, sito),
    inLanguage: LINGUA_BCP47[lang],
    publisher: autore(),
    ...(descrizione ? { description: descrizione } : {}),
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${assoluto(`/${lang}/cerca/`, sito)}?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

/** Le briciole: ogni voce ha il suo `item`, l'ultima compresa (Search Console lo pretende). */
export function briciole(voci: { nome: string; percorso: string }[], sito: URL) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: voci.map((v, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: v.nome,
      item: assoluto(v.percorso, sito),
    })),
  };
}

/** Una lezione: del percorso, di Design, di Ricerca lavoro o di Usi. */
export function lezione(dati: {
  nome: string;
  descrizione: string;
  percorso: string;
  sito: URL;
  lang: Lingua;
  argomento: string;
  tempo?: string;
  aggiornato?: Date;
}) {
  const { nome, descrizione, percorso, sito, lang, argomento, tempo, aggiornato } = dati;
  const minuti = Number(/(\d+)\s*min/.exec(tempo ?? '')?.[1] ?? 0);
  return {
    '@type': 'LearningResource',
    name: nome,
    description: descrizione,
    url: assoluto(percorso, sito),
    inLanguage: LINGUA_BCP47[lang],
    learningResourceType: 'Lezione',
    about: { '@type': 'Thing', name: argomento },
    author: autore(),
    isAccessibleForFree: true,
    ...(minuti ? { timeRequired: `PT${minuti}M` } : {}),
    ...(aggiornato ? { dateModified: aggiornato.toISOString().slice(0, 10) } : {}),
  };
}
