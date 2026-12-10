import {test,expect} from '@playwright/test'

test.beforeEach(async({page})=>{

    page.goto('https://testautomationpractice.blogspot.com/')


})

test('Data Entry',async({page})=>{

await page.locator("//label[text()='Name:']/following-sibling::input[@id='name']").fill('Nandhan')


//Preceing example - //input[@id='email']/preceding-sibling::label[text()='Email:']


})