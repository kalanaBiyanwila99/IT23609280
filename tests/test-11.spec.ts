import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByText('Singlish ↔ English TranslatorHelpSwitch Typing LanguageSinglishSinhala').click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('yaluvaa oyaage asaniipa thathve kohomadha dhaen?');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByText('යලුවා ඔයාගෙ අසනීප තත්වෙ කොහොමද දැන්?').click();
});