---
title: "Compensation et règlement-livraison : ce qui se passe après une transaction"
summary: "Une transaction est conclue en une fraction de seconde, mais l'argent et les actions changent de mains plus tard. Les contreparties centrales et les dépositaires veillent à ce que cela se fasse en toute sécurité, selon un calendrier fixe comme T+1 ou T+2."
translatedFrom: 2026-10-11
---

Quand votre ordre d'achat est exécuté, la transaction est conclue, mais vous ne possédez pas encore les actions, et le vendeur n'a pas encore votre argent. Cet échange a lieu un peu plus tard, en deux étapes appelées **compensation** (clearing) et **règlement-livraison** (settlement).

## La compensation : s'assurer que la transaction aura lieu

La **compensation** couvre tout ce qui se passe entre la transaction et son dénouement final : confirmer les détails, calculer qui doit quoi et gérer le risque qu'une des parties ne livre pas.

Sur de nombreuses Bourses, une **contrepartie centrale (CCP)** s'interpose dans chaque transaction : elle devient **l'acheteur de chaque vendeur et le vendeur de chaque acheteur**. Si une partie fait défaut, la contrepartie centrale veille quand même à ce que l'autre reçoive son dû. Pour pouvoir le faire, elle collecte des garanties (des marges) auprès de ses membres.

> [!AUSTRIA]
> Pour la Bourse de Vienne, la contrepartie centrale est **CCP Austria (CCP.A)**, créée par l'OeKB et la Wiener Börse. Elle agit comme contrepartie centrale pour toutes les transactions de la Bourse de Vienne depuis le 1er janvier 2005. Le règlement-livraison a lieu chez **OeKB CSD**, le dépositaire central de titres autrichien.

## Le règlement-livraison : les actions et l'argent changent de mains

Le **règlement-livraison** est l'échange effectif : les actions sont transférées sur le compte de l'acheteur et l'argent sur celui du vendeur, auprès du dépositaire central de titres (DCT). Cela se fait « livraison contre paiement » : les actions ne sont livrées que si l'argent est payé, et inversement.

## T+1, T+2 : le cycle de règlement

Le délai entre la date de la transaction (**T**) et la date de règlement s'appelle le **cycle de règlement**.

- **T+2** signifie un règlement deux jours ouvrés après la transaction.
- **T+1** signifie un jour ouvré après la transaction.

> [!EXAMPLE]
> Vous achetez des actions un **lundi** (T).
>
> - En **T+2**, la transaction est réglée le **mercredi** : c'est alors que les actions sont définitivement à vous et que le vendeur reçoit l'argent.
> - En **T+1**, elle est réglée le **mardi**.
>
> Si le mardi est un jour férié, le règlement est reporté au jour ouvré suivant.

Pourquoi ne pas régler instantanément ? Dans de nombreux pays, les banques, les courtiers et les teneurs de compte ont besoin de temps pour confirmer les détails, organiser le change et transférer les titres. Des cycles plus courts réduisent le risque (moins de choses peuvent mal tourner entre-temps), mais laissent moins de temps pour corriger les erreurs.

| Marché | Cycle de règlement standard (octobre 2026) |
|---|---|
| États-Unis | **T+1** depuis le 28 mai 2024 |
| Union européenne (dont Vienne) | **T+2**, passage à **T+1 le 11 octobre 2027** (règlement (UE) 2025/2075) |

> [!VERIFY]
> Les cycles de règlement évoluent sur plusieurs marchés. Vérifiez les règles en vigueur sur le marché où vous négociez.

> [!MISTAKE] « La transaction est terminée dès que mon ordre est exécuté »
> L'exécution, c'est l'accord. La transaction n'est achevée qu'au règlement, un ou deux jours ouvrés plus tard. Votre courtier affiche généralement la nouvelle position tout de suite, mais certaines choses, comme le droit à un prochain dividende (catégorie V), dépendent de ces dates.

![Une opération passée le lundi est réglée le mardi en T+1, le cycle des États-Unis depuis le 28 mai 2024, et le mercredi en T+2, le cycle de l’UE, Vienne comprise, jusqu’au passage à T+1 le 11 octobre 2027](../../../../lessons/D/img/settlement-t1-t2.svg)

## À retenir

> [!TAKEAWAYS]
> - La compensation confirme une transaction et gère le risque de défaillance ; le règlement-livraison est l'échange final des actions et de l'argent.
> - Une contrepartie centrale devient l'acheteur de chaque vendeur et le vendeur de chaque acheteur.
> - Le règlement-livraison a lieu auprès d'un dépositaire central de titres, livraison contre paiement.
> - Les États-Unis règlent en T+1 depuis mai 2024 ; l'UE passe de T+2 à T+1 le 11 octobre 2027.
