import {test,expect} from '@playwright/test';

test.describe('代办操作', ()=>{
  test.beforeEach(async({page})=>{
    await page.goto('https://demo.playwright.dev/todomvc');
    const textbox = page.getByRole('textbox', { name: 'What needs to be done?' });
    await textbox.fill('写测试用例');
    await textbox.press('Enter');
  });

  test('勾选待办项', async ({ page }) => {
  
  await page.getByRole('checkbox', { name: 'Toggle Todo' }).check();
  await expect(page.getByRole('checkbox', { name: 'Toggle Todo' })).toBeChecked();

  await page.getByRole('link', { name: 'Completed' }).click();
  await expect(page.getByText('写测试用例')).toBeVisible();
});

  test('双击编辑待办', async ({ page }) => {
  // // 1. 添加待办 '原始文字'
  // const textbox=page.getByRole('textbox',{name:'What needs to be done?'});
  // await textbox.fill('原始文字');
  // await textbox.press('Enter');
  // 2. 双击待办文字（dblclick），进入编辑模式
  await page.locator('.todo-list label').dblclick()
  //    提示：双击 page.getByText('原始文字')
  // 3. 编辑模式下会出现一个输入框，用 fill 改成 '修改后的文字'

  //    提示：编辑输入框可以用 page.locator('.edit')（TodoMVC 的编辑框 class）
  const textbox1=page.locator('.edit');
  // 4. 按 Enter 保存
  await textbox1.fill('修改后的文字');
  await textbox1.press('Enter');
  // 5. 断言 '修改后的文字' 可见，'原始文字' 不可见
  await expect(page.getByText('修改后的文字')).toBeVisible();
  await expect(page.getByText('写测试用例')).not.toBeVisible();
});
});



test.describe('待办统计',()=>{
  test.beforeEach(async({page})=>{
    await page.goto('https://demo.playwright.dev/todomvc');
  });

  test('待办数量统计', async ({ page }) => {
  // 1. 添加 3 个待办（可以用循环，或者写 3 遍）
  const textbox=page.getByRole('textbox', { name: 'What needs to be done?' });
  for (let i=1;i<=3;i++){
    await textbox.fill(`待办`+i);
    await textbox.press('Enter');
  }
  // 2. 断言底部 'item left' 前面的数字是 3
  //    提示：数字在 <strong> 标签里，可以用 page.locator('strong')
  //    断言文字：toHaveText('3')
  await expect(page.locator('.todo-count strong')).toHaveText('3');
  // 3. 断言列表项数量是 3：toHaveCount(3)
  //    提示：列表项的定位可以用 page.locator('.todo-list li')
  await expect(page.locator('.todo-list li')).toHaveCount(3);
});
  test.afterEach(async({page})=>{
    console.log(`用例执行完毕:${test.info().title}`);
});
});