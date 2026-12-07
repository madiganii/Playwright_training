//update in Github

import { test, expect, Page } from "@playwright/test";


async function login(page: Page, userName: string, password: string) {

    await page.goto('https://www.saucedemo.com/')

    await page.getByPlaceholder('Username').fill(userName)
    await page.waitForTimeout(2000)

    await page.locator('#password').fill(password)
    await page.waitForTimeout(2000)

    await page.locator('#login-button').click()
    await page.waitForTimeout(2000)


}

async function logout(page: Page) {

    await page.locator('#react-burger-menu-btn').click()
    await page.getByText('Logout').click()


}


test('login and logout of the application', async ({ page }) => {

    await login(page, "standard_user", "secret_sauce")

    expect(page.getByText('Swag Labs')).toBeVisible()

    await page.waitForTimeout(2000)

    await page.locator('#react-burger-menu-btn').click()
    await page.getByText('Logout').click()
    await page.waitForTimeout(2000)


    expect(page.locator('#login-button')).toBeVisible()

})


test('Invalid login', async ({ page }) => {


    await login(page, 'locked_out_user', 'secret_sauce')
    expect(page.getByText('Sorry, this user has been locked out.', { exact: false })).toBeVisible()

    await page.getByRole('button', { name: 'Dismiss error' }).click()
    await page.waitForTimeout(2000)


})

test('count of products', async ({ page }) => {

    await login(page, "standard_user", "secret_sauce")
    const productCount = await page.locator('.inventory_item_name ').count()
    expect(productCount).toBe(6)
}
)

test.only('add product to the cart', async ({ page }) => {

    let productName: string = "Sauce Labs Fleece Jacket";
    await login(page, "standard_user", "secret_sauce")
    //const products=await page.locator('.inventory_item_name ').allTextContents()
    const products = await page.locator('.inventory_item_description a div').allTextContents()
    console.log(products)
    const productsNumber = products.length;
    for (let i = 0; i < productsNumber; i++) {
        if (products[i] === productName) {
            console.log("Name of the product is " + products[i])
            await page.locator('.inventory_item_description button').nth(i).click()
            await page.waitForTimeout(3000)
            break;
        }
    }
    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(3000)
    const cartProduct = await page.locator('[data-test="inventory-item-name"]').textContent();//this step is failing if no wait in the previous step
    console.log("Product in the cart is " + cartProduct)
    expect(cartProduct).toContain(productName)
    await page.locator('#checkout').click()

    //Adding details after checkout

    await page.locator('#first-name').fill("TestFN")
    await page.locator('#last-name').fill("TestLN")
    await page.locator('#postal-code').fill("12345")
    await page.locator('#continue').click()

    //Capture Checkout details

    const paymentInfo = await page.locator('[data-test="payment-info-value"]').textContent()
    console.log("Order id is " + paymentInfo)
    const summary_total = await page.locator('[data-test="total-label"]').textContent()
    console.log("Total amount is " + summary_total)

    await page.locator('#finish').click()

    //Final Validation

    const orderConfirmation = await page.locator('.complete-header').textContent()
    console.log("Order confirmation message is " + orderConfirmation)
    expect(orderConfirmation).toContain('Thank you for your order!')

    //lOGOUT 


    await logout(page)
    expect(await page.locator('.login_logo').textContent()).toContain('Swag Labs')

})





