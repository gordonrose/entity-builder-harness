import {test, expect} from '@playwright/test';

test('The previous Fields URL opens the same shared text-input starting point', async ({page}) => {
  await page.goto('/fields');
  await expect(page.getByRole('main').getByRole('textbox', {name:'Text', exact:true})).toBeVisible();
  await expect(page.locator('.controls-main').locator('input,textarea,select,button')).toHaveCount(2);
  await expect(page.getByRole('link', {name:'Forms', exact:true})).toHaveAttribute('aria-current','page');
  await expect(page.getByRole('link', {name:'Fields', exact:true})).toHaveCount(0);
});
