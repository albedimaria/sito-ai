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

export async function designDi(lang: Lingua) {
  const tutte = await getCollection('design', (d) => d.data.lingua === lang && d.data.stato === 'pubblicato');
  return tutte.sort((a, b) => a.data.ordine - b.data.ordine);
}

export async function lavoroDi(lang: Lingua) {
  const tutte = await getCollection('lavoro', (d) => d.data.lingua === lang && d.data.stato === 'pubblicato');
  return tutte.sort((a, b) => a.data.ordine - b.data.ordine);
}

export async function usiDi(lang: Lingua) {
  const tutte = await getCollection('usi', (d) => d.data.lingua === lang && d.data.stato === 'pubblicato');
  return tutte.sort((a, b) => a.data.ordine - b.data.ordine);
}

/** Le pagine della sezione «Skill che uso», in ordine. */
export async function skillDi(lang: Lingua) {
  const tutte = await getCollection('skill', (d) => d.data.lingua === lang && d.data.stato === 'pubblicato');
  return tutte.sort((a, b) => a.data.ordine - b.data.ordine);
}

export async function schedeDi(lang: Lingua) {
  const schede = await getCollection('schede', (s) => s.data.lingua === lang && s.data.stato === 'pubblicato');
  return schede.sort((a, b) => a.data.ordine - b.data.ordine);
}

/** "40 min" → 40; quello che non si legge come minuti non conta. */
export const minutiDi = (tempo?: string) => Number(/(\d+)\s*min/.exec(tempo ?? '')?.[1] ?? 0);

/** 360 → "6 h", 95 → "1 h 35 min", 40 → "40 min". */
export function durata(minuti: number) {
  if (minuti < 60) return `${minuti} min`;
  const ore = Math.floor(minuti / 60);
  const resto = minuti % 60;
  return resto ? `${ore} h ${resto} min` : `${ore} h`;
}

/** Il pacchetto della lingua, se esiste (ES ed EN arrivano dopo il lancio IT). */
export async function pacchettoDi(lang: Lingua) {
  const [p] = await getCollection('pacchetto', (p) => p.data.lingua === lang);
  return p;
}

/** Il punto delle migliaia anche a quattro cifre («1.200»): `it-IT` da solo lo mette da cinque. */
const migliaia = (n: number) => n.toLocaleString('it-IT', { useGrouping: 'always' });

/** Il prezzo come si legge sul sito: un numero diventa «€ 480», un segnaposto «€ —». */
export function prezzoLeggibile(prezzo: number | string, valuta: 'EUR' | 'USD') {
  const simbolo = valuta === 'EUR' ? '€' : '$';
  return typeof prezzo === 'number' ? `${simbolo} ${migliaia(prezzo)}` : `${simbolo} —`;
}

/** Una fascia di prezzo come si legge sul sito: «€ 900–1.200»; se i due estremi coincidono, uno solo. */
export function fasciaLeggibile(min: number | string, max: number | string, valuta: 'EUR' | 'USD') {
  if (typeof min !== 'number' || typeof max !== 'number' || min === max) return prezzoLeggibile(min, valuta);
  return `${prezzoLeggibile(min, valuta)}–${migliaia(max)}`;
}
