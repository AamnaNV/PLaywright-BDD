import { createBdd } from 'playwright-bdd';
import { test } from '../Fixture/test.fixture';
import { expect } from '@playwright/test';
import * as testData from '../Testdata/registration-data.json';

const { Given, When, Then } = createBdd(test);

Given('User navigates to the login page', async ({ loginAction }) => {
    await loginAction.navigateToLogin();
});

When('User fills the login form with valid credentials', async ({ loginAction }) => {
    const user = testData.existingUser;
    await loginAction.fillLoginForm(user.email, user.password);
});

When('User submits the login form', async ({ loginAction }) => {
    await loginAction.submitForm();
});

Then('User should be redirected to the account page', async ({ loginAction, page }) => {
    const displayedEmail = await loginAction.getLoggedInEmail();
    expect(displayedEmail.trim()).toEqual(testData.existingUser.email);
});