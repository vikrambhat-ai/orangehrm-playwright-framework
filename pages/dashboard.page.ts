import { Page, expect } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async verifyDashboardLoaded() {
    await expect(this.page.locator('h6:has-text("Dashboard")')).toBeVisible();
  }

  async goToLeave() {
    await this.page.locator('span:has-text("Leave")').click();
    await this.page.locator('.oxd-table, .oxd-form').first().waitFor({ state: 'visible', timeout: 30000 });
  }

  async goToTime() {
    await this.page.locator('span:has-text("Time")').click();
    await this.page.locator('.oxd-topbar-body-nav-tab-item').first().waitFor({ state: 'visible', timeout: 30000 });
  }

  async goToPIM() {
    await this.page.locator('span:has-text("PIM")').click();
    await this.page.locator('.oxd-table').waitFor({ state: 'visible', timeout: 30000 });
  }
}