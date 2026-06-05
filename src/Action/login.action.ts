import { LoginPage } from '../Page/login.page';
import { Page } from '@playwright/test';

export class LoginAction {
    private loginPage: LoginPage;

    constructor(page: Page) {
        this.loginPage = new LoginPage(page);
    }

    async navigateToLogin() {
        await this.loginPage.page.goto('https://demowebshop.tricentis.com/login');
    }

    async fillLoginForm(email: string, password: string) {
        await this.loginPage.emailInput.fill(email);
        await this.loginPage.passwordInput.fill(password);
    }

    async submitForm() {
        await this.loginPage.loginButton.click();
    }

    async getLoggedInEmail(): Promise<string> {
    return await this.loginPage.loggedInEmail.innerText();
}
}