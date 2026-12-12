-- Iscritti ai corsi gratuiti per mail e riserve dei posti con revisione (PERCORSI.md, SPEC del 12/12/2026).
-- `stato`: 'attesa' finché la persona non clicca il link di conferma, poi 'attivo'.
-- `inviate`: quante mail della sequenza sono partite; la settimana k parte a confermato + 7k giorni.
CREATE TABLE iscritti (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  mail TEXT NOT NULL,
  corso TEXT NOT NULL,
  lingua TEXT NOT NULL,
  token TEXT NOT NULL UNIQUE,
  stato TEXT NOT NULL DEFAULT 'attesa',
  creato TEXT NOT NULL,
  confermato TEXT,
  inviate INTEGER NOT NULL DEFAULT 0,
  UNIQUE (mail, corso)
);
CREATE INDEX iscritti_stato ON iscritti (stato);

CREATE TABLE riserve (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  mail TEXT NOT NULL,
  corso TEXT NOT NULL,
  lingua TEXT NOT NULL,
  creato TEXT NOT NULL
);
