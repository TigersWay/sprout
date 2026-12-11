---
title: "Pourquoi on a migré vers Matter (et ce que ça nous a coûté)"
date: 2023-02-10
mood: serious
---

SproutLink nous avait bien servi, mais début 2023 la question s'est imposée : fallait-il continuer à maintenir notre propre protocole, ou migrer vers Matter, le standard porté par Google, Apple, Amazon et la Connectivity Standards Alliance ?

Les arguments pour Matter étaient clairs : compatibilité native avec Apple Home, Google Home et Alexa sans développer trois SDK différents, une communauté active pour le support long terme, et une meilleure histoire à raconter à nos futurs partenaires B2B.

Le coût, lui, a été plus lourd que prévu. Il a fallu réécrire la couche de communication du Hub, gérer une période de transition où les deux protocoles coexistaient (SproutLink pour les anciens Sensor Stick, Matter pour les nouveaux), et former toute l'équipe support à un nouveau vocabulaire de dépannage.

Six mois de développement, une bêta fermée avec 200 utilisateurs volontaires, et une bascule complète en septembre 2023. Le résultat : moins de code propriétaire à maintenir, et une app qui fonctionne enfin nativement avec les trois écosystèmes majeurs — sans configuration exotique.
