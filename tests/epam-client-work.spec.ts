import { test, expect } from '@playwright/test';

test.describe('EPAM website navigation', () => {
  test('opens Client Work from Services menu', async ({ page }) => {
    await page.goto('https://www.epam.com/');

    await page.getByRole('menuitem', { name: 'Services' }).hover();
    await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

    await expect(page.getByText('Client Work')).toBeVisible();
  });
});
