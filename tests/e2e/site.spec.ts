import { test, expect } from '@playwright/test';
import { home } from '../../src/data/home';
import { consulting } from '../../src/data/consulting';

test('home presents services, beliefs and featured episode', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText(home.hero.headline);
  await expect(page.locator('h1')).toContainText(home.hero.headlineAccent);
  await expect(page.getByText(home.hero.subhead)).toBeVisible();
  await expect(page.getByText('Certified ACEs Trainer', { exact: true })).toBeVisible();
  await expect(page.locator('#we-believe h3')).toHaveText(home.beliefs.map(belief => belief.name));
  await expect(page.locator('.collaborators li img')).toHaveCount(6);
  await expect(page.getByRole('link', { name: 'Listen' })).toHaveAttribute('href', /youtu\.be\/J_JOy3sgH08/);
  for (const prompt of home.invitation.prompts) await expect(page.getByText(prompt)).toBeVisible();
  await expect(page.getByText(/#WhatWillYouCreate/)).toHaveCount(0);
});

test('consulting stories open by keyboard without moving the project cards', async ({ page }) => {
  await page.goto('/work-with-us');
  await expect(page.locator('h1')).toHaveText('Collaborative Consulting');
  for (const service of consulting.services) await expect(page.getByRole('heading', { name: service.name })).toBeVisible();
  await expect(page.locator('.services li')).toHaveCount(6);
  const projects = page.locator('main .project');
  await expect(projects).toHaveCount(4);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  const trigger = projects.first().getByRole('button', { name: /Read the story/ });
  await trigger.scrollIntoViewIfNeeded();
  const neighboringCard = projects.nth(1);
  const before = await neighboringCard.evaluate(el => el.getBoundingClientRect().top + scrollY);
  await trigger.press('Enter');
  const story = page.getByRole('dialog');
  await expect(story.getByText('a theory of change', { exact: true })).toBeVisible();
  expect(await neighboringCard.evaluate(el => el.getBoundingClientRect().top + scrollY)).toBe(before);
  await story.getByRole('button', { name: 'Close story' }).press('Escape');
  await expect(story).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('biography and choreography publish supplied assets', async ({ page, request }) => {
  await page.goto('/meet-jessica');
  await expect(page.getByAltText('Jessica Flowers', { exact: true })).toBeVisible();
  const resume = page.getByRole('link', { name: 'Download my resume' });
  const response = await request.get((await resume.getAttribute('href'))!);
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('application/pdf');
  await page.getByRole('link', { name: 'I also dance' }).click();
  await expect(page.locator('main')).toContainText('150 musical productions');
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Musicals', level: 2 })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Show Choir', level: 2 })).toBeVisible();
  await expect(page.getByText(/placeholder/i)).toHaveCount(0);
  await page.getByRole('button', { name: 'Musicals: see all 9 photos' }).click();
  await expect(page.getByRole('dialog', { name: 'Musicals' }).locator('img')).toHaveCount(9);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Show Choir: see all 23 photos' }).click();
  await expect(page.getByRole('dialog', { name: 'Show Choir' }).locator('img')).toHaveCount(23);
});

test('shop links connect to both storefronts and organization licensing', async ({ page }) => {
  await page.goto('/shop');
  await expect(page.locator('#tees h2')).toHaveText('Wear the Message');
  await expect(page.locator('#downloads h2')).toHaveText('Take-Home Tools');
  await expect(page.locator('#tees article a:has(img)')).toHaveCount(3);
  await expect(page.getByText('View on Printify')).toHaveCount(0);
  await expect(page.locator('#downloads article')).toHaveCount(2);
  await expect(page.getByRole('link', { name: /Creative Arts Facilitator Kit/ })).toHaveAttribute('href', /etsy\.com\/listing\/4615876585/);
  await expect(page.getByRole('link', { name: /Shop all tees/ })).toHaveAttribute('href', 'https://a-creative-leap.printify.me/');
  await expect(page.getByRole('link', { name: /Browse downloads on Etsy/ })).toHaveAttribute('href', 'https://acreativeleap.etsy.com');
  await expect(page.getByRole('link', { name: /Contact Jessica about an organization license/ })).toHaveAttribute('href', '/lets-talk?topic=license');
});
