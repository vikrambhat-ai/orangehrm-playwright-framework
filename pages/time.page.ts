import { Page, expect } from '@playwright/test';

export class TimePage {
  constructor(private page: Page) {}

  async openTimesheets() {
    await this.page
      .locator('.oxd-topbar-body-nav-tab-item')
      .filter({ hasText: 'Timesheets' })
      .click();
  }

  async verifyTimesheetPage() {
    await this.page.locator('.oxd-form, .oxd-table').first().waitFor({ state: 'visible', timeout: 30000 });
  }
}