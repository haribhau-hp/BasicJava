import {test,expect} from '@playwright/test'

test('Home page test',async({ page})=>{

    await page.goto('https://www.demoblaze.com/index.html')
    //login-
   await page.locator('#login2').click()
   await page.locator('#loginusername').fill("haribhaipete")
   await page.locator('#loginpassword').fill('pete123')
   await page.locator('//button[normalize-space()="Log in"]').click()

    //Home Page-
    const products =await page.$$('.hrefch')
    expect (products).toHaveLength(9)


    //logout-

    await page.locator('#logout2').click()


})

test('add to cart',async({test})=>{
    //login-
   await page.locator('#login2').click()
   await page.locator('#loginusername').fill("haribhaipete")
   await page.locator('#loginpassword').fill('pete123')
   await page.locator('//button[normalize-space()="Log in"]').click()



    //add product to cart
     await page.locator(' ')

    //logout
    await page.locator('#logout2').click()




})