const {test,expect}=require('@playwright/test')

test("soft assertions",async ({page})=>{


await page.goto("https://www.demoblaze.com/index.html")

// //hard assertion-(when the hard assertion is failed that will be terminate your excution )
// await expect (page).toHaveTitle('STORE123')
// await expect (page).toHaveURL("https://www.demoblaze.com/index.html")
// await expect (page.locator('.navbar-brand')).toBeVisible()

//Soft assertion-(.soft)-when soft assertion got failed still rest of code will be excuted,that means soft assertion will not terminate rest of code. 
await expect.soft(page).toHaveTitle('STORE123')
await expect.soft(page).toHaveURL("https://www.demoblaze.com/index.html")
await expect.soft(page.locator('.navbar-brand')).toBeVisible()



 



})