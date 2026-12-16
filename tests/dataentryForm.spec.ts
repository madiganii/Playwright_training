import { test, expect } from '@playwright/test'
import path from 'path';

test.beforeEach(async ({ page }) => {

    page.goto('https://testautomationpractice.blogspot.com/')


})

test('Data Entry', async ({ page }) => {

    await page.locator("//label[text()='Name:']/following-sibling::input[@id='name']").fill('Nandhan')
    await page.locator("//input[@id='email']").fill("nandhan.madiganii@gmail.comm")
    await page.locator("//input[@id='phone']").fill("124775333")
    await page.locator("//textarea[@id='textarea']").fill("123, mg road,bengaluru")
    //CheckBox
    const maleCheckBox = page.locator("//input[@id='male']")


    //await maleCheckBox.check()

    const femaleCheckBox = page.locator("//input[@id='female']")
    //await femaleCheckBox.check()

    // await expect(maleCheckBox).toBeChecked()

    // await page.waitForTimeout(3000)

    await page.waitForTimeout(10000)
    if (await maleCheckBox.isChecked()) {
        await femaleCheckBox.check()
        await expect(femaleCheckBox).toBeChecked()
        await page.waitForTimeout(3000)

    } else if (await femaleCheckBox.isChecked()) {
        await maleCheckBox.check()
        await expect(maleCheckBox).toBeChecked()
        await page.waitForTimeout(3000)


    } else {
        await maleCheckBox.check()
        await expect(maleCheckBox).toBeChecked()
        await page.waitForTimeout(3000)

    }

    //Assignment - do for days - check all


    //Preceing example - //input[@id='email']/preceding-sibling::label[text()='Email:']

})


test('Scroll and Select', async ({ page }) => {

    await page.locator("//select[@id='country']").scrollIntoViewIfNeeded()
    await page.waitForTimeout(3000)
    await page.locator('#country').selectOption('india')
    await page.waitForTimeout(3000)
    await expect(page.locator('#country')).toHaveValue('india')
})


test('Dynamic Start and Stop', async ({ page }) => {

    const startButton = page.getByRole('button', { name: 'START' })
    const stopButton = page.getByRole('button', { name: 'STOP' })

    await expect(startButton).toBeVisible()
    await expect(startButton).toBeEnabled()
    await startButton.click()

    await page.waitForTimeout(3000)

    await stopButton.waitFor()
    await expect(stopButton).toBeEnabled()
    await stopButton.click()
    await page.waitForTimeout(3000)

})

test('Days', async ({ page }) => {


    await page.locator('#sunday').scrollIntoViewIfNeeded()
    const sundayCheckBox = await page.locator('#sunday')
    const mondayCheckBox = await page.locator('#monday')


    if (await sundayCheckBox.isChecked()) {

        await mondayCheckBox.check()
        await page.waitForTimeout(3000)


    }
    else {
        await sundayCheckBox.check()
        await page.waitForTimeout(3000)


    }

})

test('Single file upload', async ({ page }) => {


    const filePath = path.resolve('Files/test.xlsx')
    await page.locator('#singleFileInput').setInputFiles(filePath)
    await page.getByRole('button', { name: 'Upload Single File' }).click()
    await expect(page.locator('#singleFileStatus')).toContainText('test.xlsx')
    await page.waitForTimeout(3000)

})

test('Multiple Files Upload', async ({ page }) => {


    const files = [path.resolve('Files/test.pdf'), path.resolve('Files/test.txt'), path.resolve('Files/test.xlsx')]
    await page.locator('#multipleFilesInput').setInputFiles(files)
    await page.getByText('Upload Multiple Files').click()
    await expect(page.locator('#multipleFilesStatus')).toContainText('test.pdf')
    await expect(page.locator('#multipleFilesStatus')).toContainText('test.txt')
    await expect(page.locator('#multipleFilesStatus')).toContainText('test.xlsx')
    await page.waitForTimeout(4000)


})

test('Simple Alert', async ({ page }) => {

    page.once('dialog', async dialog => {
        console.log(dialog.message())
        await expect(dialog.message()).toBe('I am an alert box!')
        await dialog.accept()

    })

    await page.locator('#alertBtn').click()
    await page.waitForTimeout(3000)



})

test('Confirmation Alert', async ({ page }) => {

    page.once('dialog', async dialog => {
        console.log(dialog.message())
        await expect(dialog.message()).toBe('Press a button!')
        await page.waitForTimeout(3000)
        await dialog.accept()
        //await dialog.dismiss()

    })

    await page.locator('#confirmBtn').click()
    await page.waitForTimeout(3000)
    // await expect(page.locator('#demo').innerText).toBe('You pressed OK!')
    await expect(page.locator('#demo')).toHaveText('You pressed OK!')



})

test('Prac Single file upload', async ({ page }) => {

    const file = path.resolve('Files/test.pdf')
    await page.locator('#singleFileInput').setInputFiles(file)
    await page.getByText('Upload Single File').click()
    console.log(await page.locator('#singleFileStatus').textContent())
    await expect(page.locator('#singleFileStatus')).toContainText('Single file selected: ')


    await page.waitForTimeout(3000)

})

test('New Tab', async ({ page }) => {

    const newTabPromise = page.waitForEvent('popup')


    await page.getByText('New Tab').click()

    const newTab = await newTabPromise
    await page.waitForLoadState()
    console.log(await page.title())
    await expect(newTab).toHaveURL('https://www.pavantestingtools.com/')
    await newTab.close()
    await page.bringToFront()
})

test('Pop up Window', async ({ page }) => {
    const newTabPromise = page.waitForEvent('popup')


    await page.locator('#PopUp').click()

    const newTab = await newTabPromise
    await page.waitForLoadState()
    console.log(await page.title())
    await expect(newTab).toHaveURL('https://www.selenium.dev/')
    await newTab.close()
    await page.bringToFront()


})

test('Mouse Hover actions',async({page})=>{

const hover=await page.getByText('Point Me')

const mobiles= await page.locator('.dropdown-content',{hasText:'Mobiles'})
const laptop= await page.locator('.dropdown-content',{hasText:'Laptops'})

await expect(mobiles).toBeHidden()
await expect(laptop).toBeHidden()

hover.hover()
await page.waitForTimeout(2000)
await expect(mobiles).toBeVisible()
await expect(laptop).toBeVisible()

})

test.only('double click and Drag-drop',async({page})=>{

    await page.getByText('Copy Text').dblclick()
        await page.waitForTimeout(3000)
    await expect(page.locator('#field2')).toHaveValue('Hello World!')


    const source = page.locator('#draggable')
    const target=page.locator('#droppable')


    await source.dragTo(target)

    await expect(target).toHaveText('Dropped!')
    await page.waitForTimeout(3000)


})
