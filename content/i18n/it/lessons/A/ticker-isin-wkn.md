---
title: "Ticker, ISIN e WKN: come si identifica un'azione"
summary: "Ogni azione ha dei codici che la identificano. Sapere che cosa indica ciascun codice ti aiuta a non comprare la cosa sbagliata."
translatedFrom: 2026-10-11
---

I nomi delle società non sono abbastanza precisi per negoziare: molte imprese hanno nomi simili, una stessa impresa può avere diversi tipi di azioni, e la stessa azione può essere negoziata in luoghi diversi. Per questo gli strumenti finanziari sono identificati da codici. Ne incontrerai tre.

## Il ticker

Un **ticker** (o simbolo) è un codice breve, di solito di poche lettere, che una Borsa usa per un'azione quotata. È ciò che vedi sulle schermate dei prezzi e sui grafici.

I ticker sono comodi ma **non sono unici a livello mondiale**: ogni Borsa assegna i propri, quindi la stessa impresa può avere ticker diversi su Borse diverse, e le stesse lettere possono indicare imprese diverse su Borse diverse. Per questo le piattaforme di grafici mostrano spesso la Borsa davanti al ticker, in un formato come `BORSA:TICKER` (ne parliamo nella Scuola dei grafici).

## L'ISIN: il codice internazionale

L'**ISIN** (International Securities Identification Number) identifica uno strumento finanziario preciso in tutto il mondo. Secondo l'agenzia di codifica austriaca OeKB, tutti gli strumenti negoziati in Borsa hanno bisogno di un ISIN. Ha sempre **12 caratteri**, composti da tre parti:

| Parte | Lunghezza | Significato |
|---|---|---|
| Codice Paese | 2 lettere | Il Paese dell'agenzia nazionale che ha assegnato l'ISIN, per esempio `AT` per l'Austria, `DE` per la Germania, `US` per gli Stati Uniti |
| Numero di base | 9 caratteri | Lettere e cifre scelte da quell'agenzia |
| Cifra di controllo | 1 cifra | Calcolata dagli altri 11 caratteri, così da poter individuare gli errori di battitura |

L'ISIN di un'azione austriaca ha quindi la forma `AT` + nove caratteri + una cifra di controllo. Il formato ISIN è uno standard internazionale (ISO 6166), e ogni Paese ha un'agenzia nazionale di codifica che li assegna.

> [!AUSTRIA]
> In Austria gli ISIN sono assegnati dalla **Oesterreichische Kontrollbank (OeKB)**. Gli strumenti finanziari austriaci hanno quindi di solito ISIN che iniziano con `AT`.

## Il WKN: il codice tedesco

Il **WKN** (Wertpapierkennnummer, «numero identificativo dello strumento finanziario») è un codice tedesco di sei caratteri. È più vecchio dell'ISIN, che lo ha in gran parte sostituito, ma lo vedrai ancora molto spesso presso banche e broker dei Paesi di lingua tedesca, Austria compresa. Per gli strumenti registrati in Germania, il WKN fa parte dell'ISIN.

![L'ISIN ha 12 caratteri: un codice Paese di due lettere, come AT per l'Austria, un numero di base di nove caratteri assegnato in Austria dall'OeKB e una cifra di controllo che rileva gli errori di battitura. Un ticker è un codice breve fissato da ogni borsa e non è univoco; il WKN è un codice tedesco di sei caratteri; l'ISIN è unico al mondo](../../../../lessons/A/img/isin-anatomy.svg)

## Perché ti riguarda

La stessa impresa può avere diversi strumenti: azioni ordinarie e privilegiate, azioni quotate in Paesi diversi, obbligazioni e prodotti emessi da banche che si limitano a *replicare* l'azione dell'impresa. I loro nomi possono sembrare quasi identici, ma ciascuno ha il proprio ISIN.

> [!EXAMPLE]
> Vuoi comprare azioni di un'impresa e ne cerchi il nome nell'app del tuo broker. Compaiono cinque risultati: due categorie di azioni, un'obbligazione e due prodotti bancari che scommettono sul prezzo dell'azione.
>
> Se confronti l'**ISIN** con quello indicato nella pagina investor relations dell'impresa stessa, sai esattamente quale è l'azione ordinaria che cercavi.

> [!MISTAKE] «Cerco per nome e prendo il primo risultato»
> È così che si finisce per comprare per sbaglio un'altra categoria di azioni, un prodotto in un'altra valuta o un prodotto bancario a leva. Prima di inserire un ordine, verifica sempre l'ISIN (e la Borsa e la valuta).

## Punti chiave

> [!TAKEAWAYS]
> - Un ticker è un codice breve di Borsa; non è unico tra le varie Borse.
> - L'ISIN è il codice internazionale univoco: 12 caratteri (Paese, numero di base, cifra di controllo).
> - In Austria gli ISIN sono assegnati dalla OeKB.
> - Il WKN è un codice tedesco di sei caratteri, ancora molto usato nei Paesi di lingua tedesca.
> - Verifica l'ISIN prima di comprare, così ottieni esattamente lo strumento che intendevi.
