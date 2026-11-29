// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import missingContent from './src/integrations/missing-content.ts';

export default defineConfig({
  site: 'https://www.acreativeleap.com',
  integrations: [sitemap({ filter: page => !new URL(page).pathname.startsWith("/contact-status/") && new URL(page).pathname !== "/404/" }), missingContent()],
});
