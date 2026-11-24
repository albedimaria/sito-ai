// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { blocchiLezione } from './src/lib/remark-blocchi.mjs';
import { SITO } from './src/config/sito.mjs';

export default defineConfig({
  // Il dominio non c'è ancora: SITO.url resta un segnaposto finché Alberto non sceglie il nome.
  site: SITO.url,
  trailingSlash: 'always',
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
