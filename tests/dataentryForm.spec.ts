import { test, expect } from '@playwright/test'
import path from 'path';

test.beforeEach(async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/', { waitUntil: 'domcontentloaded' })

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

test('Mouse Hover actions', async ({ page }) => {

    const hover = await page.getByText('Point Me')

    const mobiles = await page.locator('.dropdown-content', { hasText: 'Mobiles' })
    const laptop = await page.locator('.dropdown-content', { hasText: 'Laptops' })

    await expect(mobiles).toBeHidden()
    await expect(laptop).toBeHidden()

    hover.hover()
    await page.waitForTimeout(2000)
    await expect(mobiles).toBeVisible()
    await expect(laptop).toBeVisible()

})

test('double click and Drag-drop', async ({ page }) => {

    await page.getByText('Copy Text').dblclick()
    await page.waitForTimeout(3000)
    await expect(page.locator('#field2')).toHaveValue('Hello World!')


    const source = page.locator('#draggable')
    const target = page.locator('#droppable')


    await source.dragTo(target)

    await expect(target).toHaveText('Dropped!')
    await page.waitForTimeout(3000)


})


test('Labels and Links', async ({ page }) => {

    const links = ['apple', 'lenovo', 'Dell']
    const labels = ['Samsung', 'Real Me', 'Moto']

    for (const labelNames of labels) {

        await page.getByText(labelNames).scrollIntoViewIfNeeded()
        await expect(page.getByText(labelNames)).toBeVisible()

    }

    for (const linkNames of links) {

        await expect(page.getByRole('link', { name: linkNames })).toBeVisible()

    }
    await page.locator("//a[@id='apple']").click()
    const title = await page.title()
    expect(title).toContain('Apple')
    await page.goBack()
    expect(await page.title()).toBe('Automation Testing Practice')

})

test('Dynamic Values', async ({ page }) => {

    const dynamicValues = page.locator('.display-values strong')
    const cpuLoad = await dynamicValues.nth(0).textContent()
    const memorySize = await dynamicValues.nth(1).textContent()

    console.log("CPU load value is " + cpuLoad)
    console.log("Memory Size is " + memorySize)

})
//static web tables and Links - assigment -- page.goback, goforward

test('Data Validation in a Table', async ({ page }) => {


    const book = "Master In Java"
    const bookName = page.locator('table[name="BookTable"] tr').filter({ hasText: book })
    const price = await bookName.locator('td').nth(3).innerText()
    // console.log('price of the book is ',price)
    expect(price).toEqual("2000")

    console.log(book, 'price is ', price)


})

test('download text', async ({ page }) => {

    await page.getByText('Download Files').scrollIntoViewIfNeeded()
    await page.getByText('Download Files').click()
    await page.locator('#inputText').fill('New File')
    await page.waitForTimeout(2000)
    await page.locator('#generateTxt').click()
    await page.locator('#txtDownloadLink').waitFor({ state: 'visible' })

    const downloadPromise = page.waitForEvent('download')
    await page.locator('#txtDownloadLink').click()
    const download = await downloadPromise
    await download.saveAs(path.resolve('Downloads', download.suggestedFilename()))
    expect(download.suggestedFilename()).toContain('info.txt')

})

//do for pdf file as well


test('Pagination', async ({ page }) => {

    const pageCount = await page.locator('#pagination li a').count()

    const product = page.getByText('Soundbar')

    for (let i = 0; i < pageCount; i++) {

        if (await product.count() <= 0) {

            await page.locator('#pagination li a').nth(i).click()
            await page.waitForTimeout(3000)
        }

    }



    await expect(product).toBeVisible()



})

test.only('Pagination 2', async ({ page }) => {

    const table = page.locator('#productTable')
    const pageCount = await page.locator('#pagination li a').count()
    const product = 'E-Reader'
    let productFound = false

    for (let i = 0; i < pageCount; i++) {
        const row = page.locator('#productTable tr').filter({ hasText: product })


        if (await row.count() > 0) {

            const checkbox = row.locator('input[type="checkbox"]')

            await checkbox.check()
            await expect(checkbox).toBeChecked();
             productFound = true
            break;

        }
        if (i < pageCount - 1)

            await page.locator('#pagination li a').nth(i + 1).click()
    }
    expect(productFound).toBeTruthy()


})

test('school', async ({ page }) => {


    await page.goto('https://northbourn-p.schools.nsw.gov.au/')
    await page.waitForTimeout(3000)

    await page.getByTitle('Enrol now').click()
    await page.waitForTimeout(3000)
    await page.getByTitle('Enrol online').click()
    await page.waitForTimeout(3000)

})