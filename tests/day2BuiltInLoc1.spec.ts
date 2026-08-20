import { test, expect, Locator} from '@playwright/test'


test('locator demo', async({page}) =>{

    //getByRole

    await page.goto('http://127.0.0.1:5500/PWDemo2/tests/app.html'); 
    const butRole=page.getByRole('button', {name:'Primary Action'})
    await butRole.click(); 

    await page.getByRole('button', {name: 'Toggle Button'}).click()

    const btnHeadding:Locator =  page.getByRole('heading', {name: 'Buttons'})
    await expect(btnHeadding).toBeVisible(); 

    await page.getByRole('textbox', {name:'username'}).fill('autotest01');


    //getByText
    await expect(page.getByText('List item 1')).toBeVisible()
    await expect(page.getByText('List item 2 with ')).toBeVisible()
    const linkitem2= page.getByRole('link', {name:'link'})
    await linkitem2.click();

    //getByLabel 
    page.getByLabel('Email Address:').fill('autotester2@sample.com')
    page.getByLabel('Password:').fill('pass@123')
    page.getByLabel('Your Age:').fill('29')

    //getByRole 
    await page.getByRole('radio', {name:'standard'}).click()
    await page.getByRole('radio', {name: 'express'}).click()

    //getByPlaceholder
    await page.getByPlaceholder('Enter your full name').fill('ekanthraj')
    await page.getByPlaceholder('Phone number (xxx-xxx-xxxx)').fill('1234568'); 
    await page.getByPlaceholder('Type your message here...').fill('I am learning playwright locators')
    await page.getByPlaceholder('Search products...').fill('iphone'); 
    await page.getByRole('button', {name:'Search'}).click()




});