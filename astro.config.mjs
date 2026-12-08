import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://shashankshandilya.me',
  output: 'static',
  integrations: [sitemap()],
  build: { format: 'directory', inlineStylesheets: 'never' },
});
