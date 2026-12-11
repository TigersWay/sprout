---
title: "API Reference"
order: 4
---

## Authentication

All REST requests require a Bearer token, generated in the app under *Settings > Developer*.

## REST Endpoints

`GET /api/v1/devices`
Lists all devices linked to your account.

`GET /api/v1/devices/{id}/readings`
Returns the reading history (moisture, light, temperature) for a given device.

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
Manually triggers a Smart Valve.

```json
{
  "duration_seconds": 30
}
```

## MQTT Topics

Sprout publishes in real time to a local MQTT broker (handy for Home Assistant or your own scripts):

- `sprout/{device_id}/moisture`
- `sprout/{device_id}/light`
- `sprout/{device_id}/status`

Message format: JSON, one message per sensor update (~every 10 minutes by default).
