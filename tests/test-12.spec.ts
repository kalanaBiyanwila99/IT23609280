import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Recording...
  await page.goto('https://www.swifttranslator.com/');
  await page.getByText('Singlish ↔ English TranslatorHelpSwitch Typing LanguageSinglishSinhala').click();
  await page.getByText('Singlish ↔ English TranslatorHelpSwitch Typing LanguageSinglishSinhala').click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama heta office yanna hadhannee  meeting ekak thiyena nisaa. e meeting eka 9.30 AM patan gannavaa kiyalaa email eken kiyala thiyenavaa. karuNaakaralaa oyaa e meeting eka saha documents tika hariyata balalaa mata kiyanna puLuvandha? meeting eka passe api thrikunaamale trip ekak yanna hadhannee. Eka nisaa dhaenma arrangements tika karanavaa. oyaata velaava thiyenavaanam WhatsApp  reply ekak dhaanna.');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByText('මම හෙට office යන්න හදන්නේ').click();
});