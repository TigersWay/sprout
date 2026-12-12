---
title: "Sprint v1.0: el nacimiento del protocolo SproutLink"
date: 2022-06-02
mood: serious
---

Antes de hablar de integraciones con Matter o HomeKit, hay que volver a una decisión que nos ocupó toda la primavera de 2022: construir nuestro propio protocolo de radio, SproutLink.

En aquel momento Zigbee ya existía, pero ningún stack encajaba con nuestras restricciones: sensores alimentados por una sola pila durante meses, una red mesh capaz de funcionar tanto en un apartamento de 40 m² como en un invernadero de 200 m², y una latencia inferior a 2 segundos entre la medición y la notificación.

Así que diseñamos SproutLink como una capa de aplicación sobre 802.15.4, con tres prioridades: consumo energético mínimo, resiliencia de la red mesh (un sensor puede retransmitir los datos de otro), y un proceso de emparejamiento que nunca pide al usuario una contraseña técnica.

<img src="/cdn-cgi/image/f=auto/images/sproutlink.png" alt="Sprint v1" class="mx-auto">

El sprint v1.0 duró seis semanas. Rompimos tres prototipos de Hub, reescribimos el algoritmo de enrutamiento mesh dos veces, y descubrimos — un poco tarde — que un microondas puede aislar completamente a un Sensor Stick del resto de la red.

Resultado: una autonomía media de 7 meses por sensor, y una red mesh capaz de soportar hasta 40 nodos sin degradación notable. Este protocolo se mantuvo como el núcleo de Sprout hasta nuestra migración a Matter, que contamos en otro post.
