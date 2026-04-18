import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { HomePage } from '../pages/HomePage.js';

 
test('Page object module',async({page})=>{
    //Login
    const login=new LoginPage(page)
    await login.gotoLoginPage()
    await login.login('haribhaipete','pete123')
    //Home
    // const home=new HomePage(page)
    // await home.addProductToCart('Nexus5')
    // await page.waitForTimeout(3000)
    // await home.gotoCart()

    //Cart

})
