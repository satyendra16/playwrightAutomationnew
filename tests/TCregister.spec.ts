import { test, expect } from '@playwright/test'
//import { HomePage } from "../pageobjects/HomePage";
//import { RegistrationPage } from "../pageobjects/RegistrationPage";
import { POManager } from '../pageobjects/POManager'
import testdata from '../utils/bank.json'

/*test('registration', async ({ page }) => {
    const homepage = new HomePage(page)
    await homepage.goTo()
    await homepage.clickOnRegisterLink()

    const registerpage = new RegistrationPage(page)
    await registerpage.registerUser('rama', 'sham', 'delhi', 'newdelhi',
        'delhi', '110011', '987654321', '111111', 'saty15', 'asdf')

    await registerpage.clickOnRegisterbutton()
  await expect( page.getByText('Your account was created successfully. You are now logged in.', { exact: true }))
  .toHaveText('Your account was created successfully. You are now logged in.')

    await page.waitForTimeout(2000)
}) */


/*test('registration', async ({ page }) => {
    const pomanager=new POManager(page)
     const homepage=pomanager.getHomePage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()

    const registerpage = pomanager.getRegistrationPage()
    await registerpage.registerUser('rama', 'sham', 'delhi', 'newdelhi',
        'delhi', '110011', '987654321', '111111', 'saty19', 'asdf')

    await registerpage.clickOnRegisterbutton()
  await expect( page.getByText('Your account was created successfully. You are now logged in.', { exact: true }))
  .toHaveText('Your account was created successfully. You are now logged in.')

    await page.waitForTimeout(2000)
})*/

testdata.forEach((data) => {
    test(`registration ${data.username}`, async ({ page }) => {
        const pomanager = new POManager(page)
        const homepage = pomanager.getHomePage()
        await homepage.goTo()
        await homepage.clickOnRegisterLink()

        const registerpage = pomanager.getRegistrationPage()
        await registerpage.registerUser(data.firstname, data.lastname, data.address, data.city, data.zipcode,
            data.phonenumber, data.ssn, data.username, data.password, data.confirmpassword
        )

        await registerpage.clickOnRegisterbutton()
        // await expect(page.getByText('Your account was created successfully. You are now logged in.', { exact: true }))
        //     .toHaveText('Your account was created successfully. You are now logged in.')

        await page.waitForTimeout(2000)
    })

})