# A Creative Leap

The website for Jessica Flowers's consulting, training, creative resources, and choreography. Built with Astro. The contact form uses a Vercel function and Resend.

## Local development

Use Node 24 LTS.

```sh
npm ci
npm run dev
```

```sh
npm test
npx playwright install chromium
npm run e2e
npm run build
npm run preview
```

Jessica's copy and links live in `src/data/`. The brand and copy source files are under `docs/source/`. In development, empty sections display labeled placeholders. Production omits those sections and lists them in the build log.

Astro's local preview serves the static pages. Playwright simulates the contact endpoint. The deployment checklist covers delivery and routing on Vercel.

See [DEPLOY.md](DEPLOY.md) for the launch checklist.
