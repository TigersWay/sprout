---
title: "The Day Our Staging Server Watered 400 Plants at Once"
date: 2022-09-18
mood: fun
---

It happened on a Friday afternoon — the classic time slot for production incidents. We were testing a new version of the "vacation mode" automation on our staging environment, which was supposed to be completely isolated from production.

It wasn't.

<img src="/cdn-cgi/image/f=auto/images/incident.png" alt="Staging incident" class="mx-auto">

A misconfigured environment variable pointed our test script at the real database. The script's job was to trigger a 30-second watering cycle on "a few demo devices." Except it interpreted "a few" as "every device currently online" — roughly 400 Smart Valves, at real users' homes, on a Friday at 5:03 PM.

The feedback was... mixed. A user in Portland wrote to thank us — her basil had never been happier. A user in Manchester, on the other hand, discovered that his loosely mounted Smart Valve had flooded his balcony.

We fixed the bug in 12 minutes, sent a collective apology email, and added an internal rule that's now etched into our wiki: *"Any environment variable pointing to prod must be checked by two people, on a Friday, no exceptions."*
