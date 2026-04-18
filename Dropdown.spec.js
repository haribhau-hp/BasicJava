const{test, expect}=require('@playwright/test')

test("handle dropdowns",async ({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');
//multiple ways to select dropdown-

//await page .locator("#country").SelectOption({label:India});  //label/visible text
//await page.locator("#country").selectOption('India')    //visible text
//await page.locator("#country").selectOption({value: 'uk'})    //visible value
//await page.locator("#country").selectOption({index:1})        //Select index
//await page.selectOption("#country",'India')     //by test

//Assertions-
//1.we can check number of options in dropdown--approch 1
//const options=await page.locator("#country option")
//await expect(options).toHaveCount(10)

//2-check number of option in the dropdown --approch -2
//const options=await page.$$('#country option')
//console.log("number of options",options.length)
//await expect(options.length).toBe(10)

//3-Approch (A)-check the presence of value in the dropdown -Approch 3
//const content=await page.locator("#country").textContent()
//await expect(content.includes('India')).toBeTruthy(); 

//4-Approch(B)- check presence of value int0 the dropdown (all value displayed in the result)--using looping statement
//  const options=await page.$$('#country option')
//   let status=false;
//        for (const option of options)
// {
//         //console.log(await option.textContent())
//         let value=await option.textContent();
//         if(value.includes('France'))
//         {
//         status=true;
//         break;
//         }
// }
// expect (status).toBeTruthy();      //this all looping statement im not understand properly

//5-select from the dropdown using loop
const options=await page.$$('#country option')
       for(const option of options)
{
        let value=await option.textContent();
        if(value.includes('France'))
        {
        //await page.selectOption("#country", value)
        await page.selectOption('#country', 'France')
        break;
        }
}

await page.waitForTimeout(5000)
})