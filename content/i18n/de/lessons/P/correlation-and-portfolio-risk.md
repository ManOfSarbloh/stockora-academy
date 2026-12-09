---
title: "Korrelation: warum eine Mischung weniger riskant sein kann als ihre Teile"
summary: Die Korrelation misst, ob sich Anlagen gemeinsam bewegen. Wer Anlagen kombiniert, die sich nicht im Gleichschritt bewegen, senkt die Volatilität des Portfolios. Die Mathematik, echte Daten und die Warnung, dass sich Korrelationen ändern.
translatedFrom: 2026-10-12
---

Der Einsteigerleitfaden der SEC erklärt, warum Streuung funktioniert: Die Renditen der wichtigsten Anlageklassen haben sich historisch **nicht gleichzeitig auf und ab bewegt**. Die **Korrelation** macht aus dieser Idee eine Zahl.

## Was Korrelation bedeutet

Die Korrelation misst, wie eng sich zwei Anlagen gemeinsam bewegen, auf einer Skala von **−1 bis +1**:

| Korrelation | Bedeutung |
|---:|---|
| +1 | Sie bewegen sich immer in dieselbe Richtung, im gleichen Verhältnis. Kein Streuungsnutzen. |
| 0 | Kein beständiger Zusammenhang. |
| −1 | Sie bewegen sich immer in entgegengesetzte Richtungen. |

Je niedriger die Korrelation, desto stärker verringert ihre Kombination das Risiko.

## Warum eine Mischung weniger schwankt

Sind zwei Anlagen nicht vollkommen korreliert, ist die Volatilität der Mischung **niedriger als der gewichtete Durchschnitt** ihrer Volatilitäten.

> [!EXAMPLE] Aktien und Anleihen, 1928–2025
> Aus Damodarans jährlichen US-Daten (eigene Berechnung):
> - Volatilität des S&P 500: **19,4 %**. Volatilität 10-jähriger Staatsanleihen: **7,9 %**.
> - Gewichteter Durchschnitt für eine 60/40-Mischung: 0,6 × 19,4 % + 0,4 × 7,9 % = **14,8 %**.
> - Tatsächliche Volatilität einer jährlich rebalancierten 60/40-Mischung: **12,1 %**.
>
> Die Korrelation zwischen den Jahresrenditen von Aktien und Anleihen über den ganzen Zeitraum lag nahe **null (0,02)**, also war die Mischung viel ruhiger als ihre Teile.

Die Formel für zwei Anlagen, für alle, die Mathematik mögen:

**σ²(Portfolio) = w₁²σ₁² + w₂²σ₂² + 2·w₁·w₂·ρ·σ₁·σ₂**

wobei w die Gewichte, σ die Volatilitäten und ρ die Korrelation sind. Mit ρ unter 1 schrumpft der letzte Term und damit das Risiko des Portfolios.

![US-Daten 1928–2025: Volatilität des S&P 500 19,4 %, 10-jährige Staatsanleihen 7,9 %; der gewichtete Durchschnitt für eine 60/40-Mischung wäre 14,8 %, die tatsächliche Volatilität einer jährlich ausgeglichenen 60/40-Mischung lag aber bei 12,1 %, weil die Korrelation nahe null war (0,02)](../../../../lessons/P/img/mix-60-40-volatility.svg)

## Korrelationen ändern sich

Die Korrelation ist kein festes Naturgesetz. In denselben Daten:

- 1928–1999: Korrelation zwischen Aktien und Anleihen etwa **+0,15**.
- 2000–2025: etwa **−0,36**: Anleihen stiegen oft, wenn Aktien fielen, wie 2008 (+20,1 % gegenüber −36,6 %).
- Doch **2022** fielen beide um etwa 18 % (Kategorie K).

Die FMA macht einen verwandten Punkt zum Home Bias: Anlagen im selben Heimatmarkt sind meist stärker miteinander korreliert als international gestreute Anlagen (Kategorie O).

> [!WARNING] In einer Panik können Korrelationen sprunghaft steigen
> In schweren Krisen fallen viele riskante Anlagen meist gemeinsam. Ein Portfolio aus Aktien vieler Sektoren fällt in einem marktweiten Crash trotzdem. Nur Anlagen, die sich wirklich anders verhalten, etwa hochwertige Staatsanleihen oder Bargeld, haben solche Rückgänge meist abgefedert, und nicht immer.

## Praktischer Nutzen

- Wenn du eine Anlage hinzufügst, frag: Verhält sie sich **anders** als das, was ich schon besitze? Ein weiterer Aktienfonds mit großen Unternehmen wahrscheinlich nicht.
- **Bargeld und hochwertige Anleihen** sind die klassischen Streuungsbausteine für Aktienportfolios.
- Aus kurzen Zeiträumen geschätzte Korrelationen sind unzuverlässig; bevorzuge lange Datenreihen und rechne mit Überraschungen.

## Das Wichtigste in Kürze

> [!TAKEAWAYS]
> - Die Korrelation (−1 bis +1) misst, wie eng sich Anlagen gemeinsam bewegen.
> - Bei einer Korrelation unter +1 schwankt eine Mischung weniger als der gewichtete Durchschnitt ihrer Teile.
> - US-Daten 1928–2025: Aktien 19,4 %, Anleihen 7,9 %, 60/40-Mischung nur 12,1 % Volatilität.
> - Korrelationen ändern sich mit der Zeit: seit 2000 im Schnitt negativ, aber 2022 fielen Aktien und Anleihen gemeinsam.
> - In Krisen fallen riskante Anlagen oft gemeinsam.
