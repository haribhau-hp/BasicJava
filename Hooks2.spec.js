import {test,expect} from '@playwright/test'

let page
test.beforeEach(async({browser})=>{
    page =await browser.newPage()
    await page.goto('https://www.demoblaze.com/index.html')
    await page.locator('#login2').click()
   await page.locator('#loginusername').fill("haribhaipete")
   await page.locator('#loginpassword').fill('pete123')
   await page.locator('//button[normalize-space()="Log in"]').click()   
}
)

test.afterEach(async ()=>{
await page.locator('#logout2').click()
}
)

test('Home page test',async()=>{
//Home Page-
    const products =await page.$$('.hrefch')
    expect (products).toHaveLength(9)

})
test('add product to cart',async()=>{
//add product to cart-
     await page.locator('').click
     await page.locator('').click
})