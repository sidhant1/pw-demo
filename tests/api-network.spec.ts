import { test, expect } from '@playwright/test';

test.describe('Network & API checks', () => {
  test('verifies TodoMVC page assets respond with 200 OK', async ({ page }) => {
    const appResponsePromise = page.waitForResponse(
      (res) => res.url().includes('/todomvc') && res.status() === 200
    );

    await page.goto('/todomvc');
    const response = await appResponsePromise;
    expect(response.ok()).toBeTruthy();
  });

  test('mocks a failed API endpoint and verifies fallback UI', async ({ page }) => {
    await page.route('**/api/items', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Service unavailable' }),
      });
    });

    await page.setContent(`
      <main>
        <div id="status">Loading...</div>
      </main>
      <script>
        fetch('/api/items')
          .then((r) => {
            if (!r.ok) throw new Error('Failed');
            return r.json();
          })
          .catch(() => {
            document.getElementById('status').textContent = 'Could not load items';
          });
      </script>
    `);

    await expect(page.getByText('Could not load items')).toBeVisible();
  });

  test('verifies POST method and JSON payload when creating a todo', async ({ page }) => {
  await page.route('**/api/todos', async (route) => {
    if (route.request().method() === 'POST') {
      const payload = route.request().postDataJSON();
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({ id: 101, ...payload }),
      });
      return;
    }
    await route.continue();
  });

  await page.goto('https://demo.playwright.dev/todomvc/');

  const postRequestPromise = page.waitForRequest(
    (req) => req.url().includes('/api/todos') && req.method() === 'POST'
  );

  await page.setContent(`
    <main>
      <button id="create">Create Todo</button>
      <p id="result"></p>
    </main>
    <script>
      document.getElementById('create').addEventListener('click', async () => {
        const res = await fetch('/api/todos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: 'Buy milk', completed: false }),
        });
        const data = await res.json();
        document.getElementById('result').textContent = data.title;
      });
    </script>
  `);

  await page.getByRole('button', { name: 'Create Todo' }).click();

  const request = await postRequestPromise;
  expect(request.postDataJSON()).toEqual({ title: 'Buy milk', completed: false });
  await expect(page.locator('#result')).toHaveText('Buy milk');
});

});
