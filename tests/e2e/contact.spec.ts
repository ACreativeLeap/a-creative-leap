import { test, expect } from '@playwright/test';
import { createHandler } from '../../api/contact';

test('license prefill and accessible inputs', async ({ page }) => {
  await page.goto('/lets-talk?topic=license');
  await expect(page.getByLabel('Message')).toHaveValue(/^I'm interested in an organization license for/);
  await expect(page.locator('form :is(input, textarea):visible')).toHaveCount(3);
  await expect(page.locator('[name=website]')).toHaveAttribute('tabindex', '-1');
  await expect(page.locator('main').getByRole('link', { name: 'jessica@acreativeleap.com' })).toHaveAttribute('href', 'mailto:jessica@acreativeleap.com');
});

for (const status of [200, 500]) {
  test(`submitting handles response ${status}`, async ({ page }) => {
    await page.route('**/api/contact', route => route.fulfill({ status, json: { ok: status === 200 } }));
    await page.goto('/lets-talk');
    await page.getByLabel('Name').fill('Jordan');
    await page.getByLabel('Email', { exact: true }).fill('jordan@example.com');
    await page.getByLabel('Message').fill('Hello!');
    await page.getByRole('button', { name: 'Send message' }).click();
    if (status === 200) {
      await expect(page.getByRole('heading', { name: /Thank you/ })).toBeVisible();
      await expect(page.locator('form')).toBeHidden();
    } else {
      await expect(page.getByRole('alert').getByRole('link')).toHaveAttribute('href', 'mailto:jessica@acreativeleap.com');
      await expect(page.getByLabel('Name')).toHaveValue('Jordan');
      await expect(page.getByLabel('Email', { exact: true })).toHaveValue('jordan@example.com');
      await expect(page.getByLabel('Message')).toHaveValue('Hello!');
    }
  });
}

test.describe('plain HTML contact states', () => {
  test.use({ javaScriptEnabled: false });
  test('provides a native POST, confirmation, failure and license prefill', async ({ page }) => {
    await page.goto('/lets-talk');
    const form = page.locator('form');
    await expect(form).toHaveAttribute('method', 'post');
    await expect(form).toHaveAttribute('action', '/api/contact');
    await page.goto('/contact-status/sent');
    await expect(page.getByRole('heading', { name: 'Thank you for reaching out!' })).toBeVisible();
    await expect(form).toBeHidden();
    await page.goto('/contact-status/error');
    await expect(form).toBeVisible();
    await expect(page.getByRole('alert').getByRole('link')).toBeVisible();
    await page.goto('/contact-status/license');
    await expect(page.getByLabel('Message')).toHaveValue(/^I'm interested in an organization license for/);
  });
});

test.describe('failed native submission', () => {
  test.use({ javaScriptEnabled: false });
  test('keeps the original draft and offers a retry', async ({ page }) => {
    await page.route('**/api/contact', async route => {
      const post = route.request();
      const response = await createHandler(async () => { throw new Error('Mail provider unavailable'); })(
        new Request(post.url(), { method: 'POST', body: post.postData()!, headers: post.headers() }),
      );
      await route.fulfill({ status: response.status, headers: Object.fromEntries(response.headers), body: await response.text() });
    });
    await page.goto('/lets-talk');
    await page.getByLabel('Name').fill('Jordan');
    await page.getByLabel('Email', { exact: true }).fill('jordan@example.com');
    const draft = 'Keep <these> "words" & </textarea>';
    await page.getByLabel('Message').fill(draft);
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.getByRole('alert').getByRole('link')).toHaveAttribute('href', 'mailto:jessica@acreativeleap.com');
    await expect(page.getByLabel('Name')).toHaveValue('Jordan');
    await expect(page.getByLabel('Email', { exact: true })).toHaveValue('jordan@example.com');
    await expect(page.getByLabel('Message')).toHaveValue(draft);
    await expect(page.getByRole('button', { name: 'Send message' })).toBeVisible();
  });
});
