---
title: "Référence API"
order: 4
---

## Authentification

Toutes les requêtes REST nécessitent un token Bearer, généré depuis l'app dans *Paramètres > Développeur*.

## Endpoints REST

`GET /api/v1/devices`
Liste tous les appareils associés à votre compte.

`GET /api/v1/devices/{id}/readings`
Renvoie l'historique des mesures (humidité, lumière, température) pour un appareil donné.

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
Déclenche manuellement l'ouverture d'une Smart Valve.

```json
{
  "duration_seconds": 30
}
```

## Topics MQTT

Sprout publie en temps réel sur un broker MQTT local (utile pour Home Assistant ou vos propres scripts) :

- `sprout/{device_id}/moisture`
- `sprout/{device_id}/light`
- `sprout/{device_id}/status`

Format des messages : JSON, un message par mise à jour de capteur (~toutes les 10 minutes par défaut).
