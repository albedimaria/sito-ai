---
# BOZZA dal vault (pagina Invoice Agent) e dall'intervista del 27/11/2026: da rileggere.
# Niente nomi di studenti o famiglie, niente incassi (Alberto, 27/11).
titolo: L'automazione delle mie fatture
descrizione: Un programma che ogni giorno prepara fatture, prenotazioni e mail delle mie ripetizioni, e i tre modi in cui ha sbagliato senza dirmelo.
lingua: it
gradino: affidare
lezioni:
  - it/attivita-programmate
  - it/verificare-e-pubblicare
ordine: 1
stato: bozza
---

Faccio ripetizioni a una trentina di studenti, e a fine mese dovevo ricontare le ore di ognuno, compilare le fatture su Fiscozen e mandarle una per una, quindi con Claude Code ho costruito un programma che ogni giorno legge il calendario, segna le lezioni su Notion, prenota le aule, prepara le fatture e scrive le mail.

## Com'è fatto

Gira da solo sul mio computer a orari fissi. Legge Google Calendar, aggiorna un database su Notion, apre Fiscozen con un browser automatico per compilare le fatture e scaricare i PDF, e prepara le mail ai clienti. Il primo del mese crea il riassunto del mese su Notion.

## Cosa è andato storto

I problemi veri non sono stati gli errori, ma i casi in cui il programma sbagliava senza dare errori.

**Partiva senza vedere niente.** L'attività programmata di Windows girava come utente di sistema, che non ha accesso al desktop, quindi il browser automatico non si apriva, le prenotazioni del mattino non partivano e il programma finiva senza segnalare niente.

**A computer spento perdeva giorni interi.** Windows recupera un'attività saltata una volta sola, non una per ogni giorno perso, quindi dopo più giorni a computer spento le prenotazioni dei giorni in mezzo sparivano in silenzio. Adesso il programma legge dal suo registro l'ultimo giorno fatto e ripassa tutti quelli mancanti.

**Il registro diceva «confermato» anche quando non aveva fatto niente.** Se una prenotazione esisteva già, il sito rispondeva che l'orario era occupato e il programma lo contava come un successo, quindi il registro raccontava più lavoro di quello fatto.

## Cosa ho cambiato nel metodo

Ogni attività che gira da sola adesso ha un controllo separato che guarda il risultato invece del registro, per esempio un confronto settimanale fra il database e il sito delle prenotazioni, che legge e non modifica niente. È la regola della lezione sulle attività programmate: un'attività deve dire quando non è riuscita a fare il suo lavoro, e un registro pieno di «ok» non lo dimostra.
