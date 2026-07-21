// import { test, expect } from '@playwright/test';
import { POManager } from '../pageObjects/POManager';
 import {customtest as test,expect} from '../fixtures/testfixture'

test.describe.serial('Registration and Login', () => {

  test('@smoke@regression registration', async ({ page, testdataForregistration }) => {
    const poManager = new POManager(page);

    await poManager.getHomePage().goTo();
    await poManager.getHomePage().clickOnRegisterLink();

    await poManager.getRegistrationPage().registerUser(
      testdataForregistration.firstname,
      testdataForregistration.lastname,
      testdataForregistration.address,
      testdataForregistration.city,
      testdataForregistration.state,
      testdataForregistration.zipcode,
      testdataForregistration.phonenumber,
      testdataForregistration.ssn,
      testdataForregistration.username,
      testdataForregistration.password
    );

    await poManager.getRegistrationPage().clickOnRegisterbutton();

   // await expect(page.locator('text=Your account was created successfully')).toBeVisible();
  });

  test(' @sanitylogin', async ({ page, testdataForregistration }) => {
    const poManager = new POManager(page);

    await poManager.getHomePage().goTo();

    await poManager.getLoginPage().loginToApplication(
      testdataForregistration.username,
      testdataForregistration.password
    );

    //await expect(page.locator('text=Accounts Overview')).toBeVisible();
  });

});