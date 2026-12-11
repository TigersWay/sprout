---
title: "Por qué migramos a Matter (y lo que nos costó)"
date: 2023-02-10
mood: serious
---

SproutLink nos había funcionado bien, pero a principios de 2023 la pregunta se volvió inevitable: ¿seguir manteniendo nuestro propio protocolo, o migrar a Matter, el estándar respaldado por Google, Apple, Amazon y la Connectivity Standards Alliance?

Los argumentos a favor de Matter eran claros: compatibilidad nativa con Apple Home, Google Home y Alexa sin desarrollar tres SDKs distintos, una comunidad activa para el soporte a largo plazo, y una mejor historia que contar a nuestros futuros socios B2B.

El costo, sin embargo, fue mayor de lo previsto. Tuvimos que reescribir la capa de comunicación del Hub, gestionar un periodo de transición en el que ambos protocolos convivían (SproutLink para los Sensor Sticks antiguos, Matter para los nuevos), y formar a todo el equipo de soporte en un nuevo vocabulario de resolución de problemas.

Seis meses de desarrollo, una beta cerrada con 200 usuarios voluntarios, y un cambio completo en septiembre de 2023. El resultado: menos código propietario que mantener, y una app que por fin funciona de forma nativa con los tres grandes ecosistemas — sin configuraciones exóticas.
