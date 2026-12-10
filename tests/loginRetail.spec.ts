

import { test, expect, Page } from '@playwright/test'

test('E2E Test case', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client/");
    const product: string = 'iphone 13 pro'
    await page.locator('#userEmail').fill("nandhanbio@gmail.com");
    await page.locator('#userPassword').fill("Nandhan@1");
    await page.locator('#login').click();
    expect(page).toHaveTitle(/Let's Shop/)
    await page.locator(".card-body b").first().waitFor();
  

    const lables = await page.locator('.card-body b').allTextContents();
    console.log(lables)
    console.log(lables.length)

    for(let i=0;i<lables.length;i++){


        if(lables[i]===product){

           console.log(await page.locator('.card-body b').nth(i).textContent())
            await page.locator('.card-body').nth(i).getByRole('button', { name: 'Add To Cart' }).click();
          await page.waitForTimeout(3000)

          break
        }
    }


// Click Cart
await page.locator("[routerlink*='cart']").click()

const cartProduct= await page.locator('.cartSection h3').textContent();
console.log(cartProduct)

expect(cartProduct).toContain(product)
await page.getByText('Checkout').click()



})