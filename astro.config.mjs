import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nauryz-yurt.kz',
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'ru',
        locales: {
          ru: 'ru-KZ',
          kz: 'kk-KZ',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
