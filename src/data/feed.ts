import rss from '@astrojs/rss';
import { getLabs, labPath } from './labs';
import { copy, type Lang } from './site';

export async function labsFeed(lang: Lang) {
  const t = copy[lang].labs;
  const labs = await getLabs(lang);
  return rss({
    title: `${t.title} · Josema Cruz`,
    description: t.text,
    site: import.meta.env.SITE ?? 'http://localhost:4321',
    items: labs.map((lab) => ({ title: lab.data.title, description: lab.data.summary, pubDate: lab.data.date, link: labPath(lang, lab) })),
  });
}
