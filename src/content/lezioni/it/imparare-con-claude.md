---
# BOZZA dall'intervista del 06/12/2026: il testo va riletto e approvato da Alberto.
titolo: Imparare una cosa nuova con Claude
descrizione: Usare Claude come tutor per un linguaggio, una lingua o un esame, con un concetto per volta, esercizi senza la soluzione già pronta e un registro degli errori che tornano, da cui ripartire nella sessione dopo.
lingua: it
gradino: chiedere
ordine: 10
tempo: 25 min
serve: la lezione Chiedere bene, dalla prima conversazione
stato: pubblicato
---

Se chiedi a Claude di spiegarti una cosa ti dà una spiegazione buona e completa, e dopo averla letta hai l'impressione di aver capito, che dura finché non devi farla da solo. Per imparare serve che sia tu a fare gli esercizi e a sbagliare, con qualcuno che corregge senza darti subito la soluzione e si ricorda cosa sbagli più spesso, e Claude può fare questa parte se glielo chiedi nel modo giusto.

## Come lavora un buon tutor

Un tutor misura prima cosa sai, poi spiega un concetto per volta con un esempio, ti fa fare esercizi brevi uno dopo l'altro, e quando sbagli ti dà un indizio invece della risposta. La cosa che fa la differenza è il registro degli errori che tornano: chi arriva da un'altra lingua o da un altro linguaggio porta con sé le abitudini di prima, che diventano sempre gli stessi errori, e sapere quali sono ti fa ripartire da lì nella sessione dopo invece che da capo.

## La skill tutor

La skill **tutor** (nell'app le skill si chiamano competenze) lavora così: ti chiede cosa vuoi imparare e per cosa, misura il livello con tre o quattro domande, propone un piano di argomenti, poi fa un concetto per volta con gli esercizi uno per messaggio, e a fine sessione ti consegna il registro degli errori da incollare nella sessione dopo.

> [!procedura]
> 1. Scarica [tutor.zip](/scarica/tutor.zip) e non aprirlo.
> 2. Su claude.ai vai in **Personalizza > Competenze** (Customize > Skills), premi **+ Crea competenza** e poi **Carica una competenza**.
> 3. Carica lo zip così com'è e controlla che **tutor** compaia nella lista, accesa.
> 4. Apri una chat nuova e incolla il prompt qui sotto, completato.
> 5. A fine sessione salva il registro degli errori in un documento, e la volta dopo incollalo nel prompt.

```text
Usa la skill tutor.
Voglio imparare [cosa], per [un esame, un lavoro, un colloquio], entro [quando].
So già [cosa sai] e arrivo da [cosa usavi prima].
Ecco il registro della sessione scorsa: [incollalo, o scrivi «è la prima»].
```

Le sessioni conviene tenerle corte, un argomento per chat, perché una chat di esercizi diventa lunga in fretta e consuma il limite, come nella lezione [Quando finiscono i messaggi](/it/percorso/quando-finiscono-i-messaggi/), e il registro serve proprio a passare da una chat all'altra senza perdere niente.

> [!approfondimento] Per chi usa Claude Code
> In Claude Code, sui piani a pagamento, c'è anche lo stile di risposta **Learning**, che si sceglie da `/config` e fa lavorare Claude come un tutor mentre scrive codice con te, lasciandoti scrivere alcune parti ([Help Center, al 06/12/2026](https://support.claude.com/en/articles/14554000-claude-code-power-user-tips)). Su claude.ai uno stile così non c'è, e la skill fa lo stesso lavoro.

> [!errore]
> **La spiegazione al posto dell'esercizio.** Leggere dieci spiegazioni dà l'impressione di aver imparato, mentre tre esercizi fatti da te ti dicono cosa sai fare, quindi quando Claude ti propone la soluzione prima che tu abbia provato, chiedigli un indizio.

> [!errore]
> **Correggere quello che non conta.** Un tutor che segnala ogni dettaglio di forma ti fa perdere il ritmo sulle cose importanti, quindi se una correzione non cambia il risultato digli di lasciarla stare e di guardare il contenuto.

## Il mio caso

Faccio il tutor anche io, e il metodo è quello delle mie lezioni. Quando ho dovuto imparare Python arrivando da Java, l'ho fatto con Claude a esercizi brevi, uno per messaggio, con la correzione severa e senza la soluzione prima di provare, e lui teneva il registro degli errori che tornavano, che erano le abitudini di Java: dimenticare di stampare il risultato, scrivere `x.len()` invece di `len(x)`, e più avanti le funzioni senza `return` in tutti i rami. Gli ho chiesto anche di non correggermi l'indentazione, perché scrivevo nella chat e non in un editor, e di guardare solo la logica. Come l'ho usato per prepararmi a un colloquio tecnico è nella lezione [Il colloquio tecnico](/it/lavoro/colloquio-tecnico/).

> [!esercizio]
> Scegli una cosa che vuoi imparare o ripassare, anche piccola, e fai una sessione con la skill tutor.
> - Rispondi alle domande sul livello senza cercare le risposte.
> - Fai almeno cinque esercizi e chiedi un indizio prima della soluzione.
> - Salva il registro degli errori e fai la seconda sessione partendo da lì.

> [!verifica]
> - [ ] Claude ha misurato il tuo livello prima di spiegare.
> - [ ] Gli esercizi arrivavano uno per messaggio, e la soluzione solo dopo un tuo tentativo.
> - [ ] Hai un registro degli errori salvato e l'hai usato nella sessione dopo.
