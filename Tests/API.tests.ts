import { test, expect  } from '@playwright/test';
import { Task, task1, task1updated} from "../Api/TestData.ts";


test('Post new task', async ({ request }) =>
{
    const response = await request.post("/tasks", { data : task1});   
    expect(response.ok).toBeTruthy();

    const body = await response.json() as { id: number };
    task1.id = body.id;

});

test('Get task by id', async ({request}) =>
{
    const response = await request.get(`/tasks/${task1.id}`);
    const jsonbody = await response.json() as Task;
    expect(jsonbody).toEqual(task1);      
});

test('Put task by id', async ({request}) =>
{
    const response = await request.put(`/tasks/${task1.id}`, { data : task1updated});
    const jsonbody = await response.json() as Task;
    expect(jsonbody).toEqual(task1updated);   

});


test('Delete task', async ({request}) =>
{
    const response = await request.delete(`/tasks/${task1.id}`);
    expect(response.ok).toBeTruthy();
    
    // const get = await request.get(`/tasks/${task1.id}`);
    // expect(get.status()).toBe(404); 
});


