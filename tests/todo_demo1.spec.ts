import { test, expect } from '@playwright/test';

test('Todo actions', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');

  await expect(page.locator('h3')).toBeVisible();

  const input = page.locator('.new-todo');

  await input.click();
  await input.fill('Buy Grocery');
  await input.press('ControlOrMeta+a');
  await input.fill('Go for walk');
  await input.press('ControlOrMeta+a');
  await input.fill('Rest');
  await input.press('Enter');  // adds the todo
});
