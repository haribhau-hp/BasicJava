const {test, expect} =require ('playwright/test')

test('Mouse Hover',async({page})=>{
 
    await page.goto ('https://demo.opencart.com/en-gb?route=common/home')
    const desktops= await page.locator('//a[normalize-space()="Desktops"]')
    const macbook=await page.locator('//a[normalize-space()="Mac (1)"]')
     await desktops.hover()
     await macbook.hover()

     await page.waitForTimeout(5000)
    




}
)