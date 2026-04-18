const {test,expect, chromium} = require('@playwright/test')

test('handle page/windows',async()=>{

    const browzer=await chromium.launch()
    const context=await browzer.newContext()

    const page1=await context.newPage()
    const page2=await context.newPage()

     const allPages=context.pages()
     console.log("no of pages created",allPages.length)

     await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
     await expect(page1).toHaveTitle('OrangeHRM')

     await page.waitForTimeout(30000)

     await page2.goto('https://orangehrm.com/')
     await expect(page2).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM')
     await page.waitForTimeout(30000)
})