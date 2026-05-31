import {test, expect} from '@playwright/test'
import { LoginPageHRM } from '../../pages/OrangeHRM/loginPage.spec'

test("Login Feature", async({page})=> {
    const username = "Admin";
    const password = "admin123";
    const url = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";
    const dashboardT = "Dashboard";
    const loginHrm = new LoginPageHRM(page);
    await loginHrm.goToLoginPage(url);
    await loginHrm.loginDetails(username, password);
    const dashboardTitle = await loginHrm.verifyDashboardTitlePostLogin();
    expect(dashboardTitle).toBe(dashboardT);
})