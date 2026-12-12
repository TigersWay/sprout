---
title: "El día que nuestro servidor de pruebas regó 400 plantas a la vez"
date: 2022-09-18
mood: fun
---

Ocurrió un viernes por la tarde, la hora clásica de los incidentes de producción. Estábamos probando una nueva versión de la automatización "modo vacaciones" en nuestro entorno de staging — que se suponía completamente aislado de producción.

No lo estaba.

<img src="/cdn-cgi/image/f=auto/images/incident.png" alt="Staging incident" class="mx-auto">

Una variable de entorno mal configurada hizo que nuestro script de pruebas apuntara a la base de datos real. El script tenía la misión de activar un riego de 30 segundos en "algunos dispositivos de demostración". Pero interpretó "algunos" como "todos los dispositivos actualmente conectados" — unas 400 Smart Valves, en casa de usuarios reales, un viernes a las 17:03.

Las reacciones fueron... variadas. Una usuaria en Buenos Aires nos escribió para agradecernos — su albahaca nunca había estado tan feliz. Un usuario en Madrid, en cambio, descubrió que su Smart Valve mal instalada había inundado su balcón.

Corregimos el error en 12 minutos, enviamos un correo de disculpas colectivo, y añadimos una regla interna que ahora está grabada en nuestra wiki: *"Toda variable de entorno que apunte a producción debe ser verificada por dos personas, un viernes, sin excepciones."*
