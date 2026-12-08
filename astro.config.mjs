// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canonical domain: https://xmusv.org (www.xmusv.org redirects here).
export default defineConfig({
  site: 'https://xmusv.org',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en-US', zh: 'zh-CN' } },
    }),
  ],
});
