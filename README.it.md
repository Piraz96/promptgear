<p align="center">
  <a href="README.md"><img src="assets/lang-en-off.png" height="40" alt="English"></a>
  <a href="README.it.md"><img src="assets/lang-it-on.png" height="40" alt="Italiano"></a>
</p>

![Promptgear legge ogni richiesta e sposta la leva su Haiku, Sonnet, Opus o Fable](assets/hero.it.webp)

# Promptgear

**Risparmia token senza pensarci.** Promptgear è il cambio automatico per Claude: tu scrivi, lui legge la richiesta e porta l'app desktop di Claude sul modello giusto **e** sull'impegno giusto, prima che parta la risposta.

## Il problema

Di solito si sceglie un modello e un impegno e si lascia tutto lì. Così "che ore sono a Tokyo?" gira sullo stesso motore grande di un rifacimento completo. Paghi potenza che quel lavoro non chiedeva e i limiti del piano finiscono prima.

Abbassarlo a mano funziona, finché ti dimentichi di rialzarlo e il lavoro difficile viene male.

## L'idea

Nessun modello fisso, nessun impegno fisso. Ogni messaggio ha i suoi, scelti in automatico: i lavori piccoli vanno in piccolo, quelli difficili in grande, poi si scala di nuovo.

![Haiku: domande secche. Sonnet: testi, deploy, bug chiari. Opus: architettura, design, video. Fable: ricerca profonda e interi prodotti](assets/gears.it.png)

La stessa risposta da 1.000 token, a prezzi API:

| Modello | Costo in uscita |
|---|---|
| Haiku 5.5 | 0,0005 $ (0,0025 $ nei prompt oltre 100k token) |
| Sonnet 5.5 | 0,01 $ |
| Opus 5.5 | 0,02 $ |
| Fable 5.2 | 0,04 $ |

Un impegno più basso vuol dire anche meno ragionamento e meno chiamate agli strumenti, quindi meno token. In una chat lunga cambiare modello non è gratis: vedi [Fa risparmiare token?](#fa-risparmiare-token) per capire quando conviene e quando no.

## Installazione

```bash
claude plugin marketplace add Piraz96/promptgear
claude plugin install promptgear@promptgear
```

Apri una chat nuova nella scheda **Code** dell'app desktop di Claude. Fatto.

Non usi il terminale? Incolla questo a Claude nella scheda Code: *"Installa il plugin promptgear dal marketplace GitHub Piraz96/promptgear"*.

## Modello e impegno sono due scelte separate

Un push è semplice ma va controllato, quindi prende Sonnet con un po' di cura. Correggere una parola resta una cosa piccola anche dopo ore di lavoro difficile.

## Legge la conversazione, non solo il messaggio

"Ok, vai" da solo non dice niente. Promptgear guarda i tuoi ultimi tre messaggi e la fine dell'ultima risposta di Claude: due parole che danno il via a un grande rifacimento prendono un motore grande.

- **"Grazie"** non sposta niente.
- **"Riprova"** vuol dire che il tentativo è fallito, quindi l'impegno sale.
- **Un messaggio scritto mentre Claude lavora** può far salire di marcia, mai scendere, così non indebolisce il lavoro in corso.
- **Quello che scrivi tu vince.** "Usa Opus", "effort alto", oppure `ultracode` in fondo.

## Cambia davvero

![Il grafico di una chat: Haiku, Sonnet, Sonnet, Fable e di nuovo Haiku](assets/run.it.png)

È una chat di prova sul motore vero di Claude Code, con un sostituto del menu dell'app (svolta in inglese, qui tradotta). Ogni punto è il modello che il motore ha dichiarato per quella risposta.

Qui conta un dettaglio: il cambio nel menu arriva al motore *dopo* che la prima richiesta è partita. Il turno comincia sul modello vecchio, poi tutta la chat viene scritta in cache una seconda volta sul nuovo. Promptgear mette la sua scelta anche sulle richieste, finché il motore non si allinea.

## Fa risparmiare token?

Di solito sì, e te lo dice. `/promptgear` mostra ogni scelta, il costo stimato rispetto a restare su Opus, i token scritti per prompt e i limiti del piano giorno per giorno.

La parte onesta: ogni modello ha la sua cache, quindi il primo passaggio a un modello in una chat lunga riscrive il contesto. A prezzi API, per una chat da 300.000 token:

| Primo passaggio a | Riscrivere la chat | Ogni richiesta dopo la rilegge per |
|---|---|---|
| Haiku 5.5 | 0,30 $ | 0,015 $ |
| Sonnet 5.5 | 1,20 $ | 0,03 $ |
| Opus 5.5 | 2,40 $ | 0,06 $ |
| Fable 5.2 | 4,80 $ | 0,06 $ |

Tornare a un modello entro l'ora riscrive solo le parti nuove. Quindi Promptgear conviene soprattutto nelle chat corte e medie, e sui lavori veri in quelle lunghe. Una singola domanda banale dentro una chat enorme su Opus può costare di più su Haiku. La stima di `/promptgear` conta queste riscritture a proprio sfavore.

Leggere un prompt richiede circa un secondo e circa un centesimo a prezzi API. Con un abbonamento conta nei limiti del piano.

## Quanto legge bene?

Su 60 prompt veri con la loro conversazione, confrontati con Opus 5.5 a impegno alto sullo stesso compito, ha scelto lo stesso modello 48 volte e uno più debole 3 volte. I prompt erano quasi tutti in italiano, dal lavoro quotidiano di una persona. Con altri i numeri saranno diversi.

## Comandi

| | |
|---|---|
| `/promptgear` | cosa ha scelto e quanto ha risparmiato |
| `/promptgear off` e `on` | ovunque |
| `/promptgear pause` | solo questa chat, `on` la riprende |

## Da sapere

- Funziona nella **scheda Code dell'app desktop di Claude**. Nel terminale e nella scheda Chat resta ferma.
- Cambia modello e impegno **senza chiedere**. È il suo scopo.
- Per valutare il prompt lo manda, con un pezzetto di conversazione, a Claude Sonnet sul tuo account. Non va da nessun'altra parte.
- Un registro locale, `~/.claude/mods-logs/promptgear.log`, tiene le scelte con una descrizione di otto parole al massimo.
- Si regola in [`hooks/register.ts`](hooks/register.ts): la tabella `TIERS` e il testo in `ask`. I test si lanciano con `claude plugin test .`
- Si toglie con `claude plugin uninstall promptgear@promptgear`.

## Autore e licenza

Creato da **Andrea Pirazzini**, [andreapirazzini.it](https://andreapirazzini.it).

[Licenza Apache 2.0](LICENSE): puoi usarlo, modificarlo e condividerlo. Ogni copia deve mantenere il copyright e il file [NOTICE](NOTICE) con il nome dell'autore, e deve dire cosa è stato cambiato. Nessuno può spacciarlo per proprio.

Ogni release è firmata con l'attestazione di GitHub, quindi chiunque può verificare che un file arrivi da questo repository:

```bash
gh attestation verify promptgear.zip --repo Piraz96/promptgear
```

Promptgear è un progetto indipendente, non realizzato né approvato da Anthropic. Claude, Haiku, Sonnet, Opus e Fable sono nomi di prodotti Anthropic.
