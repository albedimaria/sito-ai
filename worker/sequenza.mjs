/**
 * La logica pura del Worker dei corsi, senza I/O, così si prova con `node --test`.
 * La sequenza: la settimana 0 parte alla conferma, la settimana k a confermato + 7k giorni.
 */
export const GIORNO = 24 * 60 * 60 * 1000;
export const SETTIMANA = 7 * GIORNO;

/** L'indice della mail da mandare ora, o null se non è il momento o la sequenza è finita. */
export function mailDovuta({ confermato, inviate, totale, ora }) {
  if (!confermato || inviate >= totale) return null;
  const quando = new Date(confermato).getTime() + inviate * SETTIMANA;
  return ora.getTime() >= quando ? inviate : null;
}

/** Un'iscrizione non confermata scade dopo sette giorni (informativa sulla privacy). */
export const scaduta = (creato, ora) => ora.getTime() - new Date(creato).getTime() > 7 * GIORNO;

/** Una conferma si rimanda solo se l'ultima ha più di dieci minuti. */
export const puoiRimandare = (creato, ora) => ora.getTime() - new Date(creato).getTime() > 10 * 60 * 1000;

export const mailValida = (s) => typeof s === 'string' && s.length <= 254 && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(s);
export const slugValido = (s) => typeof s === 'string' && /^[a-z0-9-]{1,80}$/.test(s);
export const LINGUE = ['it', 'es', 'en'];
export const linguaValida = (s) => LINGUE.includes(s);

/** Un token per i link di conferma e disiscrizione: 32 caratteri esadecimali casuali. */
export function nuovoToken() {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  return [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
}

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
