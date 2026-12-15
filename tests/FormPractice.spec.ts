import { test, expect } from '@playwright/test'
import path from 'path';


test.beforeEach('url', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

})

test('File Upload', async ({ page }) => {

    const file = path.resolve('Files/test.pdf')
    await page.locator('#singleFileInput').setInputFiles(file)
    await page.getByText('Upload Single File').click()
    expect(await page.locator('#singleFileStatus').innerText()).toContain('test.pdf')

})

//Locators

test.only('Locators', async ({ page }) => {

    //getByLabel() Locator
    await page.getByLabel('Email Address').fill('nandhan@test.com.au')
    await page.getByLabel('Password').fill('password')
    await page.getByLabel('Your Age').fill('22')
    await page.getByLabel('Standard').click()
    await page.getByLabel('Express').click()

    //getByPlaceholder() Locators

    await page.getByPlaceholder('Enter your full name', { exact: true }).fill('Naddhaan')
    await page.getByPlaceholder('Phone number (xxx-xxx-xxxx)', { exact: true }).fill('12345')


    //getByTestId locator

const products =  await page.getByTestId('product-grid').getByTestId(/product-card-/)
const productCount=await products.count()

for(let i=0;i<productCount;i++){

let productName =  products.nth(i)
console.log(await productName.getByTestId('product-name').innerText())
console.log(await productName.getByTestId('product-price').innerText())

}

})

test.only('exercise',async({page})=>{

const products1 = await page.getByTestId('product-grid').getByTestId(/product-card/)
const productCount=products1.count()

for(let i=0;i<await productCount;i++){

const product = products1.nth(i)

if(await product.getByTestId('product-name').innerText()=='Product C')
    {

   console.log("Price of the product is "+await product.getByTestId('product-price').innerText())
}

}

})
