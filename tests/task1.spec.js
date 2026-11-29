import { test, expect } from '@playwright/test';

test('checking of opening page', async ({page, context})=>{
    await page.goto('https://the-internet.herokuapp.com/windows');
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('link', { name: 'Click Here' }).click()
            ]);
await expect(newPage).toHaveURL('https://the-internet.herokuapp.com/windows/new');
await expect(newPage.locator('.example>h3')).toHaveText('New Window');
})