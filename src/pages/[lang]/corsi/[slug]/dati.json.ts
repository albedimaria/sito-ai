/*
 * I dati di un corso per il Worker delle mail (worker/index.mjs): le settimane con titolo,
 * riga e le pagine collegate, già con titolo e indirizzo. Così le mail leggono lo stesso
 * contenuto della pagina, e una lezione rinominata cambia anche nelle mail.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LINGUE, url, type Lingua } from '../../../../i18n';
import { corsiDi, slugDi } from '../../../../lib/contenuti';

export async function getStaticPaths() {
  const paths = [];
  for (const lang of LINGUE) for (const corso of (await corsiDi(lang)).filter((c) => c.data.gratis)) paths.push({ params: { lang, slug: slugDi(corso.id) }, props: { corso } });
  return paths;
}

export const GET: APIRoute = async ({ params, props }) => {
  const lang = params.lang as Lingua;
  const { corso } = props as { corso: Awaited<ReturnType<typeof corsiDi>>[number] };
  const lezioni = await getCollection('lezioni', (l) => l.data.stato === 'pubblicato');
  const usi = await getCollection('usi', (u) => u.data.stato === 'pubblicato');
  const d = corso.data;
  const dati = {
    slug: slugDi(corso.id),
    lingua: lang,
    titolo: d.titolo,
    url: url.corso(lang, slugDi(corso.id)),
    settimane: d.settimane.map((s) => ({
      numero: s.numero,
      titolo: s.titolo,
      riga: s.riga,
      pagine: [
        ...s.lezioni.flatMap((id) => lezioni.filter((l) => l.id === id).map((l) => ({ titolo: l.data.titolo, url: url.lezione(lang, slugDi(id)) }))),
        ...s.usi.flatMap((id) => usi.filter((u) => u.id === id).map((u) => ({ titolo: u.data.titolo, url: url.lezioneUsi(lang, slugDi(id)) }))),
      ],
    })),
  };
  return new Response(JSON.stringify(dati), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
