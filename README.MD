Enterprise Playwright BDD Framework

A scalable test automation framework built with Playwright, TypeScript, and playwright-bdd, following a 5-layer architecture for better maintainability, reusability, and separation of concerns.

Architecture
1. Features (features/)

Business-readable Gherkin scenarios.

Feature: User Registration

Scenario: Successful Registration
  Given user navigates to registration page
  When user enters valid details
  Then account should be created successfully

2. Pages (src/Page/)

Page Object Model containing locators only.

export class RegistrationPage {
  readonly firstName = this.page.locator('#FirstName');
}

3. Actions (src/Action/)

Reusable business logic and browser interactions.

await registrationPage.firstName.fill(data.firstName);

4. Fixtures (src/Fixture/)

Dependency injection and shared test objects.

export const test = base.extend({
  registrationAction: async ({ page }, use) => {
    await use(new RegistrationAction(page));
  },
});

5. Steps (src/steps/)

Maps Gherkin steps to automation code and assertions.

Then('user should be registered successfully', async ({ registrationAction }) => {
  await expect(
    registrationAction.getSuccessMessage()
  ).resolves.toContain('completed');
});

Project Structure
features/
src/
├── Action/
├── Fixture/
├── Helper/
├── Page/
├── steps/
└── Testdata/

playwright.config.ts
package.json
Setup
Create Playwright Project
npm init playwright@latest
Install Playwright-BDD
npm install -D playwright-bdd
Create Folder Structure
mkdir -p features src/{Action,Fixture,Helper,Page,steps,Testdata}
Playwright Config
const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: [
    'src/steps/**/*.ts',
    'src/Fixture/**/*.ts'
  ],
});

Test Creation Flow
Create a .feature file
Add test data (Testdata)
Add locators (Page)
Create actions (Action)
Register fixtures (Fixture)
Implement step definitions (steps)
Running Tests
package.json
{
  "scripts": {
    "test": "npx bddgen && npx playwright test",
    "report": "npx playwright show-report"
  }
}
Execute
npm run test

Execution Flow
1. Generate Specs
npx bddgen

Converts feature files into Playwright specs inside:

.features-gen/

2. Run Tests
npx playwright test

Playwright executes the generated tests using Pages, Actions, Fixtures, and Step Definitions.

.gitignore
.features-gen/
node_modules/
playwright-report/
test-results/
Reports
npm run report

Includes:

Test results
Screenshots
Videos
Traces
Failure diagnostics
Tech Stack
Playwright
Playwright-BDD
TypeScript
Gherkin
Page Object Model (POM)
Dependency Injection
JSON Test Data
Playwright HTML Reports
Benefits
Scalable architecture
Clear separation of concerns
Reusable automation components
Easy maintenance
BDD-friendly collaboration
Native Playwright reporting