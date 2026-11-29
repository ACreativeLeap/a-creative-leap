import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const route of ['/', '/work-with-us', '/shop', '/lets-talk', '/meet-jessica', '/choreography', '/404']) {
  test(`${route} accessibility and metadata`, async ({ page }) => {
    await page.goto(route);
    expect(await page.title()).not.toBe('');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\.jpg$/);
    for (const image of await page.locator('img').all()) await expect(image).toHaveAttribute('alt', /\S/);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([]);
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab');
      if (await page.locator('header a[href="/lets-talk"]').evaluate(el => el === document.activeElement)) return;
    }
    throw new Error("Let's Talk is outside the first six tab stops");
  });
}
