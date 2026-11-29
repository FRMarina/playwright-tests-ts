import { expect, test } from '@playwright/test';

test('Confirm has clicked', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    const [dialog] = await Promise.all([
            page.waitForEvent('dialog').then(async d =>{
                expect(d.message()).toBe('I am a JS Confirm');
                    await d.accept();
                    return d;
            }),
            page.getByRole('button', {name: 'Click for JS Confirm'}).click()
    ])
    await expect(page.locator('#result')).toHaveText('You clicked: Ok');
})