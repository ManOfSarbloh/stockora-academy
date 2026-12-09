---
title: "Correlación: por qué una combinación puede ser menos arriesgada que sus partes"
summary: La correlación mide si las inversiones se mueven juntas. Combinar activos que no se mueven al unísono reduce la volatilidad de la cartera. Las matemáticas, datos reales y la advertencia de que las correlaciones cambian.
translatedFrom: 2026-10-12
---

La guía para principiantes de la SEC explica por qué funciona la diversificación: la rentabilidad de las principales categorías de activos históricamente **no ha subido y bajado a la vez**. La **correlación** convierte esa idea en una cifra.

## Qué significa la correlación

La correlación mide lo estrechamente que se mueven juntas dos inversiones, en una escala de **−1 a +1**:

| Correlación | Significado |
|---:|---|
| +1 | Siempre se mueven en la misma dirección, de forma proporcional. Ninguna ventaja de diversificación. |
| 0 | Ninguna relación constante. |
| −1 | Siempre se mueven en direcciones opuestas. |

Cuanto menor es la correlación, más reduce el riesgo combinarlas.

## Por qué una combinación es menos volátil

Si dos inversiones no están perfectamente correlacionadas, la volatilidad de la combinación es **menor que la media ponderada** de sus volatilidades.

> [!EXAMPLE] Acciones y bonos, 1928–2025
> Con los datos anuales de EE. UU. de Damodaran (cálculo propio):
> - Volatilidad del S&P 500: **19,4 %**. Volatilidad de los bonos del Tesoro a 10 años: **7,9 %**.
> - Media ponderada para una combinación 60/40: 0,6 × 19,4 % + 0,4 × 7,9 % = **14,8 %**.
> - Volatilidad real de una combinación 60/40 reequilibrada cada año: **12,1 %**.
>
> La correlación entre la rentabilidad anual de las acciones y la de los bonos en todo el periodo fue cercana a **cero (0,02)**, así que la combinación fue mucho más suave que sus partes.

La fórmula para dos activos, para quien le gusten las matemáticas:

**σ²(cartera) = w₁²σ₁² + w₂²σ₂² + 2·w₁·w₂·ρ·σ₁·σ₂**

donde w son los pesos, σ las volatilidades y ρ la correlación. Con ρ por debajo de 1, el último término se reduce, y con él el riesgo de la cartera.

![Datos de EE. UU. 1928–2025: volatilidad del S&P 500 del 19,4 %, bonos del Tesoro a 10 años del 7,9 %; la media ponderada de una mezcla 60/40 sería del 14,8 %, pero la volatilidad real de una mezcla 60/40 reequilibrada cada año fue del 12,1 %, porque la correlación era casi cero (0,02)](../../../../lessons/P/img/mix-60-40-volatility.svg)

## Las correlaciones cambian

La correlación no es una ley fija de la naturaleza. En los mismos datos:

- 1928–1999: correlación entre acciones y bonos de alrededor de **+0,15**.
- 2000–2025: alrededor de **−0,36**: los bonos solían subir cuando caían las acciones, como en 2008 (+20,1 % frente a −36,6 %).
- Sin embargo, en **2022** los dos cayeron alrededor de un 18 % (categoría K).

La FMA señala algo relacionado sobre el sesgo local: las inversiones de un mismo mercado de origen tienden a estar más correlacionadas entre sí que las inversiones diversificadas internacionalmente (categoría O).

> [!WARNING] En un pánico, las correlaciones pueden dispararse
> En las crisis graves, muchos activos de riesgo tienden a caer juntos. Una cartera de acciones de muchos sectores también cae en un crac de todo el mercado. Solo los activos que se comportan de verdad de otra forma, como los bonos del Estado de alta calidad o el efectivo, han tendido a amortiguar esas caídas, y no siempre.

## Uso práctico

- Al añadir una inversión, pregúntate: ¿se comporta de forma **distinta** a lo que ya tengo? Otro fondo de acciones de grandes empresas probablemente no.
- **El efectivo y los bonos de alta calidad** son los diversificadores clásicos de las carteras de acciones.
- Las correlaciones estimadas con periodos cortos no son fiables; prefiere historiales largos y cuenta con las sorpresas.

## Ideas clave

> [!TAKEAWAYS]
> - La correlación (de −1 a +1) mide lo estrechamente que se mueven juntas las inversiones.
> - Con una correlación por debajo de +1, una combinación es menos volátil que la media ponderada de sus partes.
> - Datos de EE. UU. 1928–2025: acciones 19,4 %, bonos 7,9 %, combinación 60/40 solo un 12,1 % de volatilidad.
> - Las correlaciones cambian con el tiempo: negativas de media desde 2000, pero las acciones y los bonos cayeron juntos en 2022.
> - En las crisis, los activos de riesgo suelen caer juntos.
