/**
 * Blocchi con l'etichetta sul bordo (procedura, prove di fine, errore tipico).
 *
 * Nel markdown si scrivono come citazioni con un tipo, sulla sintassi degli avvisi
 * di GitHub, così il file resta leggibile anche fuori dal sito:
 *
 *   > [!procedura]
 *   > 1. Apri il terminale…
 *
 * Il plugin trasforma la citazione in <div class="blk blk-<tipo>"> e mette l'etichetta
 * in uno <span class="eyebrow"> che il CSS appoggia sul bordo. Un tipo sconosciuto
 * resta una citazione normale.
 *
 * Negli approfondimenti il testo sulla stessa riga del tipo, se c'è, sostituisce
 * l'etichetta, così il blocco dice a chi è rivolto:
 *
 *   > [!approfondimento] Con un piano a pagamento
 *   > Nella versione nuova dei progetti…
 */
const ETICHETTE = {
  procedura: 'procedura',
  verifica: 'le prove di fine',
  errore: 'errore tipico',
  nota: 'nota',
  approfondimento: 'approfondimento',
  esercizio: 'esercizio',
};

const RE = /^\[!([a-z]+)\][ \t]*/;

function trasforma(nodo) {
  if (nodo.type !== 'blockquote') return;
  const primo = nodo.children?.[0];
  const testo = primo?.type === 'paragraph' ? primo.children?.[0] : null;
  if (!testo || testo.type !== 'text') return;
  const m = testo.value.match(RE);
  if (!m || !(m[1] in ETICHETTE)) return;
  const tipo = m[1];

  let resto = testo.value.slice(m[0].length);
  let etichetta = ETICHETTE[tipo];
  if (tipo === 'approfondimento') {
    const fine = resto.indexOf('\n');
    const riga = (fine === -1 ? resto : resto.slice(0, fine)).trim();
    if (riga) {
      etichetta = riga;
      resto = fine === -1 ? '' : resto.slice(fine);
    }
  }
  testo.value = resto.replace(/^\n/, '');
  if (!testo.value) primo.children.shift();
  if (primo.children.length === 0) nodo.children.shift();

  nodo.data = { hName: 'div', hProperties: { className: ['blk', `blk-${tipo}`] } };
  nodo.children.unshift({
    type: 'paragraph',
    data: { hName: 'span', hProperties: { className: ['eyebrow'] } },
    children: [{ type: 'text', value: etichetta }],
  });
}

function visita(nodo) {
  trasforma(nodo);
  for (const figlio of nodo.children ?? []) visita(figlio);
}

export function blocchiLezione() {
  return (albero) => visita(albero);
}
