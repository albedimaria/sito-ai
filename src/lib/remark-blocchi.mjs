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
 */
const ETICHETTE = {
  procedura: 'procedura',
  verifica: 'le prove di fine',
  errore: 'errore tipico',
  nota: 'nota',
};

const RE = /^\[!([a-z]+)\]\s*/;

function trasforma(nodo) {
  if (nodo.type !== 'blockquote') return;
  const primo = nodo.children?.[0];
  const testo = primo?.type === 'paragraph' ? primo.children?.[0] : null;
  if (!testo || testo.type !== 'text') return;
  const m = testo.value.match(RE);
  if (!m || !(m[1] in ETICHETTE)) return;
  const tipo = m[1];

  testo.value = testo.value.slice(m[0].length).replace(/^\n/, '');
  if (!testo.value) primo.children.shift();
  if (primo.children.length === 0) nodo.children.shift();

  nodo.data = { hName: 'div', hProperties: { className: ['blk', `blk-${tipo}`] } };
  nodo.children.unshift({
    type: 'paragraph',
    data: { hName: 'span', hProperties: { className: ['eyebrow'] } },
    children: [{ type: 'text', value: ETICHETTE[tipo] }],
  });
}

function visita(nodo) {
  trasforma(nodo);
  for (const figlio of nodo.children ?? []) visita(figlio);
}

export function blocchiLezione() {
  return (albero) => visita(albero);
}
