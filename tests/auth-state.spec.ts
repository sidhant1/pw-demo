import { test, expect } from '@playwright/test';

test('starts with saved localStorage session', async ({ page }) => {
  await page.goto('/todomvc');

  const stored = await page.evaluate(() => window.localStorage.getItem('pw-demo-auth'));
  expect(stored).toContain('"loggedIn":true');
});
