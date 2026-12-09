---
title: "Les rendements ajustés du risque : le ratio de Sharpe"
summary: "Un rendement plus élevé n'est impressionnant que s'il n'a pas exigé beaucoup plus de risque. Le ratio de Sharpe, décrit par l'économiste William F. Sharpe, mesure le rendement excédentaire par unité de risque. Comment le calculer et l'utiliser, et ses limites."
translatedFrom: 2026-10-12
---

Le fonds A a rapporté 12 % par an, le fonds B 9 %. A est-il meilleur ? Pas forcément. Si A a obtenu son rendement en prenant beaucoup plus de risque, B était peut-être la meilleure affaire. Les mesures **ajustées du risque** mettent le rendement en rapport avec le risque.

## Le ratio de Sharpe

L'économiste de Stanford William F. Sharpe a décrit ce ratio dans un article de 1994. Sous sa forme habituelle :

**Ratio de Sharpe = (rendement du placement − rendement d'une référence) ÷ écart type de cette différence**

La référence est généralement un placement **sans risque**, comme les bons d'État à court terme. La différence est le **rendement excédentaire** : ce que vous avez gagné pour avoir pris un risque. Sharpe explique que le ratio indique le **rendement différentiel par unité de risque** qui lui est associé.

> [!EXAMPLE] Comparer deux fonds
> Taux sans risque : 3 %.
> - **Fonds A :** rendement 12 %, volatilité 20 %. Sharpe = (12 − 3) ÷ 20 = **0,45**.
> - **Fonds B :** rendement 9 %, volatilité 10 %. Sharpe = (9 − 3) ÷ 10 = **0,60**.
>
> B a obtenu plus de rendement par unité de risque. Avec un emprunt modéré, ou en mélangeant B avec un fonds plus risqué, un investisseur pourrait en principe atteindre le niveau de risque de A avec un rendement attendu plus élevé. Pour la plupart des investisseurs privés, la leçon pratique est plus simple : le rendement supplémentaire de A a coûté cher en risque.

(Par souci de simplicité, cet exemple utilise la volatilité propre de chaque fonds, comme c'est courant en pratique.)

![Avec un taux sans risque de 3 % : le fonds A rapporte 12 % avec 20 % de volatilité, un ratio de Sharpe de (12 − 3) ÷ 20 = 0,45 ; le fonds B rapporte 9 % avec 10 % de volatilité, un ratio de Sharpe de (9 − 3) ÷ 10 = 0,60, plus de rendement par unité de risque](../../../../lessons/P/img/sharpe-two-funds.svg)

## Des exemples de long terme

D'après les données annuelles américaines de Damodaran, 1928–2025, avec les bons du Trésor à 3 mois comme référence sans risque (calcul propre, données annuelles) :

| Portefeuille | Rendement excédentaire moyen | Volatilité du rendement excédentaire | Ratio de Sharpe |
|---|---:|---:|---:|
| S&P 500 | 8,4 % | 19,7 % | 0,43 |
| 60 % actions / 40 % obligations | 5,6 % | 12,3 % | 0,46 |
| Obligations du Trésor à 10 ans | 1,4 % | 7,6 % | 0,18 |

Le mélange 60/40 a rapporté moins que les actions seules, mais un peu **plus par unité de risque**, grâce au bénéfice de la diversification (leçon 4).

## Les limites

- **La volatilité n'est pas tout le risque.** Le ratio traite de la même façon les oscillations à la hausse et à la baisse, et ignore les pertes catastrophiques rares (leçon 2).
- **Les ratios passés ne prédisent pas les ratios à venir.** Un ratio de Sharpe élevé sur une courte période peut relever de la chance.
- **Les stratégies au risque extrême caché**, comme la vente d'options (catégorie N), peuvent afficher des rendements réguliers et un ratio de Sharpe élevé jusqu'à une grosse perte.
- **Comparez ce qui est comparable :** même période, même devise, même référence, même fréquence des données.

> [!TIP] Où le trouver
> Les fiches de fonds et les fournisseurs de données indiquent souvent la volatilité et parfois le ratio de Sharpe. Vérifiez sur quelle période et par rapport à quel taux sans risque il a été calculé.

## À retenir

> [!TAKEAWAYS]
> - Les mesures ajustées du risque mettent le rendement en rapport avec le risque pris.
> - Ratio de Sharpe = rendement excédentaire par rapport à une référence sans risque ÷ son écart type (William Sharpe).
> - Un fonds au rendement plus faible peut avoir un meilleur ratio de Sharpe s'il a pris beaucoup moins de risque.
> - Données américaines 1928–2025 : actions environ 0,43, mélange 60/40 environ 0,46.
> - Le ratio ignore les pertes extrêmes rares et dépend fortement de la période choisie.
