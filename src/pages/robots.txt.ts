import type { APIRoute } from 'astro';

/* Generato a build time: l'indirizzo della sitemap viene da `site`, cioè da SITO.url,
   così il dominio si cambia in un punto solo (src/config/sito.mjs). */
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
