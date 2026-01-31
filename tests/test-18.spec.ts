import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Recording...
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Api      heta engalanthaya saha     shri lankaava athara paevaethvena cricket match ekak balanna yanava   \n\nOyath    enavadha?');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByText('අපි හෙට එන්ගලන්තය සහ ශ්‍රි ලන්කාව අතර පැවැත්වෙන cricket match').click();
});