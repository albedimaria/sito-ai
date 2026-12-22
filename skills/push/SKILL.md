---
name: push
description: Committa e pusha il lavoro corrente senza farsi dettare messaggio, ramo o comandi. Legge le modifiche, scrive il messaggio di commit nello stile del repository e pusha. Si ferma a chiedere solo per un possibile segreto, un ramo inatteso, un push che pubblica un sito, un ramo indietro rispetto a origin o modifiche scollegate fra loro. Usala quando la persona scrive /push, «committa» o «committa e pusha». Non apre pull request e non pubblica versioni.
---

# push

Commit e push in un comando solo. La regola è procedere: le domande sono l'eccezione e sono elencate al punto 3.

## Argomenti

| Forma | Effetto |
|---|---|
| `/push` | Stage, messaggio, commit e push |
| `/push <testo>` | Usa il testo come intento del commit |
| `/push --no-push` | Solo commit |

## 1. Leggi lo stato

```bash
git branch --show-current
git status -sb
git log --oneline -10
git remote -v
```

Se la cartella non è un repository, o se non c'è niente da committare, dillo e fermati.

## 2. Cerca i segreti

Nelle modifiche da committare cerca `api_key`, `secret`, `token`, `password`, `bearer`, `sk-`, `sk_live`, `ghp_`, `AKIA`, `PRIVATE KEY` e i file `.env*`, `*.pem`, `*.p12`, `*.keystore`, `serviceAccount*.json`.

Se un risultato è plausibile, fermati e non committare: mostra file e riga, con il valore troncato, e chiedi. Un `.env.example` con valori finti va bene, un `.env` mai.

## 3. Quando chiedere

Una domanda sola per volta, in questi casi:

- il ramo è `main` o `master` e il push pubblica un sito: chiedi conferma prima del push;
- il ramo non è quello che ti aspetti: nominalo e chiedi conferma;
- il ramo è indietro rispetto a origin: proponi `git pull --rebase`;
- le modifiche riguardano lavori scollegati: proponi di dividerle in due o tre commit;
- non c'è un remote: committa e dillo.

## 4. Scrivi il messaggio

- Leggi le modifiche (`git diff HEAD`), oltre ai nomi dei file.
- Usa la lingua e il formato dei commit precedenti.
- Titolo sotto i 50 caratteri, che dica cosa cambia per chi legge.
- Aggiungi un corpo solo se il motivo non si capisce dalle modifiche.

## 5. Pusha

```bash
git push origin HEAD
```

Se il ramo è nuovo usa `git push -u origin HEAD`. Se il push viene rifiutato, riporta l'errore e chiedi.

## 6. Riporta

Tre righe: hash e titolo del commit, ramo e numero di file, se il push fa partire una pubblicazione.

## Mai

- `git push --force`, `git reset --hard`, `git clean -fd`, `git checkout -- .`
- `--no-verify` per aggirare un controllo che fallisce: riporta l'errore.
