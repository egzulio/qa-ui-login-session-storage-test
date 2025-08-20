import { expect, test } from '@playwright/test';

test.describe('Login tests', () => {
  test('Verify that user is logged in', async ({ page }) => {
    await page.goto('/secure');

    const headingText = 'Welcome to the Secure Area';
    await expect(page.getByText(headingText)).toBeVisible();
  });
});
