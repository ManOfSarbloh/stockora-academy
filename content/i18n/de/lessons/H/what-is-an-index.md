---
title: Was ein Index ist und wie er gebaut wird
summary: Ein Index fasst die Kurse einer Gruppe von Aktien in einer Zahl zusammen. Wie er seine Mitglieder gewichtet, entscheidet, was er wirklich misst.
translatedFrom: 2026-10-11
---

Ein **Aktienindex** ist eine Zahl, die die Kurse einer ausgewählten Gruppe von Aktien abbildet. Er beantwortet Fragen wie „Wie ist es heute den größten Unternehmen Österreichs ergangen?“ mit einer Zahl. Indizes sind auch die Grundlage von Indexfonds und ETFs (später in diesem Thema).

## Das Rezept eines Index

Jeder Index hat Regeln, die drei Fragen beantworten:

1. **Welche Aktien sind enthalten?** Zum Beispiel die größten und meistgehandelten Aktien eines Landes.
2. **Wie viel zählt jede (Gewichtung)?**
3. **Wann wird er überprüft?** Mitglieder werden zu festen Terminen aufgenommen und entfernt (Kategorie E).

## Gewichtungsmethoden

**Nach Marktkapitalisierung gewichtet:** Größere Unternehmen zählen mehr. Das Gewicht jeder Aktie ist ihr Marktwert (Kurs × Anzahl der Aktien) geteilt durch die Summe aller Mitglieder. Die meisten großen Indizes funktionieren so.

> [!AUSTRIA]
> Der ATX ist der Leitindex der Wiener Börse mit den rund 20 liquidesten Aktien, gewichtet nach Marktwert. Er wird in Echtzeit berechnet.

**Streubesitzbereinigt:** Die meisten Indizes nach Marktkapitalisierung zählen nur die Aktien, die tatsächlich handelbar sind (den **Streubesitz**), nicht die Pakete von Gründern, Staaten oder strategischen Eigentümern.

**Preisgewichtet:** Aktien zählen nach ihrem **Kurs je Aktie**, unabhängig von der Größe des Unternehmens. Eine Aktie zu 200 € zählt zehnmal so viel wie eine zu 20 €. Der **Dow Jones Industrial Average** (30 US-Blue-Chips) und der japanische **Nikkei 225** sind preisgewichtet.

**Gleichgewichtet:** Jedes Mitglied zählt gleich viel, unabhängig von der Größe. Kleine Mitglieder zählen also so viel wie Riesen.

> [!EXAMPLE]
> Ein Index hat zwei Unternehmen:
>
> | | Aktienkurs | Aktien | Marktwert |
> |---|---|---|---|
> | Groß AG | 20 € | 9.000.000 | 180 Mio. € |
> | Klein AG | 200 € | 100.000 | 20 Mio. € |
>
> - **Nach Marktkapitalisierung:** Groß AG macht 90 % aus, Klein AG 10 %.
> - **Preisgewichtet:** Klein AG zählt zehnmal so viel wie Groß AG (200 € gegenüber 20 €), macht also etwa 91 % des Index aus, obwohl sie das viel kleinere Unternehmen ist.
> - **Gleichgewichtet:** 50 % / 50 %.
>
> Steigt Klein AG um 10 % und bleibt Groß AG gleich, steigt der Index nach Marktkapitalisierung um 1 %, der preisgewichtete Index um etwa 9 % und der gleichgewichtete um 5 %.

![Groß AG (Marktwert 180 Mio. €, Kurs € 20) und Klein AG (20 Mio. €, Kurs € 200): nach Marktwert gewichtet 90 % und 10 %, nach Kurs rund 9 % und 91 %, gleich gewichtet je 50 %. Steigt Klein AG um 10 %, steigt der Index um 1 %, rund 9 % oder 5 %](../../../../lessons/H/img/index-weighting-three-ways.svg)

## Andere „smarte“ Gewichtungen

Manche Indizes werden nach anderen Regeln gewichtet, etwa nach Dividenden, Umsätzen oder Volatilität. Die FINRA nennt das **Smart-Beta**-Ansätze und warnt, dass ihre Renditen stark von Indizes nach Marktkapitalisierung abweichen können und manche konzentrierter sind (siehe die Lektion über Faktor-ETFs).

> [!MISTAKE] „Der Index sagt mir, wie sich der ganze Markt entwickelt hat“
> Ein Index zeigt nur, wie sich *seine* Mitglieder entwickelt haben, nach *seiner* Gewichtung. Ein preisgewichteter Index aus 30 Aktien und ein Index nach Marktkapitalisierung aus 500 Aktien können am selben Tag ganz unterschiedliche Geschichten erzählen.

## Das Wichtigste in Kürze

> [!TAKEAWAYS]
> - Ein Index bildet eine ausgewählte Gruppe von Aktien nach festen Regeln ab.
> - Die meisten großen Indizes sind nach streubesitzbereinigter Marktkapitalisierung gewichtet: Größere Unternehmen zählen mehr.
> - Dow Jones und Nikkei 225 sind preisgewichtet: Teure Aktien zählen mehr.
> - Gleichgewichtete und andere „Smart-Beta“-Indizes folgen anderen Regeln und verhalten sich anders.
