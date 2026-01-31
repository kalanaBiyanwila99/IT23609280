import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Recording...
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Matadhaenvaedakarannabaehae.');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.locator('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap').click();
  await page.locator('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap').click();
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Matadhaenvaedakarannabaehae.');
  await page.locator('div').filter({ hasText: /^මටදැන්වැඩකරන්නබැහැ\.$/ }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Matadhaenvaedakarannabaehae.');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
});