---
title: "Sprint v1.0 : la naissance du protocole SproutLink"
date: 2022-06-02
mood: serious
---

Avant de parler d'intégrations Matter ou HomeKit, il faut revenir sur une décision qui nous a occupés pendant tout le printemps 2022 : construire notre propre protocole radio, SproutLink.

À l'époque, Zigbee existait déjà, mais aucune stack ne correspondait à nos contraintes : capteurs alimentés sur pile pendant plusieurs mois, mesh réseau capable de tenir dans un appartement de 40 m² comme dans une serre de 200 m², et une latence de moins de 2 secondes entre la mesure et la notification.

On a donc conçu SproutLink comme une couche applicative au-dessus de 802.15.4, avec trois priorités : consommation énergétique minimale, résilience du mesh (un capteur peut relayer les données d'un autre), et un protocole de pairing qui ne demande jamais de mot de passe technique à l'utilisateur.

<img src="/cdn-cgi/image/f=auto/images/sproutlink.png" alt="Sprint v1" class="mx-auto">

Le sprint v1.0 a duré six semaines. On a cassé trois prototypes de Hub, réécrit l'algorithme de routage mesh deux fois, et découvert — un peu tard — qu'un four à micro-ondes peut complètement isoler un Sensor Stick du reste du réseau.

Résultat : une autonomie moyenne de 7 mois par capteur, et un mesh capable de tenir jusqu'à 40 nœuds sans dégradation notable. Ce protocole est resté le cœur de Sprout jusqu'à notre migration vers Matter, racontée dans un post à part.
