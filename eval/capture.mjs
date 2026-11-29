// Design hill-climb capture: node eval/capture.mjs <version>  (expects `npm run preview` on PORT or 4399)
// Fixed states, real device sizes. Screens are clipped to the first ~3 viewports so the judge can read them.
import { chromium } from '@playwright/test';
import fs from 'node:fs';

const version = process.argv[2];
if (!version) throw new Error('usage: node eval/capture.mjs <version>');
const base = `http://127.0.0.1:${process.env.PORT ?? 4399}`;
const out = `.claude/hillclimb/site/${version}/shots`;
fs.mkdirSync(out, { recursive: true });

const desktop = { viewport: { width: 1440, height: 900 } };
const mobile = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const MAX = { desktop: 2700, mobile: 2500 };

const settleHero = async page => {
  await page.locator('#hero-photos .paint-image').first().waitFor();
  await page.waitForFunction(() => document.querySelector('#hero-photos .paint-image')?.hasAttribute('data-painted'));
};
const failSend = async page => {
  await page.route('**/api/contact', route => route.fulfill({ status: 500, body: '{"ok":false}', contentType: 'application/json' }));
  await page.getByLabel(/name/i).first().fill('Dana Ruiz');
  await page.getByLabel(/email/i).first().fill('dana@phoenixyouthalliance.org');
  await page.getByLabel(/message/i).fill('Our after-school staff is stretched thin this year. Could we talk about a half-day training in February?');
  await page.getByRole('button', { name: /send/i }).click();
  await page.waitForTimeout(600);
};

const cases = [
  ['home-desktop', desktop, '/', settleHero],
  ['home-mobile', mobile, '/', settleHero],
  ['work-desktop', desktop, '/work-with-us'],
  ['work-mobile', mobile, '/work-with-us'],
  ['story-open-desktop', desktop, '/work-with-us', async page => {
    await page.getByRole('button', { name: /read the story/i }).first().click();
    await page.waitForTimeout(400);
  }, true],
  ['shop-desktop', desktop, '/shop'],
  ['shop-mobile', mobile, '/shop'],
  ['talk-desktop', desktop, '/lets-talk'],
  ['talk-mobile', mobile, '/lets-talk'],
  ['talk-error-mobile', mobile, '/lets-talk', failSend, true],
  ['talk-success-desktop', desktop, '/lets-talk?sent=1'],
  ['meet-desktop', desktop, '/meet-jessica'],
  ['meet-mobile', mobile, '/meet-jessica'],
  ['choreo-desktop', desktop, '/choreography'],
  ['choreo-mobile', mobile, '/choreography'],
  ['menu-open-mobile', mobile, '/', async page => {
    await settleHero(page);
    await page.locator('details.menu summary').click();
    await page.waitForTimeout(300);
  }, true],
  ['notfound-desktop', desktop, '/no-such-page'],
];

const browser = await chromium.launch();
for (const [id, device, path, act, viewportOnly] of cases) {
  const context = await browser.newContext({ ...device, reducedMotion: 'no-preference' });
  const page = await context.newPage();
  await page.goto(base + path, { waitUntil: 'networkidle' });
  if (path === '/') await page.locator('#hero-photos').click({ position: { x: 20, y: 20 }, force: true }); // pause the rotation on photo 1
  await page.evaluate(async () => { // load lazy images
    for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
    scrollTo(0, 0);
    await Promise.all(Array.from(document.images, img => img.complete ? null : new Promise(r => { img.onload = img.onerror = r; setTimeout(r, 5000); })));
  });
  await page.waitForTimeout(300);
  if (act) await act(page);
  await page.evaluate(() => Promise.all(Array.from(document.images, img => Promise.race([img.decode().catch(() => {}), new Promise(r => setTimeout(r, 3000))]))));
  await page.waitForTimeout(500);
  const kind = device === desktop ? 'desktop' : 'mobile';
  const height = Math.min(await page.evaluate(() => document.documentElement.scrollHeight), MAX[kind]);
  await page.screenshot({ path: `${out}/${id}.png`, ...(viewportOnly ? {} : { fullPage: true, clip: { x: 0, y: 0, width: device.viewport.width, height } }) });
  console.log(id);
  await context.close();
}
await browser.close();
