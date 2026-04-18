
//locate single element=
//start=

//const {test,expect} =require('@playwright/test');

import {test,expect} from 'playwright/test'

test('Locators',async ({page})=>{

    await page.goto('https://www.demoblaze.com/index.html');

    //how to to locate element in playwright 
    //Click on the login button --property
    //1 st approch
    //await page.locator('id=login2'),click()
    //2nd Approch
    await page.click('id=login2');

    //Fill the username field --CSS
     //1st approch 
    //await page.locator('#loginusername').fill("Haribhau")
    //2 nd approch
    await page.fill('#loginusername','Haribhau')
    //3rd Approch
    //await page.type('#loginusername','Haribhau')

    //Fill the password --css
    //1st apporoch
    //await page.locator('input[id=#oginpassword]').fill("hari@12")
    //2nd apporoch
    await page.fill("input[id='loginpassword']",'Hari@12')

        //click on the log in --xpath
        await page.click("//button[normalize-space()='Log in']")

        //verify logout link presence  --xpath
        const logoutlink= await page.locator("//a[@id='logout2']")
         await expect(logoutlink).toBeVisible();

         await page.close()
 

})

//Locate multiple element