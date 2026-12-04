import { test,expect,Page } from "@playwright/test";


async function login(page:Page,userName:string,password:string){

   await page.goto('https://www.saucedemo.com/')

    await page.getByPlaceholder('Username').fill(userName)
    await page.waitForTimeout(2000)

    await page.locator('#password').fill(password)
    await page.waitForTimeout(2000)

    await page.locator('#login-button').click()
    await page.waitForTimeout(2000)


}


test('login and logout of the application',async({page})=> {

    
    //launch application

    await page.goto('https://www.saucedemo.com/')

    await page.getByPlaceholder('Username').fill('standard_user')
    await page.waitForTimeout(2000)

    await page.locator('#password').fill('secret_sauce')
    await page.waitForTimeout(2000)

    await page.locator('#login-button').click()
    await page.waitForTimeout(2000)



    expect(page.getByText('Swag Labs')).toBeVisible()

await page.waitForTimeout(2000)

await page.locator('#react-burger-menu-btn').click()
await page.getByText('Logout').click()
await page.waitForTimeout(2000)


expect(page.locator('#login-button')).toBeVisible()

    })


    test('Invalid login',async({page})=>
    {

 await page.goto('https://www.saucedemo.com/')

    await page.getByPlaceholder('Username').fill('locked_out_user')
    await page.waitForTimeout(2000)

    await page.locator('#password').fill('secret_sauce')
    await page.waitForTimeout(2000)

        await page.locator('#login-button').click()
    await page.waitForTimeout(2000)

    expect(page.getByText('Sorry, this user has been locked out.',{exact:false})).toBeVisible()

    await page.getByRole('button',{name:'Dismiss error'}).click()
        await page.waitForTimeout(2000)


    })

    test.only('count of products', async({page})=>

        {

            await login(page,"standard_user","secret_sauce")

  

    const productCount= await page.locator('.inventory_item_name ').count()

    expect(productCount).toBe(6)



        }
    )

