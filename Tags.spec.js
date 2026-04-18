const {test, expect} =require ('playwright/test')

test('test1@sanity',async ({page})=>{
  console .log('this my test 1....')
})

test('test2@sanity',async ({page})=>{
  console .log('this my test 2....')
})

test('test3@reg',async ({page})=>{
  console .log('this my test 3....')
})

test('test4@reg',async ({page})=>{
  console .log('this my test 4....')
})

test('test5@sanity@reg',async ({page})=>{
  console .log('this my test 5....')
})


//How to run command-npx playwright test tests/Tags.spec.js --project=chromium --headed --grep "@reg" --grep-invert "@Sanity"