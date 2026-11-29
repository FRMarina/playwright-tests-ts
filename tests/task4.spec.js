import { expect, test } from '@playwright/test';

test('check drag and drop function', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
    const columnA = page.locator('#column-a');
    const columnB = page.locator('#column-b');
    await columnA.dragTo(columnB);

    await expect(columnA).toHaveText('B');
    await expect(columnB).toHaveText('A');
})