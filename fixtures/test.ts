// fixtures/test.ts
import {test as base} from '@playwright/test';
import {TodoPage} from '../pages/TodoPage';

//定义自定义 fixture 的类型
type MyFixtures={
    todoPage:TodoPage;
};

//扩展 base test，添加todoPage fixture
export const test=base.extend<MyFixtures>({
    todoPage:async({page},use)=>{
        //每个用例自动创建TodoPage实例
        await use(new TodoPage(page));
    },
});

//重新导出expect,用例里从这里导入
export {expect} from '@playwright/test';