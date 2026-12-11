// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { blocchiLezione } from './src/lib/remark-blocchi.mjs';
import { SITO } from './src/config/sito.mjs';

export default defineConfig({
  // Il dominio non c'è ancora: SITO.url resta un segnaposto finché Alberto non sceglie il nome.
  site: SITO.url,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Fuori dalla sitemap: la radice (rimanda a /it/), la ricerca e la 404.
      filter: (page) => {
        const percorso = new URL(page).pathname;
        return percorso !== '/' && !/^\/(?:it|es|en)\/cerca\/$/.test(percorso) && !percorso.startsWith('/404');
      },
      i18n: { defaultLocale: 'it', locales: { it: 'it', es: 'es', en: 'en' } },
    }),
  ],
  i18n: {
    locales: ['it', 'es', 'en'],
    defaultLocale: 'it',
    // Ogni lingua ha il suo prefisso, IT compreso: /it/, /es/, /en/.
    // La radice / la gestisce src/pages/index.astro (rimanda a /it/).
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  markdown: {
    remarkPlugins: [blocchiLezione],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
