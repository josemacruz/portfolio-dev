import { defineConfig } from 'astro/config';

// SITE_URL si la defines; si no, la que asigna Vercel. Sin URL no se emiten canonical ni og:url.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: process.env.SITE_URL ?? (host ? `https://${host}` : undefined),
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false } },
});
