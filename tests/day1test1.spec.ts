import {test, expect} from '@playwright/test'

test('verify title', async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/')
    const mytitle=await page.title()
    console.log('title:', mytitle)
    await expect(page).toHaveTitle('Demo Web Shop'); 
    



})