---
number: 7
title: "From commit to production: infrastructure and deployment"
summary: "Immutable images, a staging environment that wakes up when needed, and migrations in the right order."
date: 2026-12-23
tags: ["Infrastructure", "Opositandos"]
---

Opositandos’ infrastructure is designed so that one person can operate it. That forces good choices: few pieces, repeatable and easy to recover.

<ol class="flow"><li>Commit</li><li>Tests and checks</li><li>Image per environment</li><li>Registry</li><li>Staging</li><li>Approval</li><li>Production</li></ol>

## Small, boring containers

Each service is packaged as a multi-stage image: dependencies, build and runtime. Only what runs makes it into the final image.

- The process runs as an unprivileged user.
- A minimal init forwards signals, so a restart closes connections instead of cutting them.
- The process has an explicit memory ceiling, below that of the machine.
- Build secrets are mounted only for that step and never stay in a layer.

## You deploy an artifact, not a tag

A tag like `latest` can point to one image today and another tomorrow. The reliable reference is the digest, the hash of the content:

```text
service:v1.4.0            → can move
service@sha256:<digest>   → always the same image
```

With a digest, “what is running?” has an exact answer, and rolling back means pointing to the previous one. A manifest per release ties together commit, image and configuration.

## Staging on demand

Staging is switched on to validate a release and switched off afterwards. It saves resources but creates a subtlety: being off can be correct or it can be an outage. So the operations tool tells apart stopped as expected, stopped for no reason, healthy, failing and unknown.

## The database sets the order

Code can be rolled back in seconds; a migration can’t always. So each release plan starts from how it relates to the schema:

| Change | Order |
| --- | --- |
| No schema changes | Deploy |
| New column the code needs | Migrate, then deploy |
| Column the code stops using | Deploy, then migrate |

A destructive change is split across two releases. That way old and new code can live with the same schema during the rollout.

## What’s in use and what isn’t

The images, the registry and separate environments are everyday practice, and I launch production releases by hand. The tool that works out the plan, pins digests and orders migrations still runs on simulations and isolated pilots. I’d rather it got things wrong there first.

## Trade-offs

- A server with containers doesn’t scale by itself or survive losing the machine the way a cluster would. In exchange, I understand all of it and it costs little.
- Each environment has its own image, because the web client embeds public configuration at build time. What both share is the commit.
- Kubernetes would solve problems I don’t have today and add others I would.
