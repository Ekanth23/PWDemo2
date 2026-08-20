import {test, expect} from '@playwright/test'

test('verify URL', async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/')
    const mytitle=page.url()
    console.log('title:', mytitle)
    await expect(page).toHaveURL(/demowebshop/); 
    



})