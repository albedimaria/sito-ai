---
# BOZZA del 24/12/2026, lezione 4 del blocco «ricerca lavoro», scaletta approvata da Alberto: il testo va riletto. «Il mio caso» manca: va chiesto ad Alberto.
titolo: Seguire le candidature dopo l'invio
descrizione: Tenere in un registro lo stato di ogni candidatura, trovare le risposte nella posta e sapere quale scadenza viene prima.
lingua: it
ordine: 7
tempo: 30 min
serve: la lezione Preparare la cartella della ricerca e almeno una candidatura inviata
stato: pubblicato
---

Dopo dieci candidature diventa difficile ricordare quale CV hai mandato e a chi devi rispondere. Il registro `candidature.md` conserva queste informazioni e Claude lo aggiorna leggendo le risposte che arrivano nella posta.

## Gli stati

| stato | quando si usa | prossimo passo |
|---|---|---|
| vista | l'annuncio è nella lista, non hai deciso | decidere |
| scartata | non ti candidi | nessuno, con il motivo scritto |
| da preparare | hai deciso di candidarti | CV, lettera o modulo |
| inviata | la candidatura è partita | attendere, con una data di controllo |
| risposta | l'azienda ha scritto | rispondere |
| colloquio | hai una data | prepararsi |
| chiusa | esito finale o nessuna risposta | nessuno |

Per ogni candidatura inviata salva anche il testo dell'annuncio, in un file nella cartella `lettere` o in fondo al registro. Quando la pagina viene tolta dal sito, quel testo serve per preparare il colloquio.

## Cercare le risposte nella posta

Con il connettore della posta Claude confronta le email arrivate con il registro. Senza connettore, incolla tu le email delle aziende.

```text
Leggi candidature.md e le email degli ultimi 7 giorni.
Cerca le risposte delle aziende a cui mi sono candidato: controlla anche lo spam,
se riesci a leggerlo. Non aprire le email che non riguardano il lavoro.

Dammi, in quest'ordine:
1. le email che richiedono una mia azione, con la scadenza e l'ora nel mio fuso orario;
2. le candidature che hanno cambiato stato;
3. le candidature inviate che hanno superato la data di controllo.

Poi proponi le modifiche al registro e aspetta il mio ok.
Non rispondere a nessuno e non cliccare i link delle email.
```

## Rispondere

Claude può preparare la bozza di una risposta. Prima di inviarla controlla il nome della persona, la data, l'ora e il fuso orario. Se la risposta contiene una disponibilità, verificala sul tuo calendario.

> [!errore]
> **L'email che imita un'azienda.** Un messaggio può usare il nome di un'azienda a cui ti sei candidato per chiedere documenti o un pagamento. Controlla l'indirizzo del mittente e, nel dubbio, raggiungi l'azienda dal suo sito.

> [!errore]
> **La risposta automatica letta come un esito.** «Abbiamo ricevuto la tua candidatura» conferma soltanto l'arrivo, quindi lo stato resta «inviata».

> [!errore]
> **La scadenza senza ora.** Un test «da completare entro venerdì» può scadere nel fuso orario dell'azienda. Nel registro scrivi giorno, ora e fuso, e metti la scadenza anche nel calendario.

## Leggere il registro nel tempo

Quando le candidature sono almeno una ventina, il registro mostra dove si fermano.

```text
Leggi candidature.md e dimmi quante candidature sono arrivate a ogni stato.
Confronta quelle che hanno avuto una risposta con le altre: ruolo, punteggio, CV usato.
Scrivi solo quello che si vede dai dati e segnala quando i casi sono troppo pochi
per trarre una conclusione.
```

Se arrivano poche risposte conviene rivedere il CV e gli annunci scelti. Se le risposte arrivano e i colloqui non proseguono, conviene lavorare sulla preparazione, con la lezione [Prepararsi al colloquio](/it/lavoro/colloquio/).

> [!esercizio]
> Aggiorna il registro con tutte le candidature inviate nell'ultimo mese, anche quelle fatte senza Claude.
> - Per ognuna scrivi lo stato, il CV usato e una data di controllo.
> - Lancia la ricerca delle risposte e confronta il risultato con la tua posta.
> - Chiudi le candidature che non richiedono altro.

> [!verifica]
> - [ ] Ogni candidatura aperta ha un prossimo passo e una data.
> - [ ] Le email che richiedono un'azione sono in cima all'elenco.
> - [ ] Il testo degli annunci inviati è salvato.
> - [ ] Nessuna risposta è partita senza la tua approvazione.
