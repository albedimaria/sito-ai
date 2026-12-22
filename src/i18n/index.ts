/**
 * Testi dell'interfaccia per lingua.
 *
 * SEGNAPOSTO: i testi lunghi della home (hero, gradini, metodo) vengono dal mock della
 * direzione A e vanno riscritti da Alberto, con la sua voce, prima del lancio.
 * Le etichette brevi (menu, piede) possono restare.
 *
 * Si popola solo IT. ES ed EN hanno le route e le etichette di base, e una riga
 * neutra che dice che quella versione è in preparazione.
 */

export const LINGUE = ['it', 'es', 'en'] as const;
export type Lingua = (typeof LINGUE)[number];

export const GRADINI = ['chiedere', 'affidare', 'costruire'] as const;
export type Gradino = (typeof GRADINI)[number];

/**
 * L'etichetta visibile del gradino. I gradini si chiamano per azione, non per prodotto:
 * dal 16/09/2026 chat e Cowork sono un solo Claude, i nomi dei prodotti cambiano e le
 * azioni restano (SPEC, 24/11/2026). Per ora solo IT: ES ed EN non hanno lezioni.
 */
export const NOME_GRADINO: Record<Gradino, string> = {
  chiedere: 'Chiedere',
  affidare: 'Affidare un compito',
  costruire: 'Costruire',
};

type Testi = {
  locale: string;
  menu: { percorso: string; corsi: string; casi: string; capire: string; design: string; lavoro: string; usi: string; skill: string; insieme: string; apri: string };
  cerca: { segnaposto: string; titolo: string; nessuno: string };
  inPreparazione: string;
  piede: { sezioni: string; indipendente: string };
  gradino: string;
  lezioni: string;
  /** Singolare, per «1 lezione». */
  unaLezione: string;
  precedente: string;
  successiva: string;
  segnaposto: string;
  home?: {
    titolo: string;
    titoloAccento: string;
    intro: string;
    inizia: string;
    porta: string;
    marquee: string[];
    /** L'animazione a scroll della home: le due scritte e le idee di esempio (testi di prova, generici). */
    segnale: { prima: string; dopo: string; idee: string[] };
    /** Il timbro sulla scheda da catalogo dell'hero (Simone, 10/12/2026). */
    timbro?: string;
    /** L'etichetta sopra l'accesso diretto alle pagine più usate, in home. */
    rapide?: string;
    /** La sezione introduttiva sotto l'hero: un paragrafo per voce. */
    percorso: { eyebrow: string; titolo: string; testo: string };
    descrizioniGradini: Record<Gradino, string>;
    metodo: { eyebrow: string; titolo: string; testo: string; passi: { titolo: string; testo: string }[] };
    casi: { eyebrow: string; titolo: string; testo: string };
  };
  offerta?: {
    eyebrow: string;
    avvio: string;
    progetto: string;
    prenota: string;
    /** Sta sotto il prezzo dell'Avvio, l'unica formula con il prezzo di lancio. */
    lancio: string;
    listino: string;
    alternativa: string;
    preventivo: string;
    /** Il pulsante della voce per aziende e team: apre la mail di contatto. */
    chiediPreventivo: string;
  };
  lezione?: { tempo: string; serve: string; prima: string; percorso: string; lezione: string };
  /**
   * I testi d'interfaccia dei corsi a risultato (PERCORSI.md). Il copy del corso sta nel suo file;
   * qui ci sono le etichette e i messaggi dei moduli. `primi` e `riga` hanno {n}, {posti} e {data}.
   */
  corsi?: {
    titolo: string;
    settimana: string;
    sera: string;
    /** Plurali, per «5 settimane» e «5 sere». */
    settimane: string;
    sere: string;
    livello: string;
    rigaSere: string;
    lezioni: string;
    primi: string;
    riga: string;
    mail: string;
    nome: string;
    privacy: string;
    privacyLink: string;
    scala: string;
    esito: Record<'inviata' | 'confermata' | 'disiscritto' | 'riserva' | 'errore', string>;
    /** Le pagine con il bottone a cui portano i link delle mail (conferma e disiscrizione). */
    conferma: { testo: string; bottone: string };
    disiscrizione: { testo: string; bottone: string };
    torna: string;
  };
  /** L'intestazione della sezione Design. */
  design?: { titolo: string; testo: string };
  /** L'intestazione della sezione Ricerca lavoro. */
  lavoro?: { titolo: string; testo: string };
  /** L'intestazione della sezione Usi di ogni giorno. */
  usi?: { titolo: string; testo: string };
  /** L'intestazione della sezione Skill che uso. */
  skill?: { titolo: string; testo: string };
  caso?: { lezioniCollegate: string; scheda: string };
  capire?: {
    titolo: string;
    tipi: Record<'concetto' | 'study-guide', string>;
    livelli: Record<'base' | 'avanzato', string>;
    esercizi: string;
    lezioniCollegate: string;
  };
};

export const TESTI: Record<Lingua, Testi> = {
  it: {
    locale: 'it_IT',
    menu: { percorso: 'lezioni', corsi: 'corsi', casi: 'casi studio', capire: 'capire', design: 'design', lavoro: 'lavoro', usi: 'usi', skill: 'skill che uso', insieme: 'lavoriamo insieme', apri: 'menu' },
    cerca: { segnaposto: 'cerca una lezione…', titolo: 'Cerca nel sito', nessuno: 'Nessun risultato per «[SEARCH_TERM]»' },
    inPreparazione: 'Questa sezione è in preparazione.',
    piede: { sezioni: 'sezioni', indipendente: 'sito indipendente, non affiliato ad Anthropic' },
    gradino: 'gradino',
    lezioni: 'lezioni',
    unaLezione: 'lezione',
    precedente: 'precedente',
    successiva: 'successiva',
    segnaposto: 'contenuto segnaposto',
    home: {
      titolo: 'Ottieni il massimo dal tuo Claude',
      titoloAccento: '',
      intro:
        'Una serie di lezioni per chi non ha basi di programmazione e per cui Claude è ancora un mistero. Inizia imparando come scrivergli nel modo giusto, fino ad automatizzare le tue attività quotidiane.',
      inizia: 'Inizia il percorso',
      porta: 'Porta il tuo progetto',
      marquee: ['chiedere', 'affidare un compito', 'costruire', 'il metodo', 'casi studio', 'capire'],
      // Scritte approvate da Alberto il 7/12/2026, senza virgole. Le idee sono testi di prova generici.
      rapide: 'le funzioni più usate',
      timbro: 'da leggere',
      segnale: {
        prima: 'Le tue idee sparse',
        dopo: 'Il tuo progetto costruito da te',
        idee: ['un sito per lo studio', 'le fatture in automatico', 'un’app per i clienti', 'le slide del lunedì'],
      },
      percorso: {
        eyebrow: 'il percorso',
        titolo: 'Tre modi di lavorare con Claude',
        testo: 'Ogni gradino dice quando quello che fai ti basta e quando conviene passare a quello dopo.',
      },
      descrizioniGradini: {
        chiedere: 'Scrivi a Claude in chat, nei progetti e negli artifact per ragionare, scrivere e fare i primi prototipi.',
        affidare: 'Dare a Claude una cartella e i permessi che servono affinché porti a termine un compito autonomamente, con possibilità di programmarlo.',
        costruire: 'Con Claude Code costruisci strumenti e siti che restano e che puoi pubblicare.',
      },
      metodo: {
        eyebrow: 'il metodo',
        titolo: 'Il metodo in quattro passi',
        testo: 'La sequenza di azioni che ripeto per ogni mio progetto.',
        passi: [
          { titolo: 'Allinea', testo: 'Claude ti fa le domande prima di scrivere una riga.' },
          { titolo: 'Fissa il traguardo', testo: 'Scrivi come saprai che è finito, con prove che puoi controllare da solo.' },
          { titolo: 'Costruisci e verifica', testo: 'Claude lavora a giri e ogni giro si misura sulle prove.' },
          { titolo: 'Rivedi e pubblica', testo: 'Una seconda lettura prima di dire che è finito.' },
        ],
      },
      casi: {
        eyebrow: 'casi studio',
        titolo: 'I casi studio',
        testo: 'Ogni caso racconta un mio progetto e rimanda alle lezioni che spiegano i suoi passaggi.',
      },
    },
    offerta: {
      eyebrow: 'lavoriamo insieme',
      avvio: 'avvio',
      progetto: 'progetto',
      prenota: 'Prenota',
      lancio: 'prezzo di lancio per i primi 5 clienti che mi lasciano raccontare il loro progetto e la loro esperienza',
      listino: 'prezzo di listino',
      alternativa: 'una prima call gratuita di 30 minuti',
      preventivo: 'Gli interventi diretti sul tuo progetto sono a preventivo.',
      chiediPreventivo: 'Scrivimi per un preventivo',
    },
    lezione: { tempo: 'tempo', serve: 'serve', prima: 'prima', percorso: 'percorso', lezione: 'lezione' },
    corsi: {
      // BOZZA del 12/12/2026: etichette e messaggi dei moduli, da far rileggere ad Alberto.
      // `primi` e `riga` ricompongono il copy approvato («190 € per i primi 5», «12 posti, inizio lunedì 1 febbraio.»).
      titolo: 'Corsi',
      settimana: 'settimana',
      sera: 'sera',
      settimane: 'settimane',
      sere: 'sere',
      livello: 'livello',
      rigaSere: '{posti} posti, da {inizio} a {fine}, alle {ora}.',
      lezioni: 'le lezioni',
      primi: 'per i primi {n}',
      riga: '{posti} posti, inizio {data}.',
      mail: 'La tua mail',
      nome: 'Il tuo nome',
      // {link} diventa il link all'informativa, con il testo di `privacyLink`.
      privacy: "Ho letto l'{link}.",
      privacyLink: 'informativa sulla privacy',
      scala: 'Chi ha seguito un corso con revisione paga il Progetto meno il prezzo del corso.',
      esito: {
        inviata: "Ti ho mandato una mail per confermare l'iscrizione.",
        confermata: "L'iscrizione è confermata e la prima lezione è già nella tua casella.",
        disiscritto: 'Non riceverai altre mail del corso.',
        riserva: 'Ho ricevuto la tua richiesta e ti rispondo per mail.',
        errore: "L'invio non è riuscito, riprova tra qualche minuto.",
      },
      conferma: { testo: 'Per ricevere le lezioni del corso conferma la tua iscrizione.', bottone: "Confermo l'iscrizione" },
      disiscrizione: { testo: 'Premi il bottone per non ricevere altre mail del corso.', bottone: 'Disiscriviti' },
      torna: 'Torna ai corsi',
    },
    design: {
      // BOZZA da far rileggere ad Alberto.
      titolo: 'Un sito fatto con Claude che non sembri fatto da Claude',
      testo:
        'È il metodo che uso sui miei siti per chi costruisce con Claude Code, dalle reference alla scelta della direzione fino ai controlli prima di pubblicare, e parte dal riconoscere le scelte che Claude fa quando nessuno gli dà una direzione.',
    },
    lavoro: {
      // BOZZA da far rileggere ad Alberto.
      titolo: 'Cercare lavoro con Claude',
      testo:
        'È il metodo che uso per le mie candidature, dal leggere un annuncio contro il mio profilo fino al CV, alla lettera e al colloquio, con una skill per ogni passo che fa lavorare Claude sempre allo stesso modo.',
    },
    usi: {
      // BOZZA da far rileggere ad Alberto.
      titolo: 'Usi di ogni giorno',
      testo:
        'Quattro usi di Claude che non servono per andare avanti nel percorso ma tornano utili presto, per fare una presentazione da zero, scrivere testi con il tuo stile, farti fare le domande difficili prima di una decisione e imparare una cosa nuova, ognuno con la sua skill.',
    },
    skill: {
      // BOZZA della chat Lezioni del 10/12/2026: il testo va riletto da Alberto.
      titolo: 'Skill che uso',
      testo:
        'Le skill che lancio nei miei progetti, divise per il momento del lavoro in cui servono, con quello che fanno, quando le uso e un caso vero per ciascuna. Quelle che si possono scaricare sono ripulite dai riferimenti al mio computer.',
    },
    caso: { lezioniCollegate: 'le lezioni collegate', scheda: 'la scheda del progetto su albertodimaria.com' },
    capire: {
      // Una frase sola e piatta: SEGNAPOSTO finché Alberto non la riscrive.
      titolo: 'Schede per capire cosa hai costruito con Claude',
      tipi: { concetto: 'concetti', 'study-guide': 'study guide' },
      livelli: { base: 'base', avanzato: 'avanzato' },
      esercizi: 'esercizi',
      lezioniCollegate: 'le lezioni collegate',
    },
  },
  es: {
    locale: 'es_ES',
    menu: { percorso: 'lecciones', corsi: 'cursos', casi: 'casos', capire: 'entender', design: 'diseño', lavoro: 'empleo', usi: 'usos', skill: 'skills que uso', insieme: 'trabajemos juntos', apri: 'menú' },
    cerca: { segnaposto: 'buscar…', titolo: 'Buscar', nessuno: 'Sin resultados para «[SEARCH_TERM]»' },
    inPreparazione: 'Esta versión del sitio está en preparación.',
    piede: { sezioni: 'secciones', indipendente: 'sitio independiente, no afiliado a Anthropic' },
    gradino: 'peldaño',
    lezioni: 'lecciones',
    unaLezione: 'lección',
    precedente: 'anterior',
    successiva: 'siguiente',
    segnaposto: 'contenido provisional',
  },
  en: {
    locale: 'en_US',
    menu: { percorso: 'lessons', corsi: 'courses', casi: 'case studies', capire: 'understand', design: 'design', lavoro: 'jobs', usi: 'everyday', skill: 'skills I use', insieme: 'work with me', apri: 'menu' },
    cerca: { segnaposto: 'search…', titolo: 'Search', nessuno: 'No results for “[SEARCH_TERM]”' },
    inPreparazione: 'This version of the site is in preparation.',
    piede: { sezioni: 'sections', indipendente: 'independent site, not affiliated with Anthropic' },
    gradino: 'step',
    lezioni: 'lessons',
    unaLezione: 'lesson',
    precedente: 'previous',
    successiva: 'next',
    segnaposto: 'placeholder content',
  },
};

/** Percorsi delle sezioni, uguali in tutte le lingue: cambia solo il prefisso. */
export const url = {
  home: (l: Lingua) => `/${l}/`,
  percorso: (l: Lingua) => `/${l}/lezioni/`,
  lezione: (l: Lingua, slug: string) => `/${l}/lezioni/${slug}/`,
  casi: (l: Lingua) => `/${l}/casi/`,
  caso: (l: Lingua, slug: string) => `/${l}/casi/${slug}/`,
  capire: (l: Lingua) => `/${l}/capire/`,
  scheda: (l: Lingua, slug: string) => `/${l}/capire/${slug}/`,
  design: (l: Lingua) => `/${l}/design/`,
  lezioneDesign: (l: Lingua, slug: string) => `/${l}/design/${slug}/`,
  lavoro: (l: Lingua) => `/${l}/lavoro/`,
  lezioneLavoro: (l: Lingua, slug: string) => `/${l}/lavoro/${slug}/`,
  usi: (l: Lingua) => `/${l}/usi/`,
  lezioneUsi: (l: Lingua, slug: string) => `/${l}/usi/${slug}/`,
  skill: (l: Lingua) => `/${l}/skill/`,
  paginaSkill: (l: Lingua, slug: string) => `/${l}/skill/${slug}/`,
  corsi: (l: Lingua) => `/${l}/corsi/`,
  corso: (l: Lingua, slug: string) => `/${l}/corsi/${slug}/`,
  esitoCorsi: (l: Lingua) => `/${l}/corsi/esito/`,
  privacy: (l: Lingua) => `/${l}/privacy/`,
  insieme: (l: Lingua) => `/${l}/lavoriamo-insieme/`,
  cerca: (l: Lingua) => `/${l}/cerca/`,
};

export const pathsLingue = () => LINGUE.map((lang) => ({ params: { lang } }));
