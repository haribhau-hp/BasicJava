//const { test, expect } = require('@playwright/test');
import {test,expect} from '@playwright/test'

test.beforeAll(async()=>{
    console.log('test is beforeAll Hook....')
})
test.afterAll(async()=>{
    console.log('this is afterAll Hook....')
})
test.beforeEach(async()=>{
    console.log('this is beforeEach Hook....')
})
test.afterEach(async()=>{
    console.log('this is AfterEach Hook....')
})


test.describe.skip('group 1',()=>{
test('test 1',async({page})=>{
    console.log('this my test 1....') })
test('test 2',async({page})=>{
    console.log('this my test 2....') })
})

test.describe('group 2',()=>{
test('test 3',async({page})=>{
    console.log('this my test 3....') })
test('test 4',async({page})=>{
    console.log('this my test 4....') })
})
 



