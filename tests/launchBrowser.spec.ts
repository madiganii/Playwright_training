
import {test,expect} from '@playwright/test'


test('Launch Broswer',async({page})=>{


    await page.goto('https://www.saucedemo.com/')

    await page.waitForTimeout(2000)

    await expect(page).toHaveTitle(/Swag Labs/)



})


test('launch other URL',async({page})=>
{

    await page.goto('https://playwright.dev/')

    await expect(page).toHaveTitle(/Fast and reliable/)
})