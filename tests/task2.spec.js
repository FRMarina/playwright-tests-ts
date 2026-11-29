import { test, expect } from '@playwright/test';

test('test cursor with click', async({page})=>{
        await page.goto('https://the-internet.herokuapp.com/hovers');
        const block = page.locator('.figure').nth(2);
        await block.hover();
        await block.getByRole('link', {name: 'View profile'}).click();

    await expect(page).toHaveURL('https://the-internet.herokuapp.com/users/3');
    await expect(page.locator('h1')).toHaveText('Not Found');
})