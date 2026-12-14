---
title: "Screener e dati: utili, ma verifica i numeri"
summary: "Gli stock screener filtrano in pochi secondi migliaia di azioni in base a criteri come il rapporto P/E o il rendimento da dividendo. Ma i dati alla base possono essere differiti, non rettificati, nella valuta sbagliata o semplicemente errati. Come funzionano gli screener e una lista di controllo per i dati su cui fai affidamento."
translatedFrom: 2026-10-14
---

## Che cosa fa uno screener

Uno **screener** filtra un elenco di titoli in base ai criteri che scegli, per esempio:

- capitalizzazione di mercato sopra 1 miliardo di euro;
- rapporto P/E sotto 15 (categoria I);
- rendimento da dividendo sopra il 3% (categoria G);
- quotata in Europa, in un determinato settore (categoria C).

In pochi secondi migliaia di azioni diventano una breve lista. È il punto di forza di uno screener: fa risparmiare tempo. Il suo punto debole è che **conosce solo i numeri che gli vengono forniti**, e non può dirti perché un'azione supera il filtro.

> [!EXAMPLE] Perché un'azione «a buon mercato» costa poco (immaginario)
> Uno screening per P/E sotto 8 e rendimento da dividendo sopra il 7% restituisce una società. Leggendo i suoi rendiconti si scopre che l'utile dell'anno scorso comprendeva una plusvalenza una tantum dalla vendita di una divisione, e il dividendo è stato pagato con quella. L'anno prossimo entrambi i dati probabilmente scenderanno. Lo screening ha trovato un numero, non un affare (categoria I, segnali d'allarme).

![Uno screener trasforma migliaia di azioni in una breve lista in pochi secondi, con filtri come un rapporto P/E sotto 15, un rendimento da dividendo sopra il 3%, la quotazione in Europa e un determinato settore. Superare un filtro è un punto di partenza per la ricerca, non una conclusione. Prima di fidarti di un numero, controllane fonte, data, definizione, valuta e unità, e confrontalo con la relazione annuale della società](../../../../lessons/W/img/screener-short-list.svg)

## Dove i dati sbagliano

| Problema | Che cosa succede | Come verificare |
|---|---|---|
| **Ritardo** | I prezzi sono vecchi di minuti o di un giorno | Cerca un orario o un'indicazione «differito» (lezione 1) |
| **Serie storica non rettificata** | Un frazionamento sembra un crollo; i rendimenti sono sbagliati | Verifica le rettifiche per frazionamenti o dividendi (categorie J e V) |
| **Valuta** | Dati in dollari mescolati con dati in euro | Verifica la valuta di ogni dato |
| **Titolo sbagliato** | Dati di un'altra categoria di azioni o di un'altra quotazione | Fai corrispondere l'**ISIN** (categoria A) |
| **Fondamentali superati** | Rapporti basati su rendiconti vecchi | Verifica la data dell'ultimo rendiconto usato |
| **Definizioni diverse** | «P/E» con utile comunicato o rettificato | Leggi come il fornitore definisce ogni dato (categoria I) |

## La distorsione da sopravvivenza

Molte banche dati elencano solo le società che **esistono oggi**. Se ci provi una strategia, le società fallite o acquisite spariscono dalla storia, il che fa sembrare i risultati migliori di quanto siano stati davvero (categoria J).

## Una lista di controllo per i numeri su cui fai affidamento

1. **Fonte:** da dove viene originariamente il dato (lezione 2)?
2. **Data:** a quando si riferisce?
3. **Definizione:** come è calcolato?
4. **Valuta e unità:** euro o dollari, milioni o miliardi?
5. **Verifica incrociata:** il rendiconto della società stessa mostra lo stesso dato?

> [!TIP] La relazione annuale è il riferimento
> La guida per principianti della SEC spiega come leggere direttamente i documenti contabili. Quando un dato di uno screener sembra sorprendente, apri il rendiconto della società e verifica.

## Punti chiave

> [!TAKEAWAYS]
> - Gli screener filtrano rapidamente molte azioni ma conoscono solo i numeri che ricevono.
> - Un'azione che supera un filtro è un punto di partenza per la ricerca, non una conclusione.
> - Verifica ritardo, rettifiche, valuta, l'ISIN corretto, la data dei dati e le definizioni.
> - Le banche dati delle società di oggi possono soffrire di distorsione da sopravvivenza.
> - Verifica i dati importanti con i rendiconti della società stessa.
