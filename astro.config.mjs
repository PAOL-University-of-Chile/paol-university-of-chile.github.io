import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://paol-university-of-chile.github.io',
  base: '/',
  output: 'static',
  trailingSlash: 'always',
  i18n: { defaultLocale: 'en', locales: ['en'], routing: { prefixDefaultLocale: false } },
});
