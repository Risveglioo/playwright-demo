import {test,expect} from '@playwright/test';

test.describe('待办列表功能',()=>{
//每个用例执行前，自动打开页面
test.beforeEach(async({page})=>{
    await page.goto('https://demo.playwright.dev/todomvc');
});

test('添加待办',async({page})=>{
    //不用再写page.goto了，beforeEach已经打开了
    const textbox=page.getByRole('textbox',{name:'What needs to be done?'});
    await textbox.fill('买牛奶');
    await textbox.press('Enter');
    await expect(page.getByText('买牛奶')).toBeVisible();
});

test('删除待办',async({page})=>{
    //这里页面也已经打开了
    // ...
});

test.afterEach(async({page})=>{
    await page.screenshot({path:`scrennshots/${Date.now()}.png`});
})
});