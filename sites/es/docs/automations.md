---
title: "Las automatizaciones"
order: 3
---

Las automatizaciones son el corazón de Sprout: reglas simples que convierten tus intenciones en acciones concretas, sin que tengas que pensarlo.

## Anatomía de una regla

```yaml
when: moisture < 20%
then: open_valve(duration: 30s)
```

Una regla de Sprout siempre tiene tres partes: un disparador (`when`), una condición y una acción (`then`).

## Ejemplos comunes

**Riego automático**
```yaml
when: moisture < 25%
then: open_valve(duration: 45s)
cooldown: 6h
```

**Modo vacaciones**
```yaml
when: schedule("every day at 07:00")
then: open_valve(duration: 60s)
notify: false
```

**Alerta de ola de calor**
```yaml
when: temperature > 35°C
then: notify("Hace calor, revisa tus suculentas")
```

## El cooldown, tu mejor amigo

Sin un cooldown, una regla mal ajustada puede activar el riego cada 10 segundos. Internamente lo llamamos "el síndrome de la selva amazónica". Configura siempre un margen de seguridad entre activaciones.
