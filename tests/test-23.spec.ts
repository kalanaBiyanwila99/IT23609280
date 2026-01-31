import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Recording...
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('karuNaakaralaa oyaata kaalaya thiyenavaanam magee email eka balalaa documents tika hariyata check karalaa mata kiyanna puLuvandha? Heta havasa vedhdhi e tika mata submit karanna thiyenvaa. Ehema naethi vunoth apee sales me maasee godak adu venavaa.');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByText('කරුණාකරලා ඔයාට කාලය තියෙනවානම් මගේ email එක බලලා documents ටික හරියට check').click();
  
});