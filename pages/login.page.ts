import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto(process.env.APP_URL!, { waitUntil: 'domcontentloaded' });
  }

  async login() {
    const usernameField = this.page.locator('input[name="username"]');
    const passwordField = this.page.locator('input[name="password"]');

    await usernameField.waitFor({ state: 'visible' });
    await usernameField.click({ clickCount: 3 });
    await usernameField.pressSequentially(process.env.APP_USERNAME!, { delay: 50 });

    await passwordField.click({ clickCount: 3 });
    await passwordField.pressSequentially(process.env.APP_PASSWORD!, { delay: 50 });

    await this.page.locator('button[type="submit"]').click();

    await this.page.waitForURL('**/dashboard**', { waitUntil: 'domcontentloaded', timeout: 60000 });
  }
}
