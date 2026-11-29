import { defineConfig } from '@playwright/test';

const port = process.env.PORT ?? '4399';
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: 'tests/e2e',
  webServer: {
    command: `npm run build && npm run preview -- --port ${port}`,
    url: baseURL,
    // never attach to an unrelated server already listening on the port
    reuseExistingServer: false,
    timeout: 180_000,
  },
  use: { baseURL },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'phone', use: { viewport: { width: 360, height: 740 }, hasTouch: true } },
  ],
});
