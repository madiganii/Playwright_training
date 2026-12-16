
import { test, expect } from '@playwright/test'

test.beforeEach('webpageLaunch', async ({ page }) => {

    await page.goto('https://demowebshop.tricentis.com/')


})

test('practice', async ({ page }) => {

    const cards = page.locator('.product-item')
    const cardCount = cards.count()
    const productValidation: string = '$25 Virtual Gift Card'
    const product = page.locator('.product-title')

    for (let i = 0; i < await cardCount; i++) {

        // const price = await cards.locator("//span[@class='price actual-price']").nth(i).innerText()

        // console.log("Price of the product is " + price)

        if (await product.nth(i).innerText() == productValidation) {
            const price = await cards.locator("//span[@class='price actual-price']").nth(i).innerText()
            const productName = await product.nth(i).innerText()
            console.log("Name of the product is " + productName)
            console.log("Price of the product is " + price)
            break;

        }
    }




})