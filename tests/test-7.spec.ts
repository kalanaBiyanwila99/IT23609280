import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Recording...
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('suba Udhaeesanak! mama adha udhe bus ekedhi oyaata kathaa karaa.. Oyaata aehenna naethuva aethi.');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByText('සුබ උදෑසනක්! මම අද උදෙ bus').click();
});