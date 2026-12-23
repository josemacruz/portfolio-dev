---
number: 6
title: "Queues that survive failure"
summary: "Durable records, reconciliation, expiring locks and idempotency in background work."
date: 2026-12-23
tags: ["Backend", "Opositandos"]
---

Sending an email, processing a recording or reacting to a payment shouldn’t happen inside an HTTP request. Moving it to a queue is easy. The interesting part is what happens when the queue, the provider or the process itself goes down halfway.

<ol class="flow"><li>Request</li><li>Record in PostgreSQL</li><li>Queue in Redis</li><li>Worker</li><li>External provider</li></ol>

## The database is the truth; the queue is an accelerator

Before it’s queued, the job is stored in PostgreSQL as pending. If Redis doesn’t respond, the request still succeeds and the record waits. A periodic reconciler looks for pending records that have been idle too long and queues them again.

```ts
const job = await repository.create({ ...email, status: 'PENDING' });
try {
  await queue.add('send', { id: job.id }, { jobId: job.id, attempts: 3 });
} catch (error) {
  await repository.recordError(job.id, error); // still pending
}
```

The job’s identifier is the record’s. If the reconciler tries to queue something that’s still in the queue, it isn’t duplicated.

## Scheduled tasks with several replicas

With two copies of the backend, every scheduled task would run twice. A lock in Redis prevents it, with three details that matter:

- **It expires.** If the process dies, the lock doesn’t stay forever.
- **It’s renewed** while the task is alive, so it doesn’t expire midway.
- **It carries a token.** Only whoever took it can release it.

If Redis is unavailable, the task runs without a lock. That’s deliberate: I’d rather risk repeating it than have it not happen, which is why tasks must tolerate repetition.

## Webhooks arrive more than once

The payment provider retries its notifications, so the same event can arrive twice. Each event claims its identifier in a table with a unique key before being processed:

1. If the insert succeeds, it’s processed.
2. If it hits the key, it was already done, and we reply that all is well.
3. If processing fails, the claim is released so the next retry can get in.

The database settles the race, with no in-memory locks.

## One binary, several roles

The same code can start as the API, a worker, the scheduler, or all of them at once. Starting with a single process keeps operations simple; splitting roles later means changing a variable, not rewriting.

## Trade-offs

- There’s a window between sending an email and recording it as sent. Delivery is “at least once”, not “exactly once”.
- A process that dies without warning can leave a webhook claimed and unfinished. That needs monitoring, or claims that expire.
- Reconciliation adds periodic queries. It’s a small fixed cost in exchange for never losing work silently.
