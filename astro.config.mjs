// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import missingContent from './src/integrations/missing-content.ts';

export default defineConfig({
  site: 'https://www.acreativeleap.com',
  // Let v0's in-browser preview reach the dev server (it serves from another origin).
  security: {
    allowedDomains: ['v0.app', '**.v0.app', 'v0.dev', '**.v0.dev', '**.vusercontent.net', '**.vercel.run', '**.vercel.app']
      .map(hostname => ({ hostname, protocol: 'https' })),
  },
  vite: { server: { allowedHosts: true } },
  integrations: [sitemap({ filter: page => !new URL(page).pathname.startsWith("/contact-status/") && new URL(page).pathname !== "/404/" }), missingContent()],
});
