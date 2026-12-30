// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import yaml from '@rollup/plugin-yaml';
import { readdirSync, readFileSync } from 'node:fs';

// Articles marked "noindex: true" (or "draft: true") are left out of the
// sitemap. Their front matter is read here so no list has to be kept by hand.
const articlesDir = new URL('./src/content/articles/', import.meta.url);
const hiddenArticles = readdirSync(articlesDir)
  .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
  .filter((f) => /^(noindex|draft):\s*true\b/m.test(readFileSync(new URL(f, articlesDir), 'utf8').split(/^---$/m)[1] ?? ''))
  .map((f) => `/insights/${f.replace(/\.md$/, '')}/`);

// The live address of the website. Used for canonical URLs, the sitemap
// and social-sharing previews. Change it only if the domain changes.
export default defineConfig({
  site: 'https://premgaire.com.np',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !hiddenArticles.some((p) => page.endsWith(p)) })],
  build: { format: 'directory' },
  vite: { plugins: [yaml()] },
});
