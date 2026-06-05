// Generated from: features\login.feature
import { test } from "../../src/Fixture/test.fixture.ts";

test.describe('User Login on Demo Web Shop', () => {

  test('Successful login with valid credentials', async ({ Given, When, Then, And, loginAction, page }) => { 
    await Given('User navigates to the login page', null, { loginAction }); 
    await When('User fills the login form with valid credentials', null, { loginAction }); 
    await And('User submits the login form', null, { loginAction }); 
    await Then('User should be redirected to the account page', null, { loginAction, page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User navigates to the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When User fills the login form with valid credentials","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And User submits the login form","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then User should be redirected to the account page","stepMatchArguments":[]}]},
]; // bdd-data-end