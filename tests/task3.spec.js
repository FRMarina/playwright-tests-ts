import { test, expect } from '@playwright/test';

test('check Control button', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/key_presses');
    await page.locator('#target').press('Control');
    await expect(page.locator('#result')).toHaveText('You entered: CONTROL');
})