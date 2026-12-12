# sito-ai ([nome])

Sito che insegna a chi non programma a costruire con Claude (gradini per azione: chiedere, affidare, costruire), con la sezione "Capire" per chi vuole capire cosa ha costruito, e porta al pacchetto 1:1 di Alberto. Decisioni in `SPEC.md`, direzione estetica A in `design/a-fratello.html`. Astro 7, Tailwind 4, Pagefind, Cloudflare Pages.

## Comandi del pass bar
- `npm run build`: build Astro e indice Pagefind, deve uscire 0.
- `npm run check:content`: gate dei contenuti della SPEC. Oggi fallisce, ed è giusto: passa solo con ≥6 lezioni IT (≥2 per gradino), ≥2 casi con link a lezioni esistenti e un prezzo numerico. "Capire" è fuori dal gate. I file con `segnaposto: true` non contano.
- `npm run check:noindex` (dopo la build): ogni pagina del `dist/` ha il `noindex`. Si toglie solo al lancio, con `pubblico: true` in `src/config/sito.mjs` (committato); da lì il check controlla che il `noindex` non ci sia.
- `npm run check:links` (dopo la build): ogni link interno del `dist/` esiste e nessuno punta più a `/percorso/`.
- `npm test`: i test del gate dei contenuti, della pagina dei corsi nel `dist/` e della logica del Worker.

## Dove sta cosa
- Il nome del sito è solo in `src/config/sito.mjs` (`SITO.nome`, oggi `[nome]`).
- Contenuti in `src/content/<collezione>/<lingua>/`: `lezioni` (campo `gradino`: `chiedere` | `affidare` | `costruire`), `casi` (campo `lezioni` con id `it/<slug>`), `schede` (sezione Capire, campi `tipo` e `livello`), `pacchetto/<lingua>.md` (campo `prezzo`).
- Blocchi delle lezioni: `> [!procedura]`, `> [!verifica]` (con `- [ ]`), `> [!errore]` (vedi `src/lib/remark-blocchi.mjs`).
- Corsi a risultato (`PERCORSI.md`): contenuti in `src/content/corsi/<lingua>/`, pagine in `/<lingua>/corsi/`; moduli e mail nel Worker `worker/` con D1 (`migrations/`) e Resend. In locale: `.dev.vars` con `MAIL_DEV=1`, poi `npx wrangler@4 dev`.
- Testi dell'interfaccia in `src/i18n/index.ts`. Si popola solo IT; ES ed EN hanno le route.

## Regole
- **Nessun nome di studente**, mai, né nel codice né nei contenuti né nei commit. Il repo nasce pulito apposta: niente da `D:\Projects\filoconduttore` oltre allo scheletro, e mai la sua history.
- **Il copy è la voce di Alberto**: niente frasi inventate e presentate come sue. Quello che manca resta segnaposto, marcato come tale.
- Stile, anche per i segnaposto: titoli di una frase sola, periodi legati; niente frasi corte staccate, niente titolo più slogan, niente code dopo la virgola, niente antitesi «non X, ma Y», niente «davvero». Meglio poco testo neutro che testo a effetto.
- Non toccare `SPEC.md`, `design/`, `refs/`.
- Merge su main e deploy in produzione senza chiedere, se build, check:content, check:noindex e test sono verdi (Alberto, 08/12/2026: «non chiedermelo ogni volta»). Mai force push, segreti o dati di studenti.
