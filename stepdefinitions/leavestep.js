import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { LeavePage } from '../pages/LeavePage.js';

const { Given, When, Then } = createBdd();

// Background steps
Given('User is logged into Zoho application', async ({ page }) => {
  await page.goto('https://myhrms.kanini.com/');
});

Given('User is on dashboard page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.verifyDashboardVisible();
});

// Common actions
When('User clicks on Quick Actions', async ({ page }) => {
  const leavePage = new LeavePage(page);
  await leavePage.clickQuickActions();
});

When('User selects Leave option', async ({ page }) => {
  const leavePage = new LeavePage(page);
  await leavePage.selectLeaveOption();
});

When('User selects leave type as {string}', async ({ page }, leaveType) => {
  const leavePage = new LeavePage(page);
  await leavePage.selectLeaveType(leaveType);
});

When('User selects start date as {string}', async ({ page }, date) => {
  const leavePage = new LeavePage(page);
  await leavePage.selectStartDate(date);
});

When('User selects end date as {string}', async ({ page }, date) => {
  const leavePage = new LeavePage(page);
  await leavePage.selectEndDate(date);
});

Then('Start date should be displayed correctly', async ({ page }) => {
  const leavePage = new LeavePage(page);
  await leavePage.verifyStartDateNotEmpty();
});

Then('End date should be displayed correctly', async ({ page }) => {
  const leavePage = new LeavePage(page);
  await leavePage.verifyEndDateNotEmpty();
});

Then('Leave request should be ready for submission', async ({ page }) => {
  const leavePage = new LeavePage(page);
  await leavePage.verifySubmitButtonVisible();
});

Then('System should navigate to next month in calendar', async ({ page }) => {
  const leavePage = new LeavePage(page);
  await leavePage.verifyDatesInDifferentMonths();
});
// Scenario 1: Navigation to Leave page
When('User clicks on Leave menu', async ({ page }) => {
  const leavePage = new LeavePage(page);
  await leavePage.clickLeaveMenu();
});

Then('User should be navigated to Leave application page', async ({ page }) => {
  const leavePage = new LeavePage(page);
  await leavePage.verifyOnLeavePage();
});



// Scenario 4: Apply leave with description
When('User enters description as {string}', async ({ page }, description) => {
  const leavePage = new LeavePage(page);
  await leavePage.enterDescription(description);
});

Then('Leave details should be filled successfully', async ({ page }) => {
  const leavePage = new LeavePage(page);
  await leavePage.verifySubmitButtonEnabled();
});
//sceanrio 5 : verify the mandatory fields in leave page 

Then('User clicks on submit button', async ({ page }) => {
  const leavePage = new LeavePage(page);
  await leavePage.clickSubmitButton();
 
});

Then('System should display the mandatory field error messages', async ({}) => {
  const leavePage= new  LeavePage(page);
 await leavePage.verifyMandatoryErrors();
  
});


