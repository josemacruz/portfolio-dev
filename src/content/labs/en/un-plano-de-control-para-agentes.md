---
number: 3
title: "A control plane for agents"
summary: "Identity, permissions, approvals and uncertain states: how to let several agents operate software."
date: 2026-12-23
tags: ["Agents", "Opositandos"]
---

Telling an agent “don’t touch production” is a request, not a limit. If it’s going to update dependencies or prepare a release, the limit has to live outside the model. I’m building an internal tool for Opositandos around that idea: agents propose, and a service in between decides.

<div class="map"><div><b>Agents</b><span>Coordination</span><span>Repositories</span><span>Database</span><span>Deployment</span><span>Testing</span></div><div><b>Control plane</b><span>Identity</span><span>Policy</span><span>Approvals</span><span>Reservations</span><span>Audit</span></div><div><b>Adapters</b><span>Code</span><span>Images</span><span>Migrations</span><span>Containers</span></div></div>

## Permissions per operation

Each agent has its own identity and signs its requests. The service cross-checks who is asking, which operation, on which service and in which environment. The agent that reviews the database can’t deploy, and the coordinator doesn’t inherit anyone else’s permissions.

Infrastructure credentials live in the control plane. An agent never receives them, so it can’t leak them or use them some other way.

## You approve content, not intent

Approving “deploy the new version” leaves too much open. Each plan is reduced to a hash and the approval is tied to it, with an expiry. If a commit, an image or a step changes, the hash is different and the approval no longer applies.

Whoever approves is a different identity from whoever asks. No agent can approve.

## The state almost nobody models

Between “it worked” and “it failed” there’s a third: **unknown**. The connection drops after sending the order and before getting the answer. Retrying blindly can run something that already happened.

```text
pending → running → done
                  → failed
                  → unknown → reconcile → done | failed
```

Every request carries an idempotency key. If the outcome is unknown, the operation keeps its reservation and blocks any that conflict with it until we check what really happened.

## Where it stands

Today it runs on simulations and isolated pilots, and rejects any real operation. The order is deliberate: read first, then simulate with injected failures, then execute in disposable environments. Production comes last.

Some of what I’ve learned is public in [Devin Flow](https://github.com/josemacruz/devin-flow), an app for directing teams of agents with an approval per phase.

## Trade-offs

- It’s a lot of machinery. It only pays off for operations that repeat and do damage when they go wrong.
- Asking for too many approvals ends in approving without reading. They should be kept for what changes something.
- Logical isolation isn’t enough: if agents share the same system account, one identity can impersonate another. The separation has to reach the operating system.
