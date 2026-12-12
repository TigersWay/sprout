---
title: "Sprint v1.0: The Birth of the SproutLink Protocol"
date: 2022-06-02
mood: serious
---

Before talking about Matter or HomeKit integrations, it's worth going back to a decision that occupied us for all of spring 2022: building our own radio protocol, SproutLink.

Zigbee already existed at the time, but no stack quite matched our constraints: sensors running on a single battery for months, a mesh network that had to hold up in a 430 sq ft (40 m²) apartment just as well as a 2,150 sq ft (200 m²) greenhouse, and under 2 seconds of latency between a reading and a notification.

So we designed SproutLink as an application layer on top of 802.15.4, with three priorities: minimal power draw, mesh resilience (one sensor can relay another's data), and a pairing flow that never asks the user for a technical password.

<img src="/cdn-cgi/image/f=auto/images/sproutlink.png" alt="Sprint v1" class="mx-auto">

The v1.0 sprint took six weeks. We broke three Hub prototypes, rewrote the mesh routing algorithm twice, and discovered — a little late — that a microwave oven can completely cut a Sensor Stick off from the rest of the network.

Result: an average battery life of 7 months per sensor, and a mesh that could hold up to 40 nodes without noticeable degradation. This protocol stayed at the core of Sprout until our migration to Matter, covered in a separate post.
