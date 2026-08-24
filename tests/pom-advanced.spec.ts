//tests/pom-advanced.spec.ts
import {test,expect} from '../fixtures/test';

test.describe('TodoMVC-自动注入fixture',()=>{
    test('添加待办',async({todoPage})=>{
        await todoPage.goto();
        await todoPage.addTodo('买牛奶');
        await todoPage.expectTodoVisible('买牛奶');
    });
});