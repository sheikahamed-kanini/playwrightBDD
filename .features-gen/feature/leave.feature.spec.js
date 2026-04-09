// Generated from: feature\leave.feature
import { test } from "playwright-bdd";

test.describe('Apply Leave in Zoho Leave Management', () => {

  test.beforeEach('Background', async ({ Given, When, And, page }, testInfo) => { if (testInfo.error) return;
    await Given('the user navigates to the application', null, { page }); 
    await When('the user logs in with valid credentials', null, { page }); 
    await And('the user completes the initial setup', null, { page }); 
    await And('User is on dashboard page', null, { page }); 
  });
  
  test('Verify user navigates to leave page', async ({ When, Then, And, page }) => { 
    await When('User clicks on Quick Actions', null, { page }); 
    await And('User clicks on Leave menu', null, { page }); 
    await Then('User should be navigated to Leave application page', null, { page }); 
  });

  test('Apply leave with valid start and end date in same month', async ({ When, Then, And, page }) => { 
    await When('User clicks on Quick Actions', null, { page }); 
    await And('User selects Leave option', null, { page }); 
    await And('User selects leave type as "Earned Leave"', null, { page }); 
    await And('User selects start date as "10-04-2026"', null, { page }); 
    await And('User selects end date as "12-04-2026"', null, { page }); 
    await Then('Start date should be displayed correctly', null, { page }); 
    await And('End date should be displayed correctly', null, { page }); 
    await And('Leave request should be ready for submission', null, { page }); 
  });

  test('Apply leave across different months', async ({ When, Then, And, page }) => { 
    await When('User clicks on Quick Actions', null, { page }); 
    await And('User selects Leave option', null, { page }); 
    await And('User selects leave type as "Earned Leave"', null, { page }); 
    await And('User selects start date as "28-04-2026"', null, { page }); 
    await And('User selects end date as "03-05-2026"', null, { page }); 
    await Then('System should navigate to next month in calendar', null, { page }); 
    await And('Start date should be displayed correctly', null, { page }); 
    await And('End date should be displayed correctly', null, { page }); 
  });

  test('Apply leave with description', async ({ When, Then, And, page }) => { 
    await When('User clicks on Quick Actions', null, { page }); 
    await And('User selects Leave option', null, { page }); 
    await And('User selects leave type as "Earned Leave"', null, { page }); 
    await And('User selects start date as "20-04-2026"', null, { page }); 
    await And('User selects end date as "22-04-2026"', null, { page }); 
    await And('User enters description as "Personal Leave"', null, { page }); 
    await Then('Leave details should be filled successfully', null, { page }); 
  });

  test('Verify mandatory fields in Leave page', async ({ When, Then, And, page }) => { 
    await When('User clicks on Quick Actions', null, { page }); 
    await And('User clicks on Leave menu', null, { page }); 
    await Then('User should be navigated to Leave application page', null, { page }); 
    await And('User clicks on submit button', null, { page }); 
    await Then('System should display the mandatory field error messages'); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('feature\\leave.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":13,"pickleLine":10,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user navigates to the application","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the user logs in with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And the user completes the initial setup","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And User is on dashboard page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When User clicks on Quick Actions","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And User clicks on Leave menu","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then User should be navigated to Leave application page","stepMatchArguments":[]}]},
  {"pwTestLine":19,"pickleLine":16,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user navigates to the application","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the user logs in with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And the user completes the initial setup","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And User is on dashboard page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When User clicks on Quick Actions","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"And User selects Leave option","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And User selects leave type as \"Earned Leave\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Earned Leave\"","children":[{"start":28,"value":"Earned Leave","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"And User selects start date as \"10-04-2026\"","stepMatchArguments":[{"group":{"start":27,"value":"\"10-04-2026\"","children":[{"start":28,"value":"10-04-2026","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"And User selects end date as \"12-04-2026\"","stepMatchArguments":[{"group":{"start":25,"value":"\"12-04-2026\"","children":[{"start":26,"value":"12-04-2026","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then Start date should be displayed correctly","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"And End date should be displayed correctly","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"And Leave request should be ready for submission","stepMatchArguments":[]}]},
  {"pwTestLine":30,"pickleLine":27,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user navigates to the application","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the user logs in with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And the user completes the initial setup","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And User is on dashboard page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":28,"keywordType":"Action","textWithKeyword":"When User clicks on Quick Actions","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":29,"keywordType":"Action","textWithKeyword":"And User selects Leave option","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":30,"keywordType":"Action","textWithKeyword":"And User selects leave type as \"Earned Leave\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Earned Leave\"","children":[{"start":28,"value":"Earned Leave","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":31,"keywordType":"Action","textWithKeyword":"And User selects start date as \"28-04-2026\"","stepMatchArguments":[{"group":{"start":27,"value":"\"28-04-2026\"","children":[{"start":28,"value":"28-04-2026","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":32,"keywordType":"Action","textWithKeyword":"And User selects end date as \"03-05-2026\"","stepMatchArguments":[{"group":{"start":25,"value":"\"03-05-2026\"","children":[{"start":26,"value":"03-05-2026","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":36,"gherkinStepLine":33,"keywordType":"Outcome","textWithKeyword":"Then System should navigate to next month in calendar","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"And Start date should be displayed correctly","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"And End date should be displayed correctly","stepMatchArguments":[]}]},
  {"pwTestLine":41,"pickleLine":39,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user navigates to the application","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the user logs in with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And the user completes the initial setup","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And User is on dashboard page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":40,"keywordType":"Action","textWithKeyword":"When User clicks on Quick Actions","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"And User selects Leave option","stepMatchArguments":[]},{"pwStepLine":44,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"And User selects leave type as \"Earned Leave\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Earned Leave\"","children":[{"start":28,"value":"Earned Leave","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":45,"gherkinStepLine":43,"keywordType":"Action","textWithKeyword":"And User selects start date as \"20-04-2026\"","stepMatchArguments":[{"group":{"start":27,"value":"\"20-04-2026\"","children":[{"start":28,"value":"20-04-2026","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":46,"gherkinStepLine":44,"keywordType":"Action","textWithKeyword":"And User selects end date as \"22-04-2026\"","stepMatchArguments":[{"group":{"start":25,"value":"\"22-04-2026\"","children":[{"start":26,"value":"22-04-2026","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":47,"gherkinStepLine":45,"keywordType":"Action","textWithKeyword":"And User enters description as \"Personal Leave\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Personal Leave\"","children":[{"start":28,"value":"Personal Leave","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":48,"gherkinStepLine":46,"keywordType":"Outcome","textWithKeyword":"Then Leave details should be filled successfully","stepMatchArguments":[]}]},
  {"pwTestLine":51,"pickleLine":49,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user navigates to the application","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the user logs in with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And the user completes the initial setup","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And User is on dashboard page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":50,"keywordType":"Action","textWithKeyword":"When User clicks on Quick Actions","stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":51,"keywordType":"Action","textWithKeyword":"And User clicks on Leave menu","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":52,"keywordType":"Outcome","textWithKeyword":"Then User should be navigated to Leave application page","stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":53,"keywordType":"Outcome","textWithKeyword":"And User clicks on submit button","stepMatchArguments":[]},{"pwStepLine":56,"gherkinStepLine":54,"keywordType":"Outcome","textWithKeyword":"Then System should display the mandatory field error messages","stepMatchArguments":[]}]},
]; // bdd-data-end