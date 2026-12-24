---
# BOZZA dall'intervista del 06/12/2026: il testo va riletto e approvato da Alberto.
titolo: Il CV adattato, partendo dal tuo
descrizione: Tenere un CV principale e far cambiare a Claude solo i blocchi che dipendono dal ruolo, con i controlli che dicono se il file nuovo è uscito come il primo.
lingua: it
ordine: 6
gruppo: Ricerca lavoro
tempo: 30 min
serve: la lezione Leggere un annuncio contro il tuo profilo e il tuo CV in formato Word
stato: pubblicato
---

Se chiedi a Claude un CV per un annuncio, la cosa più semplice per lui è rifarlo da zero, e un CV rifatto da zero cambia forma, lunghezza e impaginazione, quindi conviene tenere un CV principale fatto bene e chiedere a Claude di cambiare solo il testo dei blocchi che dipendono dal ruolo, con la skill **cv**.

## Il CV principale

È il CV in formato Word (`.docx`) a cui tieni la forma, su una pagina e senza tabelle né grafica, che i sistemi automatici di selezione leggono meglio. Va nei file del progetto «Candidature» della lezione precedente, accanto a `profilo.md`, insieme ai CV già adattati che hai, perché spesso per un annuncio ne va bene uno che c'è già.

> [!procedura]
> 1. Scarica [cv.zip](/scarica/cv.zip) e caricalo come nella lezione Prima di iniziare.
> 2. Aggiungi il CV principale in `.docx` ai file del progetto «Candidature».
> 3. In una chat del progetto incolla l'annuncio e scrivi «Usa la skill cv».
> 4. Controlla la lista delle modifiche che ti propone e dai l'ok.
> 5. Apri il file che ti consegna e guardalo prima di salvarlo in PDF.

## Cosa cambia e cosa no

Di solito cambiano i progetti, scelti fra quelli che hai fatto in base a cosa chiede l'annuncio, e a volte i punti di un'esperienza, mentre intestazione, sezioni, date e impaginazione restano quelle del principale. La skill ti mostra prima la lista dei blocchi da cambiare, con il requisito dell'annuncio che ognuno copre, e solo dopo il tuo ok modifica il file.

> [!errore]
> **Il testo vecchio attaccato al nuovo.** In Word una riga può essere spezzata in più pezzi, e se Claude sostituisce solo il primo, il resto della frase vecchia resta in coda a quella nuova, senza cambiare il numero di pagine. Per questo fra i controlli della skill c'è la ricerca delle frasi vecchie nel testo del file nuovo.

> [!errore]
> **Le parole chiave infilate.** Riempire il CV con le parole dell'annuncio alza il punteggio dei sistemi automatici e lo abbassa con chi legge, quindi la skill usa una parola chiave solo dove descrive una cosa che hai fatto.

## Il mio caso

La prima volta ho chiesto a Claude un CV adattato e l'ha rifatto da zero: le date sono andate a capo, le righe si sono sovrapposte e il CV è passato a due pagine. Da lì la regola è partire dal mio CV principale e cambiare solo i tre progetti, e spesso, prima di farne uno nuovo, mi accorgo che va bene una versione che ho già.

> [!approfondimento] Per chi usa Claude Code
> Con Claude Code sul computer il controllo dell'impaginazione si può fare in automatico: Claude apre il file con Word, conta le pagine, lo salva in PDF e guarda l'immagine prima di consegnartelo. Nel mio caso lo fa uno script che copia i paragrafi del CV principale e ne cambia solo il testo, così la forma resta identica per costruzione.

> [!esercizio]
> Prendi un annuncio a cui ti candideresti e fai adattare il CV con la skill cv.
> - Prima di dare l'ok, controlla che ogni modifica copra un requisito dell'annuncio.
> - Confronta il file nuovo con il principale affiancati, riga per riga.
> - Cerca nel file nuovo una frase dei blocchi sostituiti e controlla che non ci sia più.

> [!verifica]
> - [ ] Il CV nuovo sta in una pagina, come il principale.
> - [ ] Sezioni, date e intestazione sono identiche al principale.
> - [ ] Nel CV nuovo non c'è testo dei blocchi sostituiti.
> - [ ] Ogni fatto nel CV nuovo è nel CV principale o nel profilo.
