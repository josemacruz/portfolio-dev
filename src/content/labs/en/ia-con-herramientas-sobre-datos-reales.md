---
number: 4
title: "AI with tools over real data"
summary: "The architecture of an exam generator where the model interprets and the database answers."
date: 2026-12-23
tags: ["AI", "Opositandos"]
---

The Opositandos assistant turns a sentence, “20 questions on the Criminal Code, articles 1 to 10, and something from topic 44”, into an exam. In a legal subject, a made-up question is worse than none. The whole architecture follows from that constraint: **the model doesn’t generate content, it generates a query.**

<ol class="flow"><li>Student’s sentence</li><li>Model</li><li>Typed configuration</li><li>Semantic resolution</li><li>Query</li><li>Confirmation</li><li>Exam</li></ol>

## Three tools and a contract

The model can only act through three tools: configure, validate and generate. Each defines its input with a schema:

```ts
const examConfig = z.object({
  totalQuestions: z.number(),
  searchGroups: z.array(z.object({
    lawType: z.string().optional(),
    article: z.array(z.string()).optional(),
    themeItemNumber: z.number().optional(),
    requestedQuestions: z.number().min(1).max(150).optional(),
  })),
});
```

The model doesn’t write SQL or see the database. The worst it can do is fill in a form incorrectly, and that’s caught and shown to the student before anything is generated.

## A deterministic layer after the model

Language is ambiguous in very repetitive ways: abbreviations of laws, Roman numerals, topics named like a whole block. Ordinary code resolves those cases against the real catalogue.

Combining sources has a rule too. “Sociology and Administrative Policing” adds both, because that’s what a student nearly always wants. Filters are only intersected when explicitly asked.

Splitting the work this way has a practical benefit: this layer is covered by normal, fast tests that never call a model.

## Random selection with an index

`ORDER BY RANDOM()` has to read and sort every candidate. Instead, each question has a stored, indexed random value. You pick a pivot and move forward from there; if you reach the end, you carry on from the start:

```ts
const pivot = Math.random();
const head = await find({ ...where, randomOrder: { gte: pivot } }, limit);
const tail = head.length < limit
  ? await find({ ...where, randomOrder: { lt: pivot } }, limit - head.length)
  : [];
```

When a student mixes sources, the selection is balanced between them. Otherwise the topic with the most questions would swallow the exam.

## Trade-offs

- The assistant only offers what exists in the catalogue. If there are no questions, it says so.
- The pivot isn’t perfect randomness: neighbouring questions tend to appear together until the values are refreshed.
- With very selective filters the random index helps less, and the database may end up discarding many rows.
- The deterministic layer needs upkeep when the syllabus changes. That’s the price of being predictable.
