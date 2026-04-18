const {test, expect} =require ('playwright/test')

test('Keybord action',async({page})=>{
 
    await page.goto ('https://demo.opencart.com/en-gb?route=common/home')


})