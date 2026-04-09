import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

const { Given, When, Then } = createBdd();

Given('the user navigates to the application', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToApp();
});

When('the user logs in with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.loginWithValidCredentials();
});

When('the user completes the initial setup', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.completeInitialSetup();
});

Then('the user should see the Dashboard', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickDashboardAndVerify();
});
When('the user logs in with invalid credentials', async ({}) => {
  // Step: When the user logs in with invalid credentials
  // From: feature\login.feature:11:3
});

Then('the user should see error message" Invalid username or password".', async ({}) => {
  // Step: Then the user should see error message" Invalid username or password".
  // From: feature\login.feature:12:3
});