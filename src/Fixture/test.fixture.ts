import { test as base } from 'playwright-bdd';
import { RegistrationAction } from '../Action/registration.action';
import { LoginAction } from '../Action/login.action';

type MyFixtures = {
    registrationAction: RegistrationAction;
    loginAction: LoginAction;
};

export const test = base.extend<MyFixtures>({
    registrationAction: async ({ page }, use) => {
        await use(new RegistrationAction(page));
    },
    loginAction: async ({ page }, use) => {
        await use(new LoginAction(page));
    },
});