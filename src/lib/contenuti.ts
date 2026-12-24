import { getCollection } from 'astro:content';
import { GRADINI, type Gradino, type Lingua } from '../i18n';
import { GRUPPI_LAVORO } from './gruppi';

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

/** Le lezioni di Lavoro divise nei loro gruppi, nell'ordine di `GRUPPI_LAVORO`; quelle senza
 *  gruppo in fondo, con `nome` nullo. I gruppi vuoti non ci sono. Dentro ogni gruppo il numero
 *  della lezione è la sua posizione, da 1: `ordine` serve solo a metterle in fila. */
export async function lavoroPerGruppo(lang: Lingua) {
  const tutte = await lavoroDi(lang);
  return [
    ...GRUPPI_LAVORO.map((g) => ({ nome: g as string | null, lezioni: tutte.filter((l) => l.data.gruppo === g) })),
    { nome: null, lezioni: tutte.filter((l) => !l.data.gruppo) },
  ].filter((g) => g.lezioni.length > 0);
}

/** L'ancora di un gruppo nell'indice: «Trovare clienti da freelance» diventa `trovare-clienti-da-freelance`. */
export const ancoraDi = (nome: string) => nome.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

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

/** I corsi a risultato pubblicati (PERCORSI.md), in ordine. */
export async function corsiDi(lang: Lingua) {
  const tutti = await getCollection('corsi', (c) => c.data.lingua === lang && c.data.stato === 'pubblicato');
  return tutti.sort((a, b) => a.data.ordine - b.data.ordine);
}

/** «lunedì 1 febbraio»: la data d'inizio di una cohort come si legge sul sito. */
export const dataCohort = (data: Date, locale = 'it-IT') =>
  data.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Rome' });

/** Sostituisce {chiave} in un testo d'interfaccia. */
export const riempi = (testo: string, valori: Record<string, string | number>) =>
  testo.replace(/\{(\w+)\}/g, (_, k) => String(valori[k] ?? `{${k}}`));
