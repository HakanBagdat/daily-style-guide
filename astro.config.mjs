import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://daily-style.guidehq.workers.dev', // İleride kendi alan adını alınca burayı güncelleyebilirsin
  integrations: [sitemap()],
  // Astro 7 kelimeler arasındaki boşlukları silebiliyor; eski davranışı koru.
  compressHTML: true,
  i18n: {
    defaultLocale: 'en',
    locales: ['tr', 'en', 'de'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
