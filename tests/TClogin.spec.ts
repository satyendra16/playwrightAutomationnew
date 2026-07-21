import { POManager } from '../pageobjects/POManager';
import { customtest as test, expect } from '../fixtures/testfixture';

test('login', async ({ page, testdataForregistration }: { page: import('@playwright/test').Page; testdataForregistration: { username: string; password: string } }) => {
    const poManager: POManager = new POManager(page);
    const homepage = poManager.getHomePage();
    await homepage.goTo();

    const loginPage = poManager.getLoginPage();
    await loginPage.loginToApplication(
        testdataForregistration.username,
        testdataForregistration.password
    );
});