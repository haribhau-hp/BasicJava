import { test, expect } from '@playwright/test'
test('test',async ({page})=>{
    await page.goto('https://www.demoblaze.com/index.html')
    await page.locator('#login2').click()
   await page.locator('#loginusername').fill("haribhaipete")
   await page.locator('#loginpassword').fill('pete123')
   await page.locator('//button[normalize-space()="Log in"]').click()  



}
)