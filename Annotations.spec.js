const {test, expect}=require('@playwright/test')


//Annotations-.only .skip
//Only

// test.only('test1',async ({page})=>{
//   console.log('this is test1')
// })

//SKIp

// test.skip('test2',async ({page})=>{
//   console.log('this is test2')
// })

//Skip annotation based on the surtained condition

// test('test3',async ({page,browserName})=>{
//   console.log('this is test3')
//   if (browserName==='chromium') 
//     {
//  test.skip() 
//  }
// })

//Fixme-

// test('test4',async ({page})=>{
//     test.fixme()
//   console.log('this is test4')
//  })

//Fail-----not understand
    // test ('test5',async({page})=>{
    //  test.fail()
    //  console.log('this my test 5')
    //  expect(1).toBe(2);  //act 
    // })
 //Fail 2nd approch-
    // test ('test6',async({page, browserName})=>{
    //     console.log('this my test 6')
    //     if (browserName==='chromium')
    //     {
    //      test.fail()
    //     }

    // })
     //slow Annotation-
    // test ('test7',async({page})=>{
    //     console.log('this my test 7')
    //     test.slow()
    // test .setTimeout(5000)
    //     await page.goto ('https://www.demoblaze.com/index.html')
    // })