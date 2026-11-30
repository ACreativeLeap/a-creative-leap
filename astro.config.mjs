// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import missingContent from './src/integrations/missing-content.ts';

// Dev only. v0's preview reaches the dev server through its own sandbox domain, and its
// requests can arrive without a matching Origin, so Astro's Sec-Fetch check answers
// "Cross-origin request blocked". When the server is reached through a non-local host
// (the v0 sandbox proxy), drop the Sec-Fetch headers so that check lets the request through.
// Requests to localhost keep the full protection.
const localHosts = /^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)(:\d+)?$/i;
/** @type {import('vite').Plugin} */
const remotePreviewAccess = {
  name: 'remote-preview-access',
  apply: 'serve',
  configureServer(server) {
    server.httpServer?.prependListener('request', req => {
      if (localHosts.test(req.headers.host ?? '')) return;
      delete req.headers['sec-fetch-site'];
      delete req.headers['sec-fetch-mode'];
    });
  },
};

export default defineConfig({
  site: 'https://www.acreativeleap.com',
  // Let v0's in-browser preview reach the dev server (it serves from another origin).
  security: {
    allowedDomains: ['v0.app', '**.v0.app', 'v0.dev', '**.v0.dev', '**.vusercontent.net', '**.vercel.run', '**.vercel.app']
      .map(hostname => ({ hostname, protocol: 'https' })),
  },
  vite: { server: { allowedHosts: true }, plugins: [remotePreviewAccess] },
  integrations: [sitemap({ filter: page => !new URL(page).pathname.startsWith("/contact-status/") && new URL(page).pathname !== "/404/" }), missingContent()],
});
