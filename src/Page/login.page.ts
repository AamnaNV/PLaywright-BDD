import { Locator, Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly accountTitle: Locator;
    readonly loggedInEmail: Locator;


    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('//input[@id="Email"]');
        this.passwordInput = page.locator('//input[@id="Password"]');
        this.loginButton = page.locator('//input[@value="Log in"]');
        this.accountTitle = page.locator('//div[@class="page-title"]//h1');
        this.loggedInEmail = page.locator('//div[@class="header-links"]/descendant::a[@class="account"]');
    }
}