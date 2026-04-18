const {test,expect}=require('@playwright/test')

test('AssertionsTest',async({page})=>{

await page.goto('https://demo.nopcommerce.com/register')


    //List of Assertion(hard Assertion)
    //1 -expect(page).tohaveURl()    -page has URl
    await expect(page).toHaveURL('https://demo.nopcommerce.com/register');

    //2-expect(page).toHaveTitle()  -page has title
   await expect(page).toHaveTitle('nopCommerce demo store. Register');

    //3-expect(locator).toBeVisible()    Element is visible
    const logoElement=await page.locator('.header-logo')       //Its use for more understanding
    await expect (logoElement).toBeVisible()

    //4-expect(locator).toBeEnabled()-control is enabled
    const searchStoreBox =await page.locator('#small-searchterms')
    await expect(searchStoreBox).toBeEnabled()

    // //5 -expect(locator).toBeDisabled()- Element is disabled
    // const hrDetails = page.locator('.oxd-select-text--disabled');
    //  await expect(hrDetails).toBeVisible(); -----------///////(error)

   //6-expect(locator).toBechecked()   -radio/checkbox is checked
   const maleRadioButton=await page.locator('#gender-male')
   await maleRadioButton.click()   //select radio button    
   await expect (maleRadioButton).toBeChecked( )
  //checkbox
   const newslettercheckbox=await page.locator('#NewsLetterSubscriptions_0__IsActive')
   await expect(newslettercheckbox).toBeChecked()


   //7-expect(locator).toHaveAttributes() ---element has attributes
   const regButton =await page.locator('#register-button')
   await expect(regButton).toHaveAttribute('type','submit')


   //8-expect(locator).toHaveText()   ---element matchess text(Full text match)
   await expect(await page.locator('  .page-title h1')).toHaveText('Register')//full test value


   //9-expect(locator).toHaveText()     ---element contains matches(partial test match)
   await expect(await page.locator('  .page-title h1')).toContainText('Reg')//partial test value


   //10-expect(locator).toHaveValue(value) ----input has value
   const emailInput=await page.locator('#Email')
   await emailInput.fill('test@table.com')
   await expect(emailInput).toHaveValue('test@table.com') ///////(error)


    // //11- expect(locator).toHaveCount() -----list of elements has given length
   //const options= await page.locator('#products-orderby option')
   //await expect(options).toHaveCount(6)

   
   //12-expect(locator).not.toHaveCount()-----its use for negative assertion(its applicable for all above 10 assertion)
   //expect (locator).toHaveCount()
   
})

//run terminal command--npx playwright test HardAssertions.spec.js --project=chromium --headed