
    const {test, expect}= require('@playwright/test')
const { text } = require('node:stream/consumers')

    test('multiselect dropdown',async ({page})=>{
     await page.goto ('https://testautomationpractice.blogspot.com/')

     //select multiple options from multi select dropdown
     //await page.selectOption('#colors',['Blue','Red','Yellow'])

     //Assertions-
     //1)check number of option is dropdown 
    //const options = await page.locator('#colors option')
    //await expect(options).toHaveCount(7)

    //2) check number of options in dropdown using JS array-
    // const options=await page.$$('#colors option')
    //console.log("number of option:",options.length)  //first Approach
    //await expect (options.length).toBe(7)              //2nd approach

    //3)check presence of value of the dropdown
     const content=await page.locator('#colors').textContent()
      await expect(content.includes('Black')).toBeTruthy(); //Negative test cases 



     await page.waitForTimeout(5000)
    }
)