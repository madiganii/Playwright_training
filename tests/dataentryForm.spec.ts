import {test,expect} from '@playwright/test'

test.beforeEach(async({page})=>{

    page.goto('https://testautomationpractice.blogspot.com/')


})

test('Data Entry',async({page})=>{

await page.locator("//label[text()='Name:']/following-sibling::input[@id='name']").fill('Nandhan')
await page.locator("//input[@id='email']").fill("nandhan.madiganii@gmail.comm")
await page.locator("//input[@id='phone']").fill("124775333")
await page.locator("//textarea[@id='textarea']").fill("123, mg road,bengaluru")
//CheckBox
const maleCheckBox= page.locator("//input[@id='male']")


//await maleCheckBox.check()

const femaleCheckBox= page.locator("//input[@id='female']")
//await femaleCheckBox.check()

// await expect(maleCheckBox).toBeChecked()

// await page.waitForTimeout(3000)

await page.waitForTimeout(10000)
if(await maleCheckBox.isChecked()){
    await femaleCheckBox.check()
    await expect(femaleCheckBox).toBeChecked()
    await page.waitForTimeout(3000)

}else if(await femaleCheckBox.isChecked()){
     await maleCheckBox.check()
    await expect(maleCheckBox).toBeChecked()
    await page.waitForTimeout(3000) 


}else {
await maleCheckBox.check()
await expect(maleCheckBox).toBeChecked()
await page.waitForTimeout(3000)

}

//Assignment - do for days - check all


//Preceing example - //input[@id='email']/preceding-sibling::label[text()='Email:']

})


test('Scroll and Select',async({page})=>{

    await page.locator("//select[@id='country']").scrollIntoViewIfNeeded()
    await page.waitForTimeout(3000)
    await page.locator('#country').selectOption('india')
    await page.waitForTimeout(3000)
    await expect(page.locator('#country')).toHaveValue('india')
})


test.only('Dynamic Start and Stop',async({page})=>{

const startButton=page.getByRole('button',{name:'START'})
const stopButton=page.getByRole('button',{name:'STOP'})

await expect(startButton).toBeVisible()
await expect(startButton).toBeEnabled()
await startButton.click()

await page.waitForTimeout(3000)

await stopButton.waitFor()
await expect(stopButton).toBeEnabled()
await stopButton.click()
await page.waitForTimeout(3000)

})