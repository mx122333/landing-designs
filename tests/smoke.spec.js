const { test, expect } = require('@playwright/test');

test.describe('landing page', () => {
  test('has core metadata and content', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Landing Designs/);
    await expect(page.locator('meta[name="viewport"]')).toHaveAttribute('content', /width=device-width/);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('main')).toBeVisible();
  });

  test('primary navigation reaches page sections', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Проекты' }).click();
    await expect(page.locator('#projects')).toBeInViewport();
    await page.getByRole('link', { name: 'О проекте' }).click();
    await expect(page.locator('#about')).toBeInViewport();
  });
});