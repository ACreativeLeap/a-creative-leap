import { test, expect } from '@playwright/test';

const routes = ['/', '/work-with-us', '/shop', '/lets-talk', '/meet-jessica', '/choreography'];

test('every route returns 200 and has one h1', async ({ page }) => {
  for (const route of routes) {
    const res = await page.goto(route);
    expect(res?.status(), route).toBe(200);
    await expect(page.locator('h1'), route).toHaveCount(1);
  }
});

test('titles are decoded text', async ({ page }) => {
  await page.goto('/lets-talk');
  expect(await page.title()).toBe("Let's Talk | A Creative Leap");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', "Let's Talk | A Creative Leap");
  for (const route of routes) {
    await page.goto(route);
    expect(await page.title(), route).not.toContain('&');
  }
});

test('nav links', async ({ page }, info) => {
  await page.goto('/');
  const nav = page.locator('header nav');
  if (info.project.name === 'phone') await nav.locator('summary').click();
  await expect(nav.getByRole('link', { name: 'About Us' })).toHaveAttribute('href', '/meet-jessica');
  await expect(nav.getByRole('link', { name: 'Work With Us' })).toHaveAttribute('href', '/work-with-us');
  await expect(nav.getByRole('link', { name: 'Shop' })).toHaveAttribute('href', '/shop');
  await expect(nav.getByRole('link', { name: "Let's Talk" })).toHaveAttribute('href', '/lets-talk');
});

test("360px no overflow, Let's Talk visible", async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'phone only');
  for (const route of [...routes, '/404']) {
    await page.goto(route);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width, route).toBeLessThanOrEqual(360);
    await expect(page.locator('header').getByRole('link', { name: "Let's Talk" }), route).toBeVisible();
  }
});

test('footer', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  await expect(footer).toContainText('© 2026 A Creative Leap · Phoenix, Arizona');
  await expect(footer.locator('a[href="/meet-jessica"]')).toBeVisible();
  await expect(footer.locator('a[href="/choreography"]')).toBeVisible();
});

test('missing URLs return the custom 404', async ({ page }) => {
  const result = await page.goto('/this-page-does-not-exist');
  expect(result?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'This page took a leap somewhere else' })).toBeVisible();
});

test('mobile menu closes when focus leaves it', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone');
  await page.goto('/');
  const menu = page.locator('header details');
  await menu.locator('summary').press('Enter');
  await menu.getByRole('link', { name: 'Shop' }).press('Tab');
  await expect(page.locator('header').getByRole('link', { name: "Let's Talk" })).toBeFocused();
  await expect(menu).not.toHaveAttribute('open', '');
});
