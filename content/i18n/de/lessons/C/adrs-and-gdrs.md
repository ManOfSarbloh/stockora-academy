---
title: "ADRs und GDRs: ausländische Aktien in einer anderen Hülle"
summary: Hinterlegungsscheine erlauben Anlegern, Aktien ausländischer Unternehmen an ihrem Heimatmarkt und in ihrer Heimatwährung zu handeln, über eine Bank in der Mitte.
translatedFrom: 2026-10-11
---

Angenommen, die Aktien eines Unternehmens notieren nur in seinem Heimatland, in seiner Heimatwährung. Anleger anderswo wollen es vielleicht besitzen, aber Aktien an einer ausländischen Börse zu kaufen kann kompliziert sein. **Hinterlegungsscheine** (Depositary Receipts) sind eine Lösung.

## Wie ein ADR funktioniert

Ein **American Depositary Receipt (ADR)** ist ein in den USA gehandeltes Zertifikat, das Aktien eines **nicht-amerikanischen Unternehmens** verbrieft. Die Struktur funktioniert so:

1. Eine US-**Depotbank** verwahrt echte Aktien des ausländischen Unternehmens.
2. Die Bank gibt Scheine aus (ADRs, auch American Depositary Shares, ADSs), die diese Aktien verbriefen.
3. Die ADRs werden in den USA in **US-Dollar** gehandelt, US-Anleger müssen also nicht selbst in einer Fremdwährung handeln.

Ein ADR muss nicht einer Aktie entsprechen: Es wird ein festes Verhältnis festgelegt, zum Beispiel ein ADR = zwei Aktien oder ein ADR = ein Zehntel einer Aktie, oft damit der Preis typischen US-Aktienkursen ähnelt.

> [!EXAMPLE]
> Die Aktien eines Unternehmens notieren in seinem Heimatmarkt umgerechnet bei **4 $**. Die Depotbank legt ein Verhältnis von **1 ADR = 10 Aktien** fest.
>
> Ein ADR sollte also bei etwa 10 × 4 $ = **40 $** notieren, abgesehen von kleinen Unterschieden durch Gebühren, Wechselkurse und Zeitpunkte.

![Bei einem Verhältnis von 1 ADR = 10 Aktien und einem Aktienkurs von rund $ 4 im Heimatmarkt sollte ein ADR bei rund $ 40 notieren, abgesehen von kleinen Abweichungen durch Gebühren, Wechselkurse und Zeitpunkt](../../../../lessons/C/img/adr-ratio.svg)

## Gesponserte und nicht gesponserte ADRs

- **Gesponsert:** Das ausländische Unternehmen arbeitet selbst mit der Depotbank zusammen, die zum Beispiel Dividenden und Mitteilungen an die Aktionäre weitergibt.
- **Nicht gesponsert:** Das ADR wird ohne Mitwirkung des Unternehmens aufgesetzt, etwa von einem Broker-Dealer, der einen US-Handel schaffen will. Weil das Unternehmen nicht beteiligt ist, sind Leistungen wie die Weitergabe von Aktionärsmitteilungen vielleicht nicht geregelt.

## GDRs

**Global Depositary Receipts (GDRs)** folgen derselben Idee, richten sich aber meist an Anleger in mehreren Ländern statt nur in den USA.

## Risiken und Kosten, die du im Blick behalten solltest

- Das **Währungsrisiko** bleibt: Das ADR hat einen Dollarkurs, aber das Unternehmen dahinter verdient sein Geld in seiner eigenen Währung. Fällt diese Währung gegenüber dem Dollar, fällt auch der ADR-Kurs (Kategorie L).
- **Gebühren:** Depotbanken verlangen von ADR-Inhabern Verwahrgebühren (auch Depositary Services Fees) für ihre Arbeit.
- **Steuern:** Dividenden werden vielleicht zuerst im Heimatland des Unternehmens besteuert (Kategorie Q).
- **Rechte:** Deine Stimm- und anderen Rechte hängen vom Hinterlegungsvertrag ab.

> [!MISTAKE] „Ein ADR ist ein US-Unternehmen“
> Ein ADR wird in den USA gehandelt, aber das Geschäft dahinter ist ausländisch, mit ausländischen Rechnungslegungsregeln, einer ausländischen Wirtschaft und einer ausländischen Währung.

## Das Wichtigste in Kürze

> [!TAKEAWAYS]
> - Ein ADR verbrieft Aktien eines nicht-amerikanischen Unternehmens, die eine US-Depotbank verwahrt, gehandelt in US-Dollar.
> - Ein festes Verhältnis verbindet ADRs mit den zugrunde liegenden Aktien.
> - Bei gesponserten ADRs ist das Unternehmen beteiligt; nicht gesponserte werden ohne seine Mitwirkung aufgesetzt.
> - GDRs funktionieren ähnlich für Anleger in mehreren Ländern.
> - Währungsrisiko, Gebühren und ausländische Steuern bleiben.
