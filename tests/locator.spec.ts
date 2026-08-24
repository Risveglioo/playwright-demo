import { test,expect } from '@playwright/test';

test.describe('元素定位练习',()=>{

    test.beforeEach(async({page})=>{
        await page.goto('https://demo.playwright.dev/todomvc');
    });

    test('标题存在',async({page})=>{
    const heading=page.getByRole('heading',{name:'todo'})
    await expect(heading).toBeVisible()
});

test('添加待办',async({page})=>{
    const textbox=page.getByRole('textbox',{name:'What needs to be done?'})
    await textbox.fill('买牛奶');
    await textbox.press('Enter');
    await expect(page.getByText('买牛奶')).toBeVisible()
});

test('点击 Active 筛选',async({page})=>{
    const textbox=page.getByRole('textbox',{name:'What needs to be done?'})
    await textbox.fill('买牛奶');
    await textbox.press('Enter');
    await page.getByRole('link',{name:'Active'}).click();
    await expect(page).toHaveURL(/#\/active/)
});

test('删除待办',async({page})=>{
    const textbox=page.getByRole('textbox',{name:'What needs to be done?'})
    await textbox.fill('买牛奶');
    await textbox.press('Enter');
    await page.getByText('买牛奶').hover();
    await page.locator('.destroy').click();
    await expect(page.getByText('买牛奶')).not.toBeVisible();
});
});
