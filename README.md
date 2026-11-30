# sito-ai

Un sito in italiano (poi spagnolo e inglese) che insegna a chi non programma a lavorare con Claude seguendo un metodo: chiedere, affidare un compito, costruire. Ogni lezione dà una skill da scaricare. Nome e dominio sono ancora da scegliere.

- **Stack**: Astro 7, Tailwind 4, content collections, Pagefind, Cloudflare Workers (asset statici).
- **Anteprima**: https://sito-ai.ing-albertodimaria.workers.dev, con noindex. Si pubblica con `npm run deploy`.
- **Contenuti**: `src/content/` (lezioni, casi studio, schede «Capire»), un file markdown per elemento.
- **Skill**: `skills/<nome>/SKILL.md`. La build crea `/scarica/<nome>.zip` per claude.ai e `/scarica/<nome>/SKILL.md` per Claude Code (`tools/zip-skills.mjs`, senza dipendenze).
- **Decisioni e pass bar**: `SPEC.md`.

## Comandi

```sh
npm install
npm run dev             # sviluppo
npm run build           # zip delle skill, build Astro, indice Pagefind
npm test                # test dei gate
npm run check:content   # gate dei contenuti: fallisce se manca un requisito, e con zero elementi
npm run check:noindex   # noindex su ogni pagina finché non si lancia
```

Il gate dei contenuti fallisce apposta quando non trova niente da contare: un controllo che trova zero elementi e dà verde è un controllo rotto.

Non affiliato ad Anthropic.
