---
title: "Les automatisations"
order: 3
---

Les automatisations, c'est le cœur de Sprout : des règles simples pour transformer vos envies en actions concrètes, sans que vous ayez à y penser.

## Anatomie d'une règle

```yaml
when: moisture < 20%
then: open_valve(duration: 30s)
```

Une règle Sprout se compose toujours de trois éléments : un déclencheur (`when`), une condition, et une action (`then`).

## Exemples courants

**Arrosage automatique**
```yaml
when: moisture < 25%
then: open_valve(duration: 45s)
cooldown: 6h
```

**Mode vacances**
```yaml
when: schedule("every day at 07:00")
then: open_valve(duration: 60s)
notify: false
```

**Alerte canicule**
```yaml
when: temperature > 35°C
then: notify("Il fait chaud, pensez à votre ficus")
```

## Le cooldown, votre meilleur ami

Sans cooldown, une règle mal réglée peut déclencher l'arrosage toutes les 10 secondes. On appelle ça "le syndrome de la jungle amazonienne" en interne. Réglez toujours un délai de sécurité entre deux déclenchements.
