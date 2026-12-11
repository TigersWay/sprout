---
title: "Referencia de la API"
order: 4
---

## Autenticación

Todas las solicitudes REST requieren un token Bearer, generado desde la app en *Ajustes > Desarrollador*.

## Endpoints REST

`GET /api/v1/devices`
Lista todos los dispositivos vinculados a tu cuenta.

`GET /api/v1/devices/{id}/readings`
Devuelve el historial de mediciones (humedad, luz, temperatura) de un dispositivo.

```json
{
  "device_id": "sensor-042",
  "moisture": 34,
  "light": 210,
  "temperature": 22.5,
  "timestamp": "2023-11-02T08:15:00Z"
}
```

`POST /api/v1/devices/{id}/water`
Activa manualmente una Smart Valve.

```json
{
  "duration_seconds": 30
}
```

## Topics MQTT

Sprout publica en tiempo real en un broker MQTT local (útil para Home Assistant o tus propios scripts):

- `sprout/{device_id}/moisture`
- `sprout/{device_id}/light`
- `sprout/{device_id}/status`

Formato de mensajes: JSON, un mensaje por actualización de sensor (~cada 10 minutos por defecto).
