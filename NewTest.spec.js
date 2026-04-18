const{ test, expect }= require('@playwright/test');

test('Home Page',async({page})=>{


    await page.goto('https://www.amazon.in/ref=nav_logo');

    //expect(page).toHaveTitle('');


await page.close();
}
)