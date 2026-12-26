import { test, expect } from './fixtures';

test.describe('TodoMVC with Page Object Model', () => {
  test('adds, completes, and filters a todo item', async ({ todoPage }) => {
    await todoPage.addTodo('Learn Playwright POM');
    await todoPage.completeTodo('Learn Playwright POM');

    await todoPage.filterBy('Completed');
    await expect(todoPage.getItem('Learn Playwright POM')).toBeVisible();

    await todoPage.filterBy('Active');
    await expect(todoPage.getItem('Learn Playwright POM')).not.toBeVisible();
  });
});
