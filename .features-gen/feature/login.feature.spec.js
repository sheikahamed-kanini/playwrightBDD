// Generated from: feature\login.feature
import { test } from "playwright-bdd";

test.describe('Login functionality', () => {

  test('Verify user can login and view dashboard', async ({ Given, When, Then, And, page }) => { 
    await Given('the user navigates to the application', null, { page }); 
    await When('the user logs in with valid credentials', null, { page }); 
    await And('the user completes the initial setup', null, { page }); 
    await Then('the user should see the Dashboard', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('feature\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user navigates to the application","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the user logs in with valid credentials","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And the user completes the initial setup","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then the user should see the Dashboard","stepMatchArguments":[]}]},
]; // bdd-data-end