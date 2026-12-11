---
title: "Automations"
order: 3
---

Automations are the heart of Sprout: simple rules that turn your intentions into real actions, without you having to think about it.

## Anatomy of a rule

```yaml
when: moisture < 20%
then: open_valve(duration: 30s)
```

A Sprout rule always has three parts: a trigger (`when`), a condition, and an action (`then`).

## Common examples

**Automatic watering**
```yaml
when: moisture < 25%
then: open_valve(duration: 45s)
cooldown: 6h
```

**Vacation mode**
```yaml
when: schedule("every day at 07:00")
then: open_valve(duration: 60s)
notify: false
```

**Heat wave alert**
```yaml
when: temperature > 95°F
then: notify("It's hot out there — check on your monstera")
```

## Cooldown, your best friend

Without a cooldown, a badly tuned rule can trigger watering every 10 seconds. We call that "the Amazon jungle syndrome" internally. Always set a safety delay between triggers.
