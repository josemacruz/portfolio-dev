import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './site';

export type Lab = CollectionEntry<'labs'>;

export const slugOf = (lab: Lab) => lab.id.split('/')[1]!;
export const labsPath = (lang: Lang) => (lang === 'es' ? '/blog/' : '/en/blog/');
export const labPath = (lang: Lang, lab: Lab) => `${labsPath(lang)}${slugOf(lab)}/`;

/** Laboratorios visibles de un idioma, del más reciente al más antiguo. */
export async function getLabs(lang: Lang): Promise<Lab[]> {
  const all = await getCollection('labs', ({ id, data }) => id.startsWith(`${lang}/`) && (import.meta.env.DEV || !data.draft));
  return all.sort((a, b) => b.data.number - a.data.number);
}

export const formatDate = (date: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
