import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate and save storageState', async ({ page }) => {
  await page.goto('/todomvc');
  await page.evaluate(() => {
    window.localStorage.setItem('pw-demo-auth', JSON.stringify({ role: 'tester', loggedIn: true }));
  });
  await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();

  await page.context().storageState({ path: authFile });
});
