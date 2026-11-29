import { test, expect } from '@playwright/test';

for (const settings of [{ reducedMotion: 'reduce' as const }, { javaScriptEnabled: false }]) {
  test.describe(JSON.stringify(settings), () => {
    test.use(settings);
    test('shows all images and illustrations immediately', async ({ page }) => {
      await page.goto('/');
      expect(await page.locator('[data-paint]').count()).toBeGreaterThan(1);
      await expect(page.locator('html')).not.toHaveClass(/paint-ready/);
      await expect(page.locator('#cursor-trail')).toHaveCount(0);
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    });
  });
}

test('hero paints on the first visit only', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-paint="hero"]')).toHaveAttribute('data-painted', '');
  await page.goto('/work-with-us');
  await page.goto('/');
  await expect(page.locator('[data-paint="hero"]')).not.toHaveAttribute('data-painted', '');
});

test('cursor stays off on touch', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone');
  await page.goto('/');
  await page.mouse.move(50, 50);
  await expect(page.locator('#cursor-trail')).toHaveCount(0);
});
