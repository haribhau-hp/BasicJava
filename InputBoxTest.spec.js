import { test, expect } from '@playwright/test';

test('alert test', async ({ page }) => {

  await page.goto('https://grotechminds.com/automate-me/');

  // Hover on Alert card
  const card = page.locator('.elementor-flip-box').filter({ hasText: 'Alert' });
  await card.hover();

  // Click Read More (opens new page)
  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    card.locator('text=Read More').click()
  ]);

  // Handle alert
  newPage.on('dialog', dialog => dialog.dismiss());

  await newPage.getByRole('button', { name: 'Alert1' }).click();

});