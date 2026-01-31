import { test, expect } from '@playwright/test';

test('Pos_Fun_0001 - Convert simple Singlish sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.getByRole('textbox').first();
  await inputBox.fill('mata godaak sathutuyi');

  await page.waitForTimeout(2000);

  const outputBox = page.locator('textarea').nth(1);
  await expect(outputBox).toBeVisible();
});
