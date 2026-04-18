// const{test,expect} =require ('@playwright/test')

// var userid;

// test("get user",async({request})=>{
//     const response=await request.get('https://regres.in/api/user?page=2')
//     console.log(await response.json())
//      expect(response.status()).toBe(200)
// })

// test('create user',async({request})=>{
//     const response=await request.post('https://regres.in/api/user',
//                                      { 
//                                         data:{"name": "hari","job":"QA"},
//                                         Headers:{"Accept":"application/json"}
//                                      }
//                                      )             
//     console.log(await response.json())
//     expect(response.status()).toBe(201)
//      var res=await response.json()
//                 userid=res.id
// })

// test('Update user',async({request})=>{
//     const response=await request.put('https://regres.in/api/user/'+userid,
//                                      { 
//                                         data:{"name": "hari","job":"Tester"},
//                                         header:{"Accept":"application/json"}
//                                      }
//                                      )             
//     console.log(await response.json())
//     expect(response.status()).toBe(200)
// }  
// )

// test('get user',async({request})=>{
// const response=await request.delete('https://regres.in/api/user/'+userid)
// expect (response.status().toBe(204))

// })


//chat gpt code-
const { test, expect } = require('@playwright/test')
var userid;
test("get user list", async ({ request }) => {
    const response = await request.get('https://dummyjson.com/users')
    console.log(await response.json())
    expect(response.status()).toBe(200)
})

test('create user', async ({ request }) => {
    const response = await request.post('https://dummyjson.com/users/add',
        {
            data: { "name": "hari", "job": "QA" },
            headers: { "Accept": "application/json" }
        }
    )
    const res = await response.json()
    console.log(res)
    expect(response.status()).toBe(201)

    userid = res.id
})

test('update user', async ({ request }) => {
    const response = await request.put('https://dummyjson.com/users/1' + userid,
        {
            data: { "name": "hari", "job": "Tester" },
            headers: { "Accept": "application/json" }
        }
    )
    console.log(await response.json())
    expect(response.status()).toBe(200)
})

test('delete user', async ({ request }) => {
    const response = await request.delete('https://dummyjson.com/users/1' + userid)
    expect(response.status()).toBe(204)
})