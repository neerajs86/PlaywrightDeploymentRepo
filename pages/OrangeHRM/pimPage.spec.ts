import {Page, Locator, expect} from '@playwright/test'

export class PIMHRMPage {
    readonly page : Page;
    readonly pimTab : Locator;
    readonly pimTitle : Locator

    constructor(page : Page) {
        this.page = page;
        this.pimTab = page.locator("[href='/web/index.php/pim/viewPimModule']");
        this.pimTitle = page.locator("//h6[text()='PIM']");
    }

    async navigateToPIMPage() {
        await this.pimTab.click();
        await this.page.waitForLoadState();
        await this.page.waitForTimeout(1000);
    }

    async verifyPIMTab() {
        return await this.pimTitle.innerText();
    }
}

