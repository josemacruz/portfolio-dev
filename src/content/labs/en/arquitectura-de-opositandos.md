---
number: 8
title: "Inside Opositandos: the architecture"
summary: "A modular monolith, several clients, and a domain kept apart from everything else."
date: 2026-12-23
tags: ["Architecture", "Opositandos"]
---

Opositandos is an exam-preparation platform with a web campus, a mobile app, a back office, payments, live classes and AI. This is the overall map and the reasoning behind its main pieces.

<div class="map"><div><b>Clients</b><span>Campus · Next.js</span><span>App · React Native</span><span>Back office · Next.js</span><span>Public site · Next.js</span></div><div><b>API</b><span>NestJS on Fastify</span></div><div><b>Deferred work</b><span>Queues</span><span>Scheduler</span><span>Radar · Python</span></div><div><b>Data</b><span>PostgreSQL</span><span>Redis</span><span>Object storage</span></div><div><b>Services</b><span>Identity</span><span>Payments</span><span>Email and push</span><span>AI models</span></div></div>

## A modular monolith, not microservices

The backend is a single application with clear internal boundaries. Modules sit on three levels, and dependencies point one way:

- **Domains:** exams, classes, syllabus, practical cases, statistics.
- **Core:** what cuts across every domain, such as permissions, subscriptions, quotas and notifications.
- **Infrastructure:** database, payments, storage, email.

For a small team, microservices trade function calls for network failures, versioned contracts and distributed tracing. Here a purchase, its permissions and its notification share a process and a database. If a domain ever needs to live on its own, the boundary is already drawn.

The exception is the job-openings radar, a separate Python service. It has a different pace, different dependencies and a different way of failing: if it goes down, the campus keeps working with the latest data.

## The same pattern on web and mobile

Both clients follow a ports and adapters architecture:

```text
ui  →  use cases  →  ports  ←  adapters (API)
            ↓
          domain
```

The domain knows nothing about React, the browser or the identity provider. Adapters translate API responses into our own models, so a contract change is absorbed by one mapper instead of twenty screens.

## Permissions in layers

Whether a user can do something depends on several different questions, and each has its place:

1. **Identity:** who they are. Checked across the whole API by default; anything public is marked explicitly.
2. **Role:** what they can administer.
3. **Purchased product:** which features it includes.
4. **Quota:** how much they can use in this period.

If a product has no features configured, the answer is no. I prefer a visible configuration error to access silently given away.

## Trade-offs

- The whole backend ships together, so a small change releases the full application.
- Mappers and ports add code. That pays off with two clients and an evolving contract.
- Web and app share the pattern, not the package: some rules are written twice. It’s the first debt I’d tackle.
