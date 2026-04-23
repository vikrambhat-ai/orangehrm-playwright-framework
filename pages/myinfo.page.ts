// pages/myInfo.page.ts
import { Page, expect } from '@playwright/test';

export class MyInfoPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.locator('span:has-text("My Info")').click();
    await this.page.locator('input[name="firstName"]').waitFor({ state: 'visible', timeout: 30000 });
  }

  async updateName(first: string, last: string) {
    const firstName = this.page.locator('input[name="firstName"]');
    const lastName = this.page.locator('input[name="lastName"]');

    // 🔥 Clear existing values properly
    await firstName.click();
    await firstName.press('Control+A');
    await firstName.press('Backspace');
    await firstName.fill(first);

    await lastName.click();
    await lastName.press('Control+A');
    await lastName.press('Backspace');
    await lastName.fill(last);

    // Click correct Save button (there are multiple)
    await this.page.locator('button:has-text("Save")').first().click();

    // Wait for success toast
    await expect(this.page.locator('.oxd-toast')).toBeVisible();
  }

  async verifyName(first: string) {
    const firstName = this.page.locator('input[name="firstName"]');

    await expect(firstName).toHaveValue(first, { timeout: 10000 });
  }
}