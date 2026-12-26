import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://daily-style-guide.hakanbagdat.workers.dev', // İleride kendi alan adını alınca burayı güncelleyebilirsin
  integrations: [tailwind(), sitemap()],
  i18n: {
    defaultLocale: 'en',
    locales: ['tr', 'en', 'de'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
