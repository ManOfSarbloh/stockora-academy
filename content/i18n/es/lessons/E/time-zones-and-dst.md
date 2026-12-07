---
title: Husos horarios y horario de verano
summary: Las bolsas funcionan en hora local, y Europa y EE. UU. cambian la hora en fechas distintas. Durante unas semanas al año, el mercado estadounidense abre una hora antes en Viena.
translatedFrom: 2026-10-11
---

Cada bolsa fija su horario en **hora local**. Para saber cuándo está abierto para ti un mercado extranjero tienes que convertir la hora, y dos veces al año esa conversión cambia por el **horario de verano**.

## Viena y Nueva York: la diferencia normal

Nueva York va normalmente **6 horas por detrás** de Viena. La sesión principal de la NYSE, de **9:30 a 16:00** hora de Nueva York, corresponde por tanto normalmente a las **15:30 a 22:00** en Viena.

## Los relojes cambian en fechas distintas

- **Unión Europea:** el horario de verano empieza a la 01:00 UTC del **último domingo de marzo** y termina a la 01:00 UTC del **último domingo de octubre** (Directiva 2000/84/CE). Todos los países de la UE cambian en el mismo momento.
- **Estados Unidos:** el horario de verano empieza a las 2 de la madrugada, hora local, del **segundo domingo de marzo** y termina el **primer domingo de noviembre** (reglas vigentes desde 2007).

Como EE. UU. cambia antes en primavera y después en otoño, hay unas semanas al año en que la diferencia entre Viena y Nueva York es solo de **5 horas**.

> [!EXAMPLE]
> **2026:**
>
> | Periodo | La NYSE abre en Viena a las | La NYSE cierra en Viena a las |
> |---|---|---|
> | Hasta el 7 de marzo | 15:30 | 22:00 |
> | **8 – 28 de marzo** | **14:30** | **21:00** |
> | 29 de marzo – 24 de octubre | 15:30 | 22:00 |
> | **25 – 31 de octubre** | **14:30** | **21:00** |
> | Desde el 1 de noviembre | 15:30 | 22:00 |
>
> En 2027, las semanas especiales son del 14 al 27 de marzo y del 31 de octubre al 6 de noviembre.

Estas fechas se calcularon con la base de datos oficial de husos horarios (la base de datos tz de la IANA que usan los ordenadores de todo el mundo), no se teclearon a mano.

![En 2026 la NYSE abre a las 15:30, hora de Viena, salvo del 8 al 28 de marzo y del 25 al 31 de octubre, cuando abre a las 14:30 y cierra a las 21:00, porque EE. UU. cambia la hora en fechas distintas que Europa](../../../../lessons/E/img/nyse-in-vienna-2026.svg)

## Países sin horario de verano

Muchos países, entre ellos Japón, China e India, no tienen horario de verano. Su diferencia con Viena cambia por tanto una hora cuando *Europa* cambia los relojes.

> [!WARNING]
> Los errores de husos horarios son una fuente clásica de fallos: una apertura que se pierde, una orden dada cuando el mercado ya había cerrado o una reacción a una noticia a destiempo. Comprueba siempre la conversión para la fecha concreta, sobre todo en marzo, octubre y noviembre.

> [!MISTAKE] «Nueva York siempre va seis horas por detrás de Viena»
> Normalmente sí, pero no durante unas semanas de marzo y de octubre-noviembre, en que la diferencia es de cinco horas porque EE. UU. y la UE cambian la hora en domingos distintos.

## Ideas clave

> [!TAKEAWAYS]
> - Las bolsas funcionan en hora local; tienes que convertirla a tu propio huso horario.
> - La UE cambia la hora el último domingo de marzo y de octubre; EE. UU., el segundo domingo de marzo y el primer domingo de noviembre.
> - Durante unas semanas al año, la NYSE abre a las 14:30 en lugar de a las 15:30, hora de Viena.
> - Muchos países asiáticos no tienen horario de verano, así que su diferencia con Europa cambia cuando Europa cambia la hora.
