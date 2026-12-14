---
title: Negociación de alta frecuencia
summary: Algunas empresas usan ordenadores para negociar en microsegundos. La negociación de alta frecuencia puede estrechar los diferenciales, pero también plantea dudas sobre la equidad y la estabilidad.
translatedFrom: 2026-10-11
---

La mayoría de las órdenes en las bolsas de hoy no las teclean personas. Las generan programas informáticos: es la **negociación algorítmica**. Una forma especial y muy discutida es la **negociación de alta frecuencia (HFT, por sus siglas en inglés)**: negociar a una velocidad altísima, con un número enorme de órdenes.

## Qué hace que la negociación sea «de alta frecuencia»

La normativa de la UE (MiFID II) define una técnica de negociación algorítmica de alta frecuencia como negociación algorítmica caracterizada por:

- **una infraestructura pensada para minimizar los retardos (latencia)**, con al menos uno de estos elementos: **coubicación** (colocar los ordenadores de la empresa en el centro de datos de la bolsa), **alojamiento de proximidad** o acceso electrónico directo de alta velocidad;
- sistemas que deciden las órdenes **sin intervención humana** en cada operación; y
- **tasas de mensajes muy altas** durante el día: órdenes, cotizaciones y cancelaciones.

Según un testimonio de la SEC de 2009, las estrategias de HFT suelen implicar un gran número de órdenes y también un gran número de cancelaciones, a menudo en fracciones de segundo.

![Qué convierte el trading en de alta frecuencia según MiFID II: baja latencia, mediante coubicación, alojamiento de proximidad o acceso electrónico directo rápido; sin intervención humana, porque los sistemas deciden cada orden sin que intervenga una persona; y tasas de mensajes muy altas, con órdenes, cotizaciones y cancelaciones todo el día. Juntos forman la negociación algorítmica de alta frecuencia. No puedes ganar en velocidad a máquinas situadas junto a los servidores de la bolsa, así que no lo intentes: a los inversores a largo plazo apenas les afectan los microsegundos; importan los costes, la diversificación y el tiempo](../../../../lessons/D/img/hft-definition.svg)

## Qué hacen las empresas de HFT

Estrategias típicas:

- **Creación de mercado:** cotizar sin parar precios de compra y de venta y ganar diferenciales diminutos, muchos miles de veces al día.
- **Arbitraje:** aprovechar diferencias de precio minúsculas de la misma acción en distintos centros, o entre instrumentos relacionados.
- **Reaccionar a la información:** negociar con noticias o flujo de órdenes más rápido que los demás.

## El debate

| Argumentos a favor | Argumentos en contra |
|---|---|
| Diferenciales más estrechos y más cotizaciones, lo que puede abaratar la negociación para todos | Una «carrera armamentística» de velocidad que beneficia a quien puede pagar la tecnología más rápida |
| Los precios de los distintos centros se mantienen alineados | La liquidez puede desaparecer en momentos de tensión: las órdenes se cancelan en un instante |
| Competencia en la creación de mercado | Riesgo de que los operadores rápidos ganen detectando grandes órdenes y adelantándose a ellas |

El testimonio de la SEC de 2009 recogía las dos caras: la HFT puede tener un papel constructivo, por ejemplo aportando liquidez y ayudando a reducir los diferenciales, pero un operador de alta frecuencia también puede ganar dinero adelantándose a una orden grande. La negociación rápida y automatizada también se ha relacionado con oscilaciones de precio repentinas y extremas, como el «flash crash» del 6 de mayo de 2010 en EE. UU. (categoría K).

> [!NOTE]
> Los supervisores han respondido con normas. MiFID II de la UE, por ejemplo, contiene una definición específica de HFT (arriba) para poder identificar y supervisar a las empresas que la usan, y las bolsas usan salvaguardas como las interrupciones por volatilidad (consulta la lección sobre circuit breakers).

> [!MISTAKE] «Puedo ganar a los operadores de alta frecuencia si soy rápido con mi app»
> Un inversor minorista no puede competir en velocidad con máquinas situadas junto a los servidores de la bolsa, y no debería intentarlo. Los inversores a largo plazo apenas se ven afectados por diferencias de microsegundos; lo que importa para ellos son los costes, la diversificación y el tiempo.

## Ideas clave

> [!TAKEAWAYS]
> - La negociación algorítmica usa programas informáticos para dar órdenes; la HFT es su forma más rápida.
> - La normativa de la UE define la HFT por la infraestructura de baja latencia, las decisiones automatizadas y las tasas de mensajes muy altas.
> - La HFT puede estrechar los diferenciales, pero plantea dudas sobre la equidad y la estabilidad en momentos de tensión.
> - Los inversores minoristas no deberían intentar competir en velocidad.
