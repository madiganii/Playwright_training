
import{test,expect,Page} from '@playwright/test'

test.beforeEach (async({page})=>{

    await page.goto('https://www.saucedemo.com/')

    await page.getByPlaceholder('Username').fill('standard_user')
    await page.waitForTimeout(2000)

    await page.locator('#password').fill('secret_sauce')
    await page.waitForTimeout(2000)

    await page.locator('#login-button').click()
    await page.waitForTimeout(2000)


})

test('E2E Scenario',async({page})=>{

    const product:string="Sauce Labs Bolt T-Shirt";
    const beforeAddPrice=await page.locator('.inventory_item_price').nth(2).innerText()
    await page.getByText('Add to cart').nth(2).click()
    await page.locator('[data-test="shopping-cart-link"]').click()
    await page.getByText('Checkout').click()

     //Adding details after checkout

    await page.locator('#first-name').fill("TestFN")
    await page.locator('#last-name').fill("TestLN")
    await page.locator('#postal-code').fill("12345")
    await page.locator('#continue').click()

    const afterCheckoutPrice = await page.locator('.inventory_item_price').innerText()

    expect(beforeAddPrice).toBe(afterCheckoutPrice)

    await page.locator('#finish').click()
    expect(page.getByText('Thank you for your order!')).toBeVisible()

})

test.only('Sort product',async({page})=>{
  await page.locator('.product_sort_container').selectOption('Name (Z to A)')
  await page.waitForTimeout(2000);
 
  await expect(page.locator('[data-test="active-option"]')).toHaveText('Name (Z to A)') 
   await page.locator('.product_sort_container').selectOption({index:1})//check this
});

test('spinner',async ({page})=>{
        await page.locator('#react-burger-menu-btn').click()
        await page.locator('#dynamic_catalog_sidebar_link').click()
        await page.getByText('Spinner').click()
        await page.locator('.dynamic_catalog_spinner_grid').isHidden()
        await page.getByText('Sauce Labs Bike Light').waitFor()

}
)

test.afterEach(async({page})=>
{

    await page.locator('#react-burger-menu-btn').click()
    await page.getByText('Logout').click()

}
)
