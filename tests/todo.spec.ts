import {test,expect} from '@playwright/test';

test('has todo',async ({page})=>{
    await page.goto('https://demo.playwright.dev/todomvc');

    await expect(page).toHaveTitle(/Todo/);

});