// pages/TodoPage.ts
import {Page,expect} from '@playwright/test';

export class TodoPage{
    // 构造函数接收page，保存起来
    constructor(private page:Page){}

    // 元素定位（用 getter 封装）
    private get inputBox(){
        return this.page.getByRole('textbox',{name:'What needs to be done?'});
    }

    private get todoList(){
        return this.page.locator('.todo-list');
    }

    private get countBadge(){
        return this.page.locator('.todo-count strong');
    }

    //操作方法
    /**打开 TodoMVC页面 */
    async goto(){
        await this.page.goto('https://demo.playwright.dev/todomvc');
    }

    /**添加一个待办 */
    async addTodo(text:string){
        await this.inputBox.fill(text);
        await this.inputBox.press('Enter');
    }

    /**批量添加多个待办 */
    async addTodos(texts:string[]){
        for (const text of texts){
            await this.addTodo(text);
        }
    }

    /**删除指定文字的待办 */
    async deleteTodo(text:string){
        //先 hover,删除按钮才会出现
        await this.page.getByText(text).hover();
        //在待办列表里找删除按钮（缩小范围）
        await this.todoList.locator('.destroy').click();
    }

    /**勾选指定文字的待办 */
    async toggleTodo(text:string){
        //先定位到包含该文字的li，再找里面的复选框
        await this.todoList.locator('li',{hasText:text}).locator('.toggle').check();
    }

    /**按状态筛选：All / Active / Completed */
    async filterBy(type:'All'|'Active'|'Completed'){
        await this.page.getByRole('link',{name:type}).click();
    }

    /**双击编辑待办文字 */
    async editTodo(oldText:string,newText:string){
        await this.page.getByText(oldText).dblclick();
        const editInput=this.page.locator('.edit');
        await editInput.fill(newText);
        await editInput.press('Enter');
    }

    /**清除已完成的待办 */
    async clearCompleted(){
        await this.page.getByRole('button',{name:'Clear completed'}).click();
    }

    //断言方法
    async expectTodoVisible(text:string){
        await expect(this.page.getByText(text)).toBeVisible();
    }

    async expectTodoHidden(text:string){
        await expect(this.page.getByText(text)).not.toBeVisible();
    }

    async expectTodoCount(count:number){
        await expect(this.todoList.locator('li')).toHaveCount(count);
    }

    async expectRemainingCount(count:number){
        await expect(this.countBadge).toHaveText(String(count));
    }

    async expectUrlContains(path:string){
        await expect(this.page).toHaveURL(new RegExp(path));
    }
}