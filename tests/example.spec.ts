import { test, expect } from '@playwright/test';

test('Verify Mutual Drug login page title', async ({ page }) => {
  await page.goto('https://stage-orders.mutualdrug.com/sign-in');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Mutual Drug/i);
});

test('Verify Sign In page is displayed', async ({ page }) => {
  await page.goto('https://stage-orders.mutualdrug.com/sign-in');

  // Click the get started link.
  await page.getByRole('link', { name: 'Sign In' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
});
