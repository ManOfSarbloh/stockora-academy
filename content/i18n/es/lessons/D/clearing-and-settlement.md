---
title: "Compensación y liquidación: qué pasa después de una operación"
summary: Una operación se cierra en una fracción de segundo, pero el dinero y las acciones cambian de manos después. Las entidades de contrapartida central y los depositarios se aseguran de que ocurra de forma segura, con un calendario fijo como T+1 o T+2.
translatedFrom: 2026-10-11
---

Cuando se ejecuta tu orden de compra, la operación queda acordada, pero todavía no eres dueño de las acciones, y el vendedor todavía no tiene tu dinero. Ese intercambio ocurre un poco después, en dos pasos llamados **compensación** (clearing) y **liquidación** (settlement).

## Compensación: asegurarse de que la operación se cumpla

La **compensación** abarca todo lo que hay entre la operación y su cumplimiento final: confirmar los detalles, calcular quién debe qué y gestionar el riesgo de que una parte no entregue.

En muchas bolsas, una **entidad de contrapartida central (ECC, en inglés CCP)** se interpone en cada operación: se convierte en el **comprador de cada vendedor y el vendedor de cada comprador**. Si una parte incumple, la ECC se asegura igualmente de que la otra reciba lo que se le debe. Para poder hacerlo, cobra garantías (márgenes) a sus miembros.

> [!AUSTRIA]
> En la Bolsa de Viena, la entidad de contrapartida central es **CCP Austria (CCP.A)**, creada por el OeKB y la Wiener Börse. Actúa como contrapartida central de todas las operaciones de la Bolsa de Viena desde el 1 de enero de 2005. La liquidación se hace en **OeKB CSD**, el depositario central de valores austriaco.

## Liquidación: acciones y dinero cambian de manos

La **liquidación** es el intercambio real: las acciones pasan a la cuenta del comprador y el dinero a la del vendedor, en el depositario central de valores (DCV). Se hace con «entrega contra pago»: las acciones solo se entregan si se paga el dinero, y al revés.

## T+1, T+2: el ciclo de liquidación

El tiempo entre la fecha de la operación (**T**) y la fecha de liquidación es el **ciclo de liquidación**.

- **T+2** significa liquidación dos días hábiles después de la operación.
- **T+1** significa un día hábil después de la operación.

> [!EXAMPLE]
> Compras acciones un **lunes** (T).
>
> - Con **T+2**, la operación se liquida el **miércoles**: es entonces cuando las acciones son por fin tuyas y el vendedor recibe el dinero.
> - Con **T+1**, se liquida el **martes**.
>
> Si el martes es festivo, la liquidación pasa al siguiente día hábil.

¿Por qué no liquidar al instante? Bancos, brókeres y custodios de muchos países necesitan tiempo para confirmar detalles, conseguir las divisas y mover los valores. Los ciclos más cortos reducen el riesgo (puede fallar menos entre medias), pero dejan menos tiempo para corregir errores.

| Mercado | Ciclo de liquidación estándar (a octubre de 2026) |
|---|---|
| Estados Unidos | **T+1** desde el 28 de mayo de 2024 |
| Unión Europea (incl. Viena) | **T+2**, pasando a **T+1 el 11 de octubre de 2027** (Reglamento (UE) 2025/2075) |

> [!VERIFY]
> Los ciclos de liquidación están cambiando en varios mercados. Consulta las reglas actuales del mercado en el que negocias.

> [!MISTAKE] «La operación está terminada en el momento en que se ejecuta mi orden»
> La ejecución es el acuerdo. La operación solo se completa en la liquidación, uno o dos días hábiles después. Tu bróker suele mostrar la nueva posición enseguida, pero algunas cosas, como si tienes derecho a un dividendo próximo (categoría V), dependen de estas fechas.

![Una operación hecha el lunes se liquida el martes con T+1, el ciclo de EE. UU. desde el 28 de mayo de 2024, y el miércoles con T+2, el ciclo de la UE, incluida Viena, hasta que empiece T+1 el 11 de octubre de 2027](../../../../lessons/D/img/settlement-t1-t2.svg)

## Ideas clave

> [!TAKEAWAYS]
> - La compensación confirma una operación y gestiona el riesgo de que alguien incumpla; la liquidación es el intercambio final de acciones y dinero.
> - Una entidad de contrapartida central se convierte en el comprador de cada vendedor y el vendedor de cada comprador.
> - La liquidación se hace en un depositario central de valores, con entrega contra pago.
> - EE. UU. liquida en T+1 desde mayo de 2024; la UE pasa de T+2 a T+1 el 11 de octubre de 2027.
