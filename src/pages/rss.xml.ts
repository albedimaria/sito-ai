import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITO } from '../config/sito.mjs';
import { TESTI, url } from '../i18n';
import { lezioniDi, slugDi } from '../lib/contenuti';

/* Il feed delle lezioni del percorso, in italiano (ES ed EN non hanno ancora lezioni).
   In cima le più recenti per `aggiornato`; quelle senza data seguono, nell'ordine del percorso. */
export async function GET(context: APIContext) {
  const lezioni = (await lezioniDi('it')).filter((l) => !l.data.segnaposto);
  const conData = lezioni
    .filter((l) => l.data.aggiornato)
    .sort((a, b) => b.data.aggiornato!.getTime() - a.data.aggiornato!.getTime());
  const senzaData = lezioni.filter((l) => !l.data.aggiornato);
  return rss({
    title: SITO.nome,
    description: TESTI.it.home?.intro ?? SITO.nome,
    site: context.site!,
    items: [...conData, ...senzaData].map((l) => ({
      title: l.data.titolo,
      description: l.data.descrizione,
      pubDate: l.data.aggiornato,
      link: url.lezione('it', slugDi(l.id)),
    })),
    customData: '<language>it-it</language>',
  });
}
