# Production Readiness — sito-ai (Shannon)
_Audit: 2026-12-10 · Tipo: sito statico (Astro su Cloudflare Workers, asset statici, nessun backend)_

## Scorecard
**5/10 coperti** · ⚠️ 4 parziali · ✗ 1 mancante · 6 N/A

| # | Layer | Stato | Evidenza / Buco |
|---|-------|:----:|-----------------|
| 1 | Frontend | ✓ | Astro 7 + Tailwind 4, 81 pagine, build verde (`npm run build`) |
| 2 | APIs & Backend | N/A | nessun endpoint: prenotazione su Cal.com (`src/config/sito.mjs:21`), contatto via mailto |
| 3 | Database & Storage | N/A | contenuti in markdown (`src/content/`), versionati in git |
| 4 | Auth & Permissions | N/A | nessuna area riservata |
| 5 | Hosting & Deployment | ⚠️ | config-as-code (`wrangler.jsonc`), ma il deploy gira dalla macchina di Alberto (`package.json` `deploy`). **Al lancio**: `SITO_PUBBLICO` è letto a build time e la build è locale, quindi ogni `npm run deploy` lanciato senza la variabile rimette il `noindex` sul sito pubblico. Fix: al lancio un `.env.production` con `SITO_PUBBLICO=true` committato (o uno script `deploy:pubblico`), e `check:noindex` invertito in un check «nessun noindex». |
| 6 | Cloud & Compute | ✓ | asset statici sull'edge di Cloudflare, nessun cold start; 404 con `not_found_handling` (`wrangler.jsonc:9`) |
| 7 | CI/CD | ✗ | nessun `.github/workflows`: build, `check:content`, `check:noindex` e `npm test` girano solo a mano. Fix: workflow su push/PR che li esegue (il deploy può restare manuale). |
| 8 | Security | ⚠️ | ✓ nessun segreto nel repo (`.gitignore:9-13`, grep pulito). ⚠️ `npm audit`: 6 moderate (astro, css-what, postcss-selector-parser), solo a build time; `npm audit fix` senza `--force` le chiude quasi tutte. ⚠️ nessuna CSP (header base aggiunti in `public/_headers`). |
| 9 | Rate Limiting | N/A | nessun endpoint con costo; Cloudflare assorbe il traffico statico |
| 10 | Caching & CDN | ✓ | CDN Cloudflare; fino a oggi gli asset con hash erano serviti con `max-age=0`, ora `public/_headers` li mette in cache per un anno (`immutable`) |
| 11 | Load Balancing & Scaling | N/A | statico su CDN: scala senza interventi; il collo è solo Pagefind lato client |
| 12 | Observability | ⚠️ | nessuna analytics e nessun error tracking: al lancio non si sa chi arriva, da dove, né se una pagina dà errori JS (la home ha l'animazione `Segnale`). Fix: Cloudflare Web Analytics (senza cookie, niente banner) dal dashboard. |
| 13 | Availability & Recovery | ✓ | statico, sorgente in git, rollback con `npx wrangler rollback`; redirect 301 delle pagine spostate (`public/_redirects`) |
| 14 | Tests | ✓ | `npm test` (14 test sul gate), `check:content`, `check:noindex` |
| 15 | Config & Secrets | ⚠️ | config in un punto (`src/config/sito.mjs`), ma `SITO.url` è ancora `https://example.com`: canonical, sitemap, robots, og:image e JSON-LD puntano a quel dominio finché non si cambia. Bloccante per il lancio. |
| 16 | Docs / Runbook | ⚠️ | `README.md` spiega comandi e struttura, ma dice ancora che nome e dominio sono da scegliere e non ha la procedura di lancio (dominio, `SITO.url`, `SITO_PUBBLICO`, Search Console, sitemap). |

## I 2 buchi da chiudere stavolta
1. **Lancio: dominio e indicizzazione (5 + 15)** — se `SITO.url` resta `example.com` il sito va online con canonical e sitemap su un altro dominio; se `SITO_PUBBLICO` non è persistente, il primo deploy dopo il lancio lo toglie da Google. Fix: dominio in `SITO.url`, `.env.production` al lancio, check invertito.
2. **CI (7)** — oggi i gate dipendono dal ricordarsi di lanciarli; più chat lavorano sullo stesso repo. Fix: un workflow GitHub Actions con `npm ci`, build, i due check e `npm test`.

## N/A (motivati)
- APIs, Database, Auth: sito statico, nessuna logica server.
- Rate Limiting: nessun endpoint con costo.
- Load Balancing: CDN Cloudflare; scala da solo.
