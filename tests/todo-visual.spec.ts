import { test, expect } from './fixtures';

test.describe('TodoMVC visual regression', () => {
  test('matches todo list layout after adding and completing items', async ({ todoPage }) => {
    await todoPage.addTodo('Review PR');
    await todoPage.addTodo('Ship release');
    await todoPage.completeTodo('Review PR');

    await expect(todoPage.page).toHaveScreenshot('todomvc-populated.png', {
      maxDiffPixelRatio: 0.01,
      animations: 'disabled',
    });
  });
});
