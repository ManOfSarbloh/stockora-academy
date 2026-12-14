---
title: "Screeners y datos: útiles, pero comprueba las cifras"
summary: Los screeners de acciones filtran en segundos miles de acciones por criterios como el PER o la rentabilidad por dividendo. Pero los datos que hay detrás pueden ir con retraso, estar sin ajustar, en la divisa equivocada o simplemente ser erróneos. Cómo funcionan los screeners y una lista de comprobación para los datos de los que te fías.
translatedFrom: 2026-10-14
---

## Qué hace un screener

Un **screener** (filtro de valores) filtra una lista de valores según los criterios que elijas, por ejemplo:

- capitalización bursátil de más de 1.000 millones de euros;
- PER inferior a 15 (categoría I);
- rentabilidad por dividendo de más del 3 % (categoría G);
- que cotice en Europa, en un sector concreto (categoría C).

En segundos, miles de acciones se convierten en una lista corta. Ese es el punto fuerte de un screener: ahorra tiempo. Su punto débil es que **solo conoce las cifras que le dan**, y no puede decirte por qué una acción pasa el filtro.

> [!EXAMPLE] Por qué una acción «barata» es barata (empresa inventada)
> Un filtro de PER inferior a 8 y rentabilidad por dividendo superior al 7 % devuelve una empresa. Al leer sus informes se ve que el beneficio del año pasado incluía una ganancia puntual por la venta de una división, y que el dividendo se pagó con ella. El año que viene, es probable que bajen las dos cifras. El filtro encontró una cifra, no una ganga (categoría I, señales de alarma).

![Un screener convierte miles de acciones en una lista corta en segundos, con filtros como un PER inferior a 15, una rentabilidad por dividendo de más del 3 %, que cotice en Europa y un sector concreto. Pasar un filtro es un punto de partida para investigar, no una conclusión. Antes de fiarte de una cifra, comprueba su fuente, fecha, definición, moneda y unidades, y compárala con el informe anual de la empresa](../../../../lessons/W/img/screener-short-list.svg)

## Dónde fallan los datos

| Problema | Qué pasa | Cómo comprobarlo |
|---|---|---|
| **Retraso** | Los precios tienen minutos o un día de antigüedad | Busca una hora o una nota de «retrasado» (lección 1) |
| **Historial sin ajustar** | Un split parece un desplome; las rentabilidades son erróneas | Comprueba los ajustes por splits o dividendos (categorías J y V) |
| **Divisa** | Cifras en dólares mezcladas con cifras en euros | Comprueba la divisa de cada cifra |
| **Valor equivocado** | Datos de otra clase de acciones o de otra cotización | Haz coincidir el **ISIN** (categoría A) |
| **Fundamentales desfasados** | Ratios basados en informes antiguos | Comprueba la fecha del último informe usado |
| **Definiciones distintas** | «PER» con el beneficio publicado o con el ajustado | Lee cómo define cada cifra el proveedor (categoría I) |

## El sesgo de supervivencia

Muchas bases de datos solo recogen las empresas que **existen hoy**. Si pruebas una estrategia con ellas, las empresas que quebraron o fueron adquiridas desaparecen del historial, lo que hace que los resultados parezcan mejores de lo que fueron en realidad (categoría J).

## Una lista de comprobación para las cifras de las que te fías

1. **Fuente:** ¿de dónde sale originalmente la cifra (lección 2)?
2. **Fecha:** ¿a qué fecha corresponde?
3. **Definición:** ¿cómo se calcula?
4. **Divisa y unidades:** ¿euros o dólares, millones o miles de millones?
5. **Contraste:** ¿muestra la misma cifra el propio informe de la empresa?

> [!TIP] El informe anual es la referencia
> La guía para principiantes de la SEC explica cómo leer directamente los estados financieros. Cuando una cifra de un screener te sorprenda, abre el informe de la empresa y compruébala.

## Ideas clave

> [!TAKEAWAYS]
> - Los screeners filtran muchas acciones deprisa, pero solo conocen las cifras que les dan.
> - Que una acción pase un filtro es un punto de partida para investigar, no una conclusión.
> - Comprueba el retraso, los ajustes, la divisa, el ISIN correcto, la fecha de los datos y las definiciones.
> - Las bases de datos con las empresas de hoy pueden sufrir sesgo de supervivencia.
> - Contrasta las cifras importantes con los propios informes de la empresa.
