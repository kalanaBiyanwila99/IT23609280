import { test, expect } from '@playwright/test';


test('test', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByText('Singlish ↔ English TranslatorHelpSwitch Typing LanguageSinglishSinhala').click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('karuuNaakarala mata podi velaavak dhenna mama balalaa kiyannam.');
  await page.getByText('කරූණාකරල මට පොඩි වෙලාවක් දෙන්න මම බලලා කියන්නම්').click();
});