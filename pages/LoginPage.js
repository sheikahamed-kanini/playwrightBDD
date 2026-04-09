import { expect } from '@playwright/test';

const baseURL = 'https://myhrms.kanini.com/';
const username = 'sheikahamed.ali@kanini.com';
const password = 'alJAbbar246$';

export class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToApp() {
    await this.page.goto(baseURL);
    await this.page.getByRole('button', { name: 'Sign In' }).click();
  }

  async loginWithValidCredentials() {
    await this.page.getByRole('textbox', { name: 'Email address or mobile number' }).fill(username);
    await this.page.getByRole('button', { name: 'Next' }).click();
    await this.page.getByRole('textbox', { name: 'Enter your email, phone, or' }).fill(username);
    await this.page.getByRole('button', { name: 'Next' }).click();
    await this.page.getByRole('textbox', { name: 'Enter the password for' }).fill(password);
    await this.page.getByRole('button', { name: 'Sign in' }).click();
  }

  async completeInitialSetup() {
    const buttons = ['Next', 'Skip setup', 'Yes'];
    for (const name of buttons) {
      const btn = this.page.getByRole('button', { name });
      if (await btn.isVisible().catch(() => false)) {
        await btn.click();
      }
    }
  }

  async verifyDashboardVisible() {
    await expect(this.page.getByRole('link', { name: 'Dashboard' })).toBeVisible({ timeout: 30000 });
  }

  async clickDashboardAndVerify() {
    await this.page.getByRole('link', { name: 'Dashboard' }).click();
    await expect(this.page.getByRole('heading', { name: 'Birthday' })).toBeVisible();
  }
}
