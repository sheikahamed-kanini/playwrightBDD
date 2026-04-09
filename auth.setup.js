import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://myhrms.kanini.com/');

  console.log('Complete login (username + password + MFA)...');

  // Wait until login is completed (URL changes after auth)
  await page.waitForURL('**myhrms.kanini.com/**', { timeout: 120000 });

  console.log('✅ Login detected. Saving session...');

  await context.storageState({ path: 'auth.json' });

  console.log('✅ auth.json saved (login state only)');

  await browser.close();
})();