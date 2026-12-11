---
title: "Why We Migrated to Matter (and What It Cost Us)"
date: 2023-02-10
mood: serious
---

SproutLink had served us well, but in early 2023 the question became unavoidable: keep maintaining our own protocol, or migrate to Matter, the standard backed by Google, Apple, Amazon, and the Connectivity Standards Alliance?

The case for Matter was clear: native compatibility with Apple Home, Google Home, and Alexa without building three separate SDKs, an active community for long-term support, and a stronger story to tell future B2B partners.

The cost turned out heavier than expected. We had to rewrite the Hub's communication layer, manage a transition period where both protocols coexisted (SproutLink for older Sensor Sticks, Matter for new ones), and retrain the entire support team on a new troubleshooting vocabulary.

Six months of development, a closed beta with 200 volunteer users, and a full switchover in September 2023. The result: less proprietary code to maintain, and an app that finally works natively with all three major ecosystems — no exotic setup required.
