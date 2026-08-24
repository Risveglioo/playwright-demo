//tests/pom.spec.ts
import {test,expect} from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

test.describe('TodoMVC - POM 版本',()=>{
    let todo:TodoPage;

    test.beforeEach(async({page})=>{
        todo=new TodoPage(page); //每个用例前创建页面对象
        await todo.goto();
    });

    test('添加单个待办',async()=>{
        await todo.addTodo('买牛奶');
        await todo.expectTodoVisible('买牛奶');
        await todo.expectTodoCount(1);
        await todo.expectRemainingCount(1);
    });

    test('批量添加待办',async()=>{
        await todo.addTodos(['买牛奶','写代码','睡觉']);
        await todo.expectTodoCount(3);
        await todo.expectRemainingCount(3);
    });

    test('删除待办',async()=>{
        await todo.addTodo('要被删除的待办');
        await todo.deleteTodo('要被删除的待办');
        await todo.expectTodoHidden('要被删除的待办');
        await todo.expectTodoCount(0);
    });

    test('勾选待办并筛选 Completed',async()=>{
        await todo.addTodo('已完成的任务');
        await todo.toggleTodo('已完成的任务');
        await todo.filterBy('Completed');
        await todo.expectTodoVisible('已完成的任务');
        await todo.expectUrlContains('#/completed');
    });

    test('编辑待办文字', async () => {
    await todo.addTodo('原始文字');
    await todo.editTodo('原始文字', '修改后的文字');
    await todo.expectTodoVisible('修改后的文字');
    await todo.expectTodoHidden('原始文字');
  });

  test('清除已完成的待办',async()=>{
    //1.添加一个待办
    await todo.addTodo('要被清除的任务');
    //2.勾选它
    await todo.toggleTodo('要被清除的任务');
    //3.调用clearCompleted清除
    await todo.clearCompleted();
    //4.断言
    await todo.expectTodoHidden('要被清除的任务');
    await todo.expectTodoCount(0);

  });
});