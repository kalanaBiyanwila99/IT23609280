import { test, expect } from '@playwright/test';

test('Pos_Fun_0001 - Convert simple Singlish sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  // Find first textarea (input)
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('mata godaak sathutuyi');

  // Wait for translation to process
  await page.waitForTimeout(3000);

  // Assertion: page should contain Sinhala characters
  await expect(page.locator('body')).toContainText(/[අ-ෆ]/);
});
