// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import missingContent from './src/integrations/missing-content.ts';

export default defineConfig({
  site: 'https://acreativeleap.com',
  integrations: [sitemap(), missingContent()],
});
