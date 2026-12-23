<p align="center">
  <a href="README.md"><img src="assets/lang-en-off.png" height="40" alt="English"></a>
  <a href="README.it.md"><img src="assets/lang-it-on.png" height="40" alt="Italiano"></a>
</p>

![Promptgear legge ogni richiesta e sposta la leva su Haiku, Sonnet, Opus o Fable](assets/hero.it.webp)

# Promptgear

**Risparmia token senza pensarci.** Promptgear è il cambio automatico per Claude. Tu scrivi. Lui legge la richiesta e, prima che parta la risposta, porta l'app desktop di Claude sul modello giusto e sull'impegno giusto, accende UltraCode per i lavori enormi, lo spegne per il resto e tiene compatte le chat lunghe.

## Il problema

Di solito si sceglie un modello e un impegno e si lascia tutto lì. Così "che ore sono a Tokyo?" gira sullo stesso motore grande di un rifacimento completo. Paghi potenza che quel lavoro non chiedeva e i limiti del piano finiscono prima.

Abbassarlo a mano funziona, finché ti dimentichi di rialzarlo e il lavoro difficile viene male.

E più una chat si allunga, più costa ogni messaggio: tutta la conversazione viene riletta a ogni richiesta.

## Cosa fa, da solo

| | |
|---|---|
| **Sceglie il modello** | Haiku, Sonnet, Opus o Fable, per ogni messaggio |
| **Sceglie l'impegno** | da basso a max, come scelta separata |
| **Accende e spegne UltraCode** | acceso solo quando un lavoro è abbastanza grande da dividerlo fra molti agenti, spento per il resto |
| **Compatta le chat lunghe** | in un passaggio di consegne asciutto, così la parte vecchia non si paga di nuovo a ogni richiesta |

![Haiku: domande secche. Sonnet: testi, deploy, bug chiari. Opus: architettura, design, video. Fable: ricerca profonda e interi prodotti](assets/gears.it.png)

## Installazione

```bash
claude plugin marketplace add Piraz96/promptgear
claude plugin install promptgear@promptgear
```

Apri una chat nuova nella scheda **Code** dell'app desktop di Claude. Fatto.

Non usi il terminale? Incolla questo a Claude nella scheda Code: *"Installa il plugin promptgear dal marketplace GitHub Piraz96/promptgear"*.

## Capisce che tipo di lavoro è

Prima di dare un voto al messaggio, dà un nome al lavoro: testo, documento, foglio di calcolo, presentazione, dati, sito, codice, bug, operazioni, automazione, video, motion graphics, immagine, audio, ricerca, pianificazione, oppure una semplice domanda. Ogni tipo ha la sua scala.

| Lavoro | Piccolo | Normale | Impegnativo |
|---|---|---|---|
| Video e reel | tagliare un momento, cambiare musica: Sonnet | sottotitoli, un montaggio semplice: Sonnet | montare un reel, ritmo, effetti: Opus |
| Motion graphics | cambiare un valore: Sonnet | un sottopancia, un contatore: Sonnet | tutto ciò che deve essere bello da vedere: Opus |
| Siti web | una parola, un colore, una misura: Haiku o Sonnet | una sezione, un modulo: Sonnet | una pagina nuova, un restyling: Opus |
| Excel e dati | una formula: Haiku o Sonnet | un file nuovo, una pivot, i grafici: Sonnet | un modello finanziario, conti che non tornano: Opus |
| Word e PDF | correggere, formattare, convertire: Sonnet | una lettera, un preventivo, un riassunto: Sonnet | contratti, testi legali, gare: Opus |
| Presentazioni | modificare qualche slide: Sonnet | una presentazione semplice da contenuti dati: Sonnet | una presentazione che deve colpire: Opus |
| Ricerca | verificare un fatto: Sonnet | confrontare poche opzioni: Sonnet | decine di fonti: Fable |

Modello e impegno sono due scelte separate. Un push è semplice ma va controllato, quindi prende Sonnet con un po' di cura. Un file allegato dice a Promptgear il tipo di lavoro, non quanto è difficile.

## Legge la conversazione, non solo il messaggio

"Ok, vai" da solo non dice niente. Promptgear guarda i tuoi ultimi tre messaggi e la fine dell'ultima risposta di Claude: due parole che danno il via a un grande rifacimento prendono un motore grande.

- **"Grazie"** non sposta niente.
- **"Riprova"** vuol dire che il tentativo è fallito, quindi l'impegno sale.
- **Una richiesta piccola dentro un progetto grande resta piccola.** Cambiare una parola dopo ore di lavoro difficile va su un modello piccolo.
- **Un messaggio scritto mentre Claude lavora** può far salire di marcia, mai scendere, così non indebolisce il lavoro in corso.
- **Quello che scrivi tu vince.** "Usa Opus" o "effort alto", all'inizio o alla fine del messaggio.

## La tua scelta resta tua

Promptgear decide modello ed effort al posto tuo solo finché non decidi tu.

- **Sposti il menu a mano** e Promptgear se ne accorge al messaggio dopo. In quella chat la parte che hai spostato (modello, effort o entrambi) resta come l'hai messa.
- **`/promptgear keep effort`** tiene il tuo effort in ogni chat, mentre il modello continua a seguire il lavoro. `keep model` tiene il modello, `keep all` tutti e due. **`/promptgear keep off`** ti ridà la scelta.
- **Le parole in un messaggio vincono ancora** per quel messaggio: "usa Sonnet" cambia il modello anche quando il modello è tenuto fermo.
- Con tutti e due tenuti fermi e UltraCode spento, Promptgear non legge niente e non spende niente.

I modelli che usa sono Haiku 5.5, Sonnet 5.6, Opus 5.6 e Fable 5.2. Se la tua app o il tuo piano non ha ancora un 5.6, ripiega sul 5.5. Una chat che hai lasciato su una versione più vecchia dello stesso modello non viene toccata.

## UltraCode, quando il lavoro è abbastanza grande

UltraCode fa dividere a Claude un lavoro fra molti agenti che lavorano in parallelo. È potente e costa molto, quindi Promptgear lo accende solo quando un lavoro si divide in una decina o più di pezzi indipendenti, ognuno con lavoro vero dentro: quaranta schede prodotto, un controllo su trenta servizi, una ricerca su cinquanta fonti.

Il modello segue comunque un singolo pezzo del lavoro. Quaranta descrizioni semplici girano su Sonnet con UltraCode, il controllo su Opus con UltraCode, la ricerca su Fable con UltraCode.

Resta spento davanti a un lavoro unico, per quanto importante, per i passi che dipendono uno dall'altro e per tutto ciò che un solo comando fa su tutti i file insieme.

- **Accende e spegne UltraCode da solo, un messaggio alla volta.** Con l'interruttore nel menu dell'impegno spento, lo accende per un lavoro enorme. Con quell'interruttore acceso, lo spegne per un lavoro che non ne ha bisogno, così un lavoro piccolo non viene diviso fra agenti. Una riga sopra il campo dei messaggi mostra lo stato mentre gira la risposta: "UltraCode acceso per questo messaggio" oppure "UltraCode spento per questo messaggio".
- **Come lo fa.** Dice a Claude a parole, per quel solo messaggio, se usare UltraCode. Funziona ovunque e non chiede permessi, ma l'interruttore nel menu resta dove l'hai lasciato. Per far muovere anche l'interruttore, vedi la sezione qui sotto.
- **Si decide messaggio per messaggio.** Quello che ha scelto per un messaggio non vale per il successivo.
- **`/promptgear ultracode off`** ti restituisce UltraCode: decide l'interruttore del menu, e Promptgear non lo tocca.

Sul motore vero, in una prova con un solo prompt e una sola esecuzione ciascuno, Sonnet, Opus e Fable hanno avviato un lavoro a più agenti quando hanno ricevuto l'istruzione (Fable al secondo tentativo), e Opus non l'ha fatto senza. Promptgear non lo abbina mai a Haiku: un lavoro così passa a Sonnet.

### Fagli premere l'interruttore vero (macOS, facoltativo)

L'app non dà ai plugin nessun comando per il suo interruttore UltraCode: si muove solo quando qualcuno ci clicca. Su un Mac, Promptgear può farlo premere a macOS al posto tuo, così il menu passa davvero da "Opus 5.6 Alto" a "Opus 5.6 Alto · Ultracode" e ritorno. È spento finché non lo accendi tu:

1. Apri **Impostazioni di Sistema > Privacy e sicurezza > Accessibilità** e attiva **Claude**. Se non è nell'elenco, aggiungilo con **+** dalla cartella Applicazioni.
2. In una chat della scheda Code scrivi `/promptgear switch on`. Se il permesso manca, te lo dice.

**Leggi qui prima di dare il permesso.** Accessibilità non vale solo per questo interruttore. Con quel permesso Claude, e i comandi e i plugin che esegue, possono cliccare e scrivere in qualsiasi app del tuo Mac. Se non lo vuoi, salta questa sezione: Promptgear sceglie UltraCode per ogni messaggio anche senza.

Quello che fa con il permesso sta in un solo file breve, [`hooks/ultracode-switch.js`](hooks/ultracode-switch.js): guarda solo l'app di Claude, apre il menu del modello, preme Ultracode, chiude il menu e rimette il cursore dove stavi scrivendo.

- **Solo quando c'è da cambiare.** Il menu si apre per circa un secondo mentre parte il messaggio. In quel secondo non scrivere. Se l'interruttore è già giusto, non preme niente.
- **Solo sulla chat che hai davanti.** Con un'altra chat sullo schermo, o due affiancate, non preme niente e usa le parole.
- **Se il clic non riesce**, il messaggio parte lo stesso e la scelta arriva a Claude a parole. Un aggiornamento dell'app che cambia il menu può bloccare il clic finché Promptgear non viene aggiornato.
- **Una valutazione sbagliata costa token.** Se giudica male un messaggio, UltraCode parte senza un tuo clic. Dopo un lavoro enorme l'interruttore resta acceso finché non valuta il tuo messaggio successivo.
- **Si ferma** con `/promptgear switch off`, e il permesso si toglie dalla stessa pagina delle Impostazioni di Sistema.

Provato su un solo Mac, con l'app in italiano. Le altre lingue sono state controllate solo sulle traduzioni dell'app.

## Tiene compatte le chat lunghe

Ogni richiesta rilegge tutta la chat. In una chat lunga è la parte più grossa di quello che paghi: su 400 miei prompt, a prezzi Opus, il 61% del costo era rilettura della chat.

Quando la conversazione supera i 150.000 token, senza contare il prompt di sistema e gli strumenti, Promptgear la compatta fra un turno e l'altro con il comando `/compact` di Claude Code. Il riassunto è scritto come un passaggio di consegne: l'obiettivo, le decisioni prese e le idee scartate, nomi, percorsi e numeri esatti, le tue regole, cosa è fatto e cosa viene dopo. Nient'altro.

- Parte dopo una risposta, mai a metà, e al massimo una volta per ogni tuo messaggio.
- Aspetta un turno su Sonnet o su un modello più forte, così il riassunto non lo scrive mai Haiku.
- La dimensione è stimata dal testo della conversazione, quindi il limite è approssimativo.
- `/promptgear compact 300k` sposta il limite. `/promptgear compact off` la spegne.
- Un riassunto resta un riassunto: un dettaglio fine dell'inizio di una chat può andare perso. Per una chat che deve conservare tutto, usa `/promptgear pause`.

## Cambia davvero

![Il grafico di una chat: Haiku, Sonnet, Sonnet, Fable e di nuovo Haiku](assets/run.it.png)

È una chat di prova sul motore vero di Claude Code, con un sostituto del menu dell'app (svolta in inglese, qui tradotta). Ogni punto è il modello che il motore ha dichiarato per quella risposta.

Qui conta un dettaglio: il cambio nel menu arriva al motore *dopo* che la prima richiesta è partita. Il turno comincia sul modello vecchio, poi tutta la chat viene scritta in cache una seconda volta sul nuovo. Promptgear mette la sua scelta anche sulle richieste, finché il motore non si allinea.

## Quanto fa risparmiare?

Due misure, entrambe contro Opus 5.5 tenuto fisso, a prezzi API. Con un abbonamento vanno lette come quota dei limiti del piano.

**Nove compiti di tutti i giorni, ognuno eseguito in tre modi in una chat nuova:** una traduzione, una didascalia, una mail, una correzione di testo, un bug, una piccola funzione, una spiegazione, una revisione, un crash da scovare.

| Impostazione | Costo | Token scritti |
|---|---|---|
| Opus 5.5 fisso a extra | 0,60 $ | 14.682 |
| Opus 5.5 fisso ad alto | 0,50 $ | 10.760 |
| Promptgear | 0,41 $ | 10.086 |

È il 32% in meno di Opus a extra e il 18% in meno di Opus ad alto, compreso il costo di leggere ogni prompt. Ogni compito è stato eseguito una volta sola per impostazione, e la qualità non è stata misurata. In uno dei nove, il crash, Promptgear è costato più di Opus ad alto. Un decimo compito, il restyling di una pagina, è andato su Opus ed è costato come Opus fisso ad alto (0,47 $ contro 0,48 $). La sua esecuzione a extra è fallita, quindi non è nella tabella.

**400 prompt veri da 37 chat lunghe, rigiocati** con le loro richieste vere e una cache separata per ogni modello.

| Impostazione | Costo per prompt | Rispetto a Opus fisso |
|---|---|---|
| Opus 5.5 fisso | 7,06 $ | |
| Solo modello e impegno | 6,86 $ | 2,9% in meno |
| Modello, impegno e compattazione | 5,06 $ | 28% in meno |

Nelle chat lunghe cambiare modello fa risparmiare poco: ogni modello ha la sua cache, quindi il primo passaggio a un modello riscrive la chat. Lì è la compattazione a tagliare il conto: i token in ingresso letti dal modello sono scesi del 34%.

Cosa non sono questi numeri: vengono dal lavoro di una sola persona. La simulazione tiene quello che Claude ha scritto nelle chat vere, quindi non conta quanto scrive in meno un modello più piccolo o un impegno più basso, e assume che ogni compattazione lasci un riassunto da 8.000 token. Un limite più basso fa risparmiare di più (31% a 60.000 token), uno più alto di meno (24% a 300.000). I tuoi saranno diversi. `/promptgear` ti mostra i tuoi.

## Quanto legge bene?

È stato provato su 183 messaggi scritti da agenti indipendenti che non hanno mai visto le regole, fra video, web, ufficio e testi, con dei tranelli: via libera di due parole, sfoghi lunghi attorno a una richiesta minuscola, nuovi tentativi, domande su un lavoro.

Sui 123 che non aveva mai visto ha scelto il modello atteso nell'81% dei casi, l'impegno entro un gradino sempre, e UltraCode giusto in tutti tranne uno. In due casi su 123 ha scelto un modello troppo debole. Quasi tutti gli altri errori sono un modello più forte del necessario, che costa di più e non rovina niente.

Dopo un ulteriore aggiustamento, fatto su quegli stessi messaggi, il modello atteso è salito all'89% sui 123 e al 91% su tutti i 183. Questi ultimi numeri non sono una prova su messaggi mai visti.

## Comandi

| | |
|---|---|
| `/promptgear` | cosa ha scelto, quanto ha risparmiato, cosa ha compattato |
| `/promptgear off` e `on` | ovunque |
| `/promptgear pause` | solo questa chat, `on` la riprende |
| `/promptgear keep effort`, `model`, `all`, `off` | tiene fermo il tuo effort o modello come li hai messi |
| `/promptgear ultracode off` e `on` | UltraCode automatico |
| `/promptgear switch on` e `off` | preme l'interruttore UltraCode nel menu (macOS, serve il permesso Accessibilità) |
| `/promptgear compact off`, `on`, `300k` | compattazione automatica e suo limite |

## Da sapere

- **Dove funziona.** Per cambiare modello e impegno serve la **scheda Code dell'app desktop di Claude**. Nel terminale e nella scheda Chat non li cambia.
- **Agisce senza chiedere.** Cambia modello e impegno, accende e spegne UltraCode e compatta da solo. È il suo scopo.
- **Due scelte costano di più, non di meno.** UltraCode può usare diverse volte i token di una risposta normale, e Fable costa il doppio di Opus per ogni token che legge da zero o che scrive, e uguale per una lettura da cache. I prezzi sono quelli di listino del 18 dicembre 2026, scritti nel codice. Sono riservati ai lavori più grandi.
- **Nelle chat lunghe cambiare ha un prezzo.** Il primo passaggio a un modello riscrive la chat nella cache di quel modello. Per 300.000 token: 0,30 $ su Haiku, 1,20 $ su Sonnet, 2,40 $ su Opus, 4,80 $ su Fable. Tornare indietro entro l'ora riscrive solo le parti nuove. Una chat già oltre i 200.000 token non passa a Fable da sola: il suo lavoro più duro resta su Opus a extra.
- **Cosa manda, e dove.** Per valutare un messaggio manda a Claude Sonnet, sul tuo account: il messaggio (i primi 3.000 caratteri), i tuoi ultimi tre messaggi (400 caratteri ciascuno), la fine dell'ultima risposta di Claude (1.500 caratteri) e i nomi dei file allegati. Non va da nessun'altra parte. Leggere un prompt richiede circa un secondo e costa circa un centesimo e mezzo a prezzi API.
- **Il registro.** `~/.claude/mods-logs/promptgear.log` tiene ogni scelta con una descrizione di otto parole al massimo. Puoi cancellarlo quando vuoi.
- **Si regola** in [`hooks/register.ts`](hooks/register.ts): la tabella `TIERS` e il testo in `ask`. I test si lanciano con `claude plugin test .`
- **Si toglie** con `claude plugin uninstall promptgear@promptgear`.

## Autore e licenza

Creato da **Andrea Pirazzini**, [andreapirazzini.it](https://andreapirazzini.it).

[Licenza Apache 2.0](LICENSE): puoi usarlo, modificarlo e condividerlo. Ogni copia deve mantenere il copyright e il file [NOTICE](NOTICE) con il nome dell'autore, e deve dire cosa è stato cambiato. Nessuno può spacciarlo per proprio.

Ogni release è firmata con l'attestazione di GitHub, quindi chiunque può verificare che un file arrivi da questo repository:

```bash
gh attestation verify promptgear.zip --repo Piraz96/promptgear
```

Promptgear è un progetto indipendente, non realizzato né approvato da Anthropic. Claude, Haiku, Sonnet, Opus e Fable sono nomi di prodotti Anthropic.
