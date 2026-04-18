const {test, expect} =require ('playwright/test')

test('Right Click',async({page})=>{
 
    await page.goto ('https://demo.opencart.com/en-gb?route=common/home')



})