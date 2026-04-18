const {test,expect}=require ('@playwright/test')

test('login page',async({page})=>{
await page.goto('https://www.demoblaze.com/index.html')
await page.getByRole('link',{name:'Log in'}).click()
await page.locator('#loginusername').click()
await page.locator('#loginusername').fill('haribhaipete')
await page.locator('#loginusername').press('Tab')
await page.locator('#loginpassword').fill('pete123')
await page.getByRole('button',{name:'Log in'}).click()

}
)