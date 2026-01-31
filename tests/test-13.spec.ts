import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByText('Singlish ↔ English TranslatorHelpSwitch Typing LanguageSinglishSinhala').click();
  await page.locator('div').nth(2).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Magee bara 13kg kin aduvelaa!!');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByText('මගේ බර 13kg කින් අඩුවෙලා!!').click();
});