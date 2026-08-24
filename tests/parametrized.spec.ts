// tests/parametrized.spec.ts
import {test,expect} from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

//测试数据：多组不同的待办文字
const testCases=[
    {text:'中文待办',desc:'中文字符'},
    { text: 'English Todo', desc: '英文字符' },
    { text: '123456', desc: '纯数字' },
    { text: '!@#$%^&*()', desc: '特殊字符' },
    { text: '混合 Todo 123', desc: '中英数混合' },
];

//循环生成5个用例
for (const tc of testCases){
    test(`添加待办 - ${tc.desc}`,async({page})=>{
        const todo=new TodoPage(page);
        await todo.goto();
        await todo.addTodo(tc.text);
        await todo.expectTodoVisible(tc.text);
        await todo.expectTodoCount(1);
    });
}