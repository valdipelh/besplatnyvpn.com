// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://besplatnyvpn.com',
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/draft/'),
    }),
  ],
  // Критично для PageSpeed: CSS инлайнится в <head> → нет render-blocking запросов
  build: {
    inlineStylesheets: 'always',
  },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  vite: {
    build: {
      cssMinify: 'lightningcss',
    },
  },
});
