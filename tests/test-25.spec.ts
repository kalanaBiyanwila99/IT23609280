import { test, expect } from '@playwright/test';


test('test', async ({ page }) => {
  // Recording...
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('EEye lecture ekedhi lecturer kivvaa labana sathiye extra lecture ekak dhanavaa kiyala 2026/02/06 dhavasee. Mata e dhavase thavath lecture ekak thiyanavaa. EEka nisaa mata e lecture eka miss venavaa. EEka nisaa mata e lecture ekee recording eka ganna puluvandha?');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByText('ඒයෙ lecture එකෙදි lecturer').click();
});