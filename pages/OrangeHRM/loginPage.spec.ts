import {Page, Locator} from '@playwright/test'

export class LoginPageHRM {
    readonly page : Page;
    readonly username : Locator;
    readonly password : Locator;
    readonly loginBtn : Locator;
    readonly dashboardTitle : Locator;

    constructor(page : Page) {
        this.page = page;
        this.username = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.loginBtn = page.locator("[type='submit']");
        this.dashboardTitle = page.locator("//h6[text()='Dashboard']");
    }

    async goToLoginPage(url : string) {
       await this.page.goto(url); 
    }

    async loginDetails(username : string, password : string) {
       await this.username.fill(username);
       await this.password.fill(password);
       await this.loginBtn.click();
    }

    async verifyDashboardTitlePostLogin() {
       return await this.dashboardTitle.innerText();
    }
}