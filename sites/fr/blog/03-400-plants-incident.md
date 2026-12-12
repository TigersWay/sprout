---
title: "Le jour où notre serveur de test a arrosé 400 plantes en même temps"
date: 2022-09-18
mood: fun
---

C'est arrivé un vendredi après-midi, l'heure classique des incidents de production. On testait une nouvelle version de l'automatisation "mode vacances" sur notre environnement de staging — censé être complètement isolé de la production.

Il ne l'était pas.

<img src="/cdn-cgi/image/f=auto/images/incident.png" alt="Staging incident" class="mx-auto">

Une variable d'environnement mal configurée a fait pointer notre script de test vers la base de données réelle. Le script, lui, avait pour mission de déclencher un arrosage de 30 secondes sur "quelques appareils de démonstration". Sauf qu'il a interprété "quelques" comme "tous les appareils actuellement en ligne" — soit environ 400 Smart Valves, chez de vrais utilisateurs, un vendredi à 17h03.

Les retours ont été... variés. Une utilisatrice à Lyon nous a écrit pour nous remercier, son basilic n'avait jamais été aussi heureux. Un utilisateur à Berlin, lui, a découvert que sa Smart Valve mal fixée avait inondé son balcon.

On a corrigé le bug en 12 minutes, envoyé un mail d'excuses collectif, et ajouté une règle interne, désormais gravée dans notre wiki : *"Toute variable d'environnement pointant vers la prod doit être vérifiée par deux personnes, un vendredi, sans exception."*
