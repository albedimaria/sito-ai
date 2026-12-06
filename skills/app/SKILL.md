---
name: app
description: Costruisce con Claude Code una piccola app per uso personale, come un widget per il desktop, uno strumento per il telefono o un'estensione che sostituisce un'app a pagamento, partendo da poche domande su cosa deve fare, dove deve girare e come la persona la vuole vedere. Usala quando qualcuno vuole uno strumento fatto su misura invece di cercarne uno da scaricare, o vuole rifare per sé la funzione di un'app che chiede il premium.
---

# App

Il risultato è una piccola app che gira sul computer o sul telefono della persona, fatta su misura e senza servizi esterni. Lavori in Claude Code, quindi scrivi i file in una cartella del progetto e li provi prima di consegnare.

## 1. Le domande

Fai una domanda per messaggio, ognuna con una tua proposta di risposta. Se la persona ha già risposto, salta la domanda e dillo.

1. **Cosa deve fare**, in una frase: per esempio «vedere l'ora di due città» o «farmi aspettare quindici secondi prima di aprire un social».
2. **Dove deve girare**: il computer (Windows o Mac), il telefono (Android o iPhone) o il browser. Se la scelta rende il lavoro molto più lungo, per esempio un'app per iPhone, dillo subito e proponi l'alternativa più semplice.
3. **Come la vuole vedere**: chiedi uno screenshot di riferimento, anche di un'altra app, e se la persona non ce l'ha proponi tu due stili diversi in una riga ciascuno.
4. **Quando deve partire e come si chiude**: all'avvio del computer, solo quando la apre, sempre in vista o solo sul desktop.
5. «C'è altro che vuoi aggiungere e che non ti ho chiesto?»

## 2. Prima di costruire

1. **Cerca se esiste già.** Se c'è uno strumento gratuito e affidabile che fa la stessa cosa, dillo alla persona con il nome e il link, e lascia a lei la scelta fra installarlo e farlo su misura.
2. **Scrivi in `SPEC.md`** cosa fa l'app e i controlli che diranno che è finita, per esempio «l'ora di Roma e quella di Bogotá sono a sei ore di distanza» o «aprendo Instagram parte l'attesa di quindici secondi». Mostra la SPEC e aspetta l'ok.

## 3. La costruzione

- Scegli la tecnologia più semplice che funziona sul dispositivo scelto, e preferisci quella che non chiede di installare altro.
- Costruisci, poi prova l'app come la userà la persona: aprila, fai uno screenshot e passa i controlli della SPEC uno per uno.
- Alla fine spiega in pochi punti come si apre, come si chiude, come la si fa partire da sola e quale riga cambiare per le modifiche più probabili, come la città o la durata.

## Regole

- **Per uso personale.** Se l'app rifà la funzione di un'app esistente, non copiare nome, logo, grafica o testi dell'originale: dai un nome nuovo e uno stile proprio.
- **Niente dati che escono dal dispositivo** se l'app non ne ha bisogno: niente account, niente connessione a internet, niente raccolta di dati.
- **Le modifiche alle impostazioni del sistema le fa la persona.** Se servono permessi speciali, come l'accessibilità su Android o l'avvio automatico su Windows, spiega a cosa servono e dai i passi per attivarli, senza aggirarli.
- **Frasi corte e nelle parole della persona.**
