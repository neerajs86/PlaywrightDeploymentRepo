import {Page, Locator} from '@playwright/test'

export class LoginPage{
    readonly page : Page;
    readonly username : Locator;
    readonly password : Locator;
    readonly loginBtn : Locator;
    readonly loginLink : Locator;
    readonly userProfile : Locator;

    constructor(page : Page) {
        this.page = page;
        this.username = page.locator("#loginusername");
        this.password = page.locator("#loginpassword");
        this.loginBtn = page.locator("[onclick='logIn()']");
        this.loginLink = page.getByRole("link", {name : "Log in"});
        this.userProfile = page.locator("#nameofuser");
    }

    async goToLoginPage(url : string) {
        await this.page.goto(url);
    }

    async clickLoginLink() {
        await this.loginLink.click();
    }

    async login(username : string, password : string) {
        await this.username.fill(username);
        console.log(this.username);
        await this.password.fill(password);
        await this.loginBtn.click();
    }

    async verifyUsernamePostLogin() {
       return await this.userProfile.textContent();
    }
}