import { test, expect } from '@playwright/test';

const slides = '#hero-photos .hero-slide';

test.describe('JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });
  test('shows the opening photo immediately', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator(slides).first()).toHaveCSS('opacity', '1');
  });
});

test('only the hero paints', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-paint]')).toHaveCount(3);
  await expect(page.locator('#hero-photos [data-paint]')).toHaveCount(3);
  for (const path of ['/work-with-us', '/shop', '/meet-jessica', '/choreography', '/lets-talk']) {
    await page.goto(path);
    await expect(page.locator('[data-paint], [data-reveal], [data-draw]')).toHaveCount(0);
  }
});

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test(`hero paints, holds 10s, then paints the next photo (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.clock.install();
    await page.goto('/');
    await expect(page.locator(`${slides} .paint-image`).first()).toHaveAttribute('data-painted', '');
    await page.clock.runFor(9000);
    await expect(page.locator(slides).nth(1)).not.toHaveAttribute('data-current', '');
    await page.clock.runFor(1500);
    await expect(page.locator(slides).nth(1)).toHaveAttribute('data-next', '');
    await page.clock.runFor(4000);
    await expect(page.locator(slides).nth(1)).toHaveAttribute('data-current', '');
  });
}

test('clicking the hero pauses the photos', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  await expect(page.locator(`${slides} .paint-image`).first()).toHaveAttribute('data-painted', '');
  await page.locator('#hero-photos').click({ position: { x: 600, y: 200 }, force: true });
  await page.clock.runFor(25000);
  await expect(page.locator(slides).first()).toHaveAttribute('data-current', '');
});

test('cursor stays off on touch', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone');
  await page.goto('/');
  await page.mouse.move(50, 50);
  await expect(page.locator('#cursor-trail')).toHaveCount(0);
});
