import { getCollection } from 'astro:content';
import { GRADINI, type Gradino, type Lingua } from '../i18n';

/** "it/primo-progetto" → "primo-progetto": lo slug nell'URL, senza la lingua. */
export const slugDi = (id: string) => id.split('/').slice(1).join('/');

/* Sul sito va solo quello che è `pubblicato`. I segnaposto pubblicati si vedono, con
   la loro etichetta, ma il gate dei contenuti non li conta. */

export async function lezioniDi(lang: Lingua) {
  const tutte = await getCollection('lezioni', (l) => l.data.lingua === lang && l.data.stato === 'pubblicato');
  return tutte.sort((a, b) => a.data.ordine - b.data.ordine);
}

export async function lezioniPerGradino(lang: Lingua) {
  const lezioni = await lezioniDi(lang);
  return Object.fromEntries(GRADINI.map((g) => [g, lezioni.filter((l) => l.data.gradino === g)])) as Record<
    Gradino,
    typeof lezioni
  >;
}

export async function casiDi(lang: Lingua) {
  const casi = await getCollection('casi', (c) => c.data.lingua === lang && c.data.stato === 'pubblicato');
  return casi.sort((a, b) => a.data.ordine - b.data.ordine);
}

export async function schedeDi(lang: Lingua) {
  const schede = await getCollection('schede', (s) => s.data.lingua === lang && s.data.stato === 'pubblicato');
  return schede.sort((a, b) => a.data.ordine - b.data.ordine);
}

/** Il pacchetto della lingua, se esiste (ES ed EN arrivano dopo il lancio IT). */
export async function pacchettoDi(lang: Lingua) {
  const [p] = await getCollection('pacchetto', (p) => p.data.lingua === lang);
  return p;
}

/**
 * Ore e totali del pacchetto, calcolati dai campi del frontmatter. Se un prezzo è ancora
 * un segnaposto (stringa) il totale resta stringa e `prezzoLeggibile` lo mostra «€ —».
 */
export function totaliPacchetto(d: {
  prezzoOraListino: number | string;
  prezzoOraLancio: number | string;
  sessioni: number;
  minutiSessione: number;
}) {
  const ore = (d.sessioni * d.minutiSessione) / 60;
  const per = (x: number | string) => (typeof x === 'number' ? Math.round(x * ore) : x);
  return { ore, listino: per(d.prezzoOraListino), lancio: per(d.prezzoOraLancio) };
}

/** Il prezzo come si legge sul sito: un numero diventa «€ 480», un segnaposto «€ —». */
export function prezzoLeggibile(prezzo: number | string, valuta: 'EUR' | 'USD') {
  const simbolo = valuta === 'EUR' ? '€' : '$';
  return typeof prezzo === 'number' ? `${simbolo} ${prezzo.toLocaleString('it-IT')}` : `${simbolo} —`;
}
