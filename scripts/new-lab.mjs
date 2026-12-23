// Crea un borrador: npm run lab "Título del laboratorio"
import { readdir, readFile, writeFile } from 'node:fs/promises';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Uso: npm run lab "Título del laboratorio"');
  process.exit(1);
}
const dir = new URL('../src/content/labs/es/', import.meta.url);
const slug = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

let last = -1;
for (const file of (await readdir(dir)).filter((f) => f.endsWith('.md'))) {
  const n = /^number:\s*(\d+)/m.exec(await readFile(new URL(file, dir), 'utf8'));
  if (n) last = Math.max(last, Number(n[1]));
}
const d = new Date();
const date = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');

const body = `---
number: ${last + 1}
title: ${JSON.stringify(title)}
summary: "Una frase con lo que has probado y lo que ha salido."
date: ${date}
tags: []
# repo: https://github.com/josemacruz/...
draft: true
---

## Pregunta

## Montaje

## Resultados

## Qué me llevo

## Cómo reproducirlo
`;
await writeFile(new URL(`${slug}.md`, dir), body, { flag: 'wx' });
console.log(`Creado src/content/labs/es/${slug}.md (borrador). Quita "draft: true" para publicarlo.`);
