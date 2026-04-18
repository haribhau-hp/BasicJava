const {test, expect} =require ('playwright/test')

test('Mouse double click',async({page})=>{
 
    await page.goto ('https://demo.opencart.com/en-gb?route=common/home')


})