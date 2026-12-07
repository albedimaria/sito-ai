# Lezioni prossime

La coda delle lezioni da scrivere, in ordine di priorità, per avere sempre pronta la prossima. La tiene il PM. La chat Lezioni prende la prima voce libera quando finisce quella in corso, e prima di scriverla verifica sull'Help Center e intervista Alberto, come per le altre. Una voce finita esce da qui e diventa una nota nella SPEC.

Fonte del confronto (06/12/2026): il catalogo gratuito di Claude Academy (academy.claude.com, ex anthropic.skilljar.com). Il corso base è Claude 101, 13 lezioni in 2,5 ore: cos'è Claude, la prima conversazione, ottenere risultati migliori, come si lavora sul desktop (Chat, Cowork, Code), progetti, artifacts, skill, connettori, ricerca aziendale, Research, casi per ruolo, altri modi di usare Claude. Ci sono anche i tutorial brevi, tra cui «Scegliere un modello», «Scegliere tra Cowork e Chat» e «Usare Research». Le guide di terzi trovate (DataCamp, Udemy, blog e Substack) ripetono la stessa scaletta, con meno cura e spesso a pagamento. Nessuna fa vedere con le immagini dove si trovano le cose nell'app.

In italiano (ricerca del 06/12/2026, sui risultati di ricerca, senza aprire le pagine) i corsi gratuiti trovati sono questi:
- il corso di Federico Boggia, 17 lezioni con laboratori e mini-test;
- «Intelligenza Artificiale da 0 con Claude» di Metaskill, con i primi prompt e il confronto con ChatGPT e Gemini;
- due corsi su YouTube, uno di 22 lezioni e uno di 2 ore, che vanno dalle impostazioni a Cowork e Claude Code;
- il riassunto di Claude 101 in italiano di Pasquale Pillitteri, con i video ufficiali sottotitolati;
- le guide e i tutorial in italiano di DataCamp, tra cui quello su Cowork;
- gli articoli di Tom's Hardware e Fastweb.

Udemy, Datazen e Codefinity sono a pagamento o vendono un corso. La scaletta è quella di Claude 101 per tutti. Nessuno lega le lezioni a progetti veri di chi insegna, e nessuno ha un giro dell'app con le immagini annotate. Claude 101 ufficiale non esiste in italiano.

## In corso
- **Il giro dell'app**: la chat Lezioni chiede ad Alberto da quale account fare gli screenshot.

## Coda

1. **Il giro dell'app** (chiedere, subito dopo «Prima di iniziare»). È l'idea di Alberto: una lezione con le immagini, che mostra con frecce e riquadri dove sono la casella, il menu dei modelli, i progetti, **Customize**, **Settings** e la cronologia, e con quali clic si arriva a ciascuno. Base: un account gratuito. Ogni immagine porta la data dello screenshot, e il testo scrive in grassetto il nome di ogni voce, così la lezione regge anche quando l'app cambia aspetto. Da decidere con Alberto: gli screenshot si fanno sul suo account, nascondendo nome, chat e progetti, o su un account di prova nuovo. Nessuno dei siti gratuiti trovati la fa.
1b. **Revisione dei nomi dell'app in tutte le lezioni** (subito dopo il giro, prima della voce 2). L'interfaccia di claude.ai è in italiano e le lezioni citano i menu in inglese. Forma: nome italiano in grassetto con l'inglese tra parentesi la prima volta in ogni lezione, poi solo l'italiano. Fonte unica: la tabella dei nomi del giro (italiano, inglese, dove si trova, piano), salvata nel repo per la revisione e per le versioni ES/EN.
7. **Scheda Capire «Test che passano e mentono»**. In attesa della decisione di Alberto.

### Dal vault di Alberto (06/12/2026)

La SPEC prima del codice c'è già in «Il primo progetto nella scheda Code» (sezione «Prima del codice: la SPEC», con la pass bar e la verifica «Claude non ha scritto codice prima che approvassi la SPEC»), quindi non diventa una lezione nuova. Va ripresa nella lezione hackathon (voce 18).

16. **Un secondo controllo che rifà il lavoro da zero** (affidare). Dal metodo «produzione a ondate verificate» di filoconduttore (296 esercizi in dieci ondate): la qualità la fa chi rifà il lavoro da zero senza guardare la soluzione, non chi lo scrive. Per chi non programma: una seconda chat, o una sottochat, riceve solo il compito e confronta il suo risultato con il primo. Errori: il controllo che torna sempre, cioè il controllo circolare, e la fonte data per letta senza aprirla. Si aggancia a «Dire a Claude quando ha finito».
17. **Skill e connettori trovati online, prima di installarli** (affidare). Dal metodo /cap di Alberto: classificare cosa si è trovato, controllarlo per sicurezza, costi e utilità prima di installarlo, provarlo su un caso finto, segnarsi cosa si è installato. Per chi non programma: una skill scaricata è un testo che Claude esegue, quindi va letta prima. Prima va verificato sull'Help Center cosa dice Anthropic sulle skill di terzi.
18. **Una gara a tempo: hackathon e consegne strette** (costruire). Dal playbook /hackathon nato dalla finale IHL: il giorno prima (strumenti provati su un compito finto, deploy di prova, rete di riserva), il minuto zero (leggere tutto il brief, una tabella con i punti di ogni parte e quanto sono incerti, la SPEC prima del codice), il lavoro (una verifica per ogni compito, un eval che copre tutte le categorie), gli ultimi 30 minuti senza modifiche. Caso: la finale IHL, 24° su 51, con quello che ha funzionato (analisi dei dati prima del codice, misurare prima di correggere, deploy presto) e quello che no (40/40 sui propri test contro il 44% su quelli della giuria, un'ora persa per installare gli strumenti). Si aggancia a «Più sessioni insieme». Possibile skill «gara».
19. **Una dashboard che si legge** (sezione Design, lezione 7). Dalla skill /dashboard-template di Alberto: a chi è rivolta, il cliente vede l'essenziale e l'admin trova i dettagli in una sezione a parte, ogni numero ha un riferimento per capire se va bene, allineamenti misurati, componenti già pronti. Caso: le dashboard dei voice agent, e lo sbaglio del 15/10 per cui tutte le dashboard venivano uguali finché la palette predefinita è rimasta lo stile di partenza. Da confermare con Alberto se la vuole.
20. **Prima di dire che è pronto: le domande di produzione** (costruire, forse approfondimento di «Verificare e mettere online»). Dalle skill /ship-check e /ai-check: segreti, backup, cosa succede se cade, quanto costa con cento utenti, i log, e per i progetti con l'AI i controlli sulle risposte. Da decidere se è una lezione o un approfondimento.
