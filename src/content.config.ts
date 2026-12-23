import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un archivo por laboratorio: src/content/labs/es/mi-lab.md (y, si lo traduces, en/mi-lab.md con el mismo nombre).
const labs = defineCollection({
  loader: glob({ pattern: '{es,en}/*.md', base: './src/content/labs' }),
  schema: z.object({
    number: z.number().int().nonnegative(),
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    repo: z.url().optional(),
    /** Los borradores se ven con `npm run dev`, pero no se publican. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { labs };
