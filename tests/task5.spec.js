import { expect, test } from '@playwright/test';
test('upload file', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/upload', {timeout: 50000});
    await page.locator('#file-upload').setInputFiles('./resources/images.jpg');
    await page.locator('#file-submit').click();

    await expect(page.locator('.example>h3')).toHaveText('File Uploaded!');
    await expect(page.locator('#uploaded-files')).toHaveText('images.jpg');
})