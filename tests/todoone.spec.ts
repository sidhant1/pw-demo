import { test, expect } from '@playwright/test';

test.describe('TodoMVC flows', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
  });

  test('adds a new todo item', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Learn Playwright locators');
    await input.press('Enter');

    await expect(
      page.getByRole('listitem').filter({ hasText: 'Learn Playwright locators' })
    ).toBeVisible();
  });

  test('completes and filters a todo item', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Learn Playwright locators');
    await input.press('Enter');

    const item = page.getByRole('listitem').filter({ hasText: 'Learn Playwright locators' });
    await item.getByRole('checkbox').check();
    await expect(item.getByRole('checkbox')).toBeChecked();

    await page.getByRole('link', { name: 'Completed' }).click();
    await expect(item).toBeVisible();

    await page.getByRole('link', { name: 'Active' }).click();
    await expect(item).not.toBeVisible();
  });
});
