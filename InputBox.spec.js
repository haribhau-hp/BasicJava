//not RUN
const {test, expect }=require('@playwright/test')
test('handle inputbox',async ({page})=>{
   await page.goto('https://grotechminds.com/automate-me/')
   await page.locator('.elementor-flip-box__layer__title',{name:'Alert'}).click()
     await card.hover(); 
  //radio button
  //await page.locator("").click()
  await page.fill("//input[@id='fname']",'hari')
   //await expect(await page.locator("javascript")).toBeChecked()
   //await expect(await page.locator("javascript")).isChecked())

//    Inputbox -firstname = need valid locator
//   await expect (await page.locator("//input[@placeholder='Username']")).toBeVisible()
//   await expect (await page.locator("//input[@placeholder='Username']").toBeEmpty()
//     await expect (await page.locator("//input[@placeholder='Username']")).toBeEditable()
//     await expect (await page.locator("//input[@placeholder='Username']")).toBeEnabled()

  //page.fill("//input[@id='name']",'hari')
  //await page.locator("//input[@id='name']").fill ("hari")
  await page.waitForTimeout(5000);//pausing the code
}
)
