import { test, expect } from '@playwright/test'
test('page screenshot',async ({page})=>{
    await page.goto ('https://www.demoblaze.com/index.html')
    await page.screenshot({ path:'C:\\PlaywrightAutomation_VSCodeExtension\\tests\\Screenshot\\'+Date.now()+'_Homepage.png'})
})

test('Full page screenshot', async ({page})=>{
  await page.goto('https://www.demoblaze.com/index.html')
  await page.screenshot({path:'C:\\PlaywrightAutomation_VSCodeExtension\\tests\\Screenshot\\'+Date.now()+'_FullPage.png',fullPage:true})
})

test.only('Element screenshot',async ({page})=>{
    await page.goto('https://demo.opencart.com/')
    await page.locator('#//*[@id="content"]/div[2]/div[1]/div').screenshot({path:'C:\\PlaywrightAutomation_VSCodeExtension\\tests\\Screenshot\\'+Date.now()+'_Macbook.png'} )
})