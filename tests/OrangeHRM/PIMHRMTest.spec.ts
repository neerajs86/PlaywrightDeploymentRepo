import {test,expect} from '@playwright/test'
import { LoginPageHRM } from '../../pages/OrangeHRM/loginPage.spec';
import { PIMHRMPage } from '../../pages/OrangeHRM/pimPage.spec';

test("PIM Page Feature", async({page})=> {
const loginHrmPage = new LoginPageHRM(page);
const username = "Admin";
const password = "admin123";
const url = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";
const pimT = "PIM";
await loginHrmPage.goToLoginPage(url);
await loginHrmPage.loginDetails(username, password);
const pimHrmPage = new PIMHRMPage(page);
await pimHrmPage.navigateToPIMPage();
const pimTitle = await pimHrmPage.verifyPIMTab();
expect(pimTitle).toBe(pimT);
await page.waitForTimeout(3000);
});