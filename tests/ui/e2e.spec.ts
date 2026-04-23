import { test } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { DashboardPage } from '../../pages/dashboard.page';
import { LeavePage } from '../../pages/leave.page';
import { TimePage } from '../../pages/time.page';
import { MyInfoPage } from '../../pages/myinfo.page';

test('End-to-End OrangeHRM Flow', async ({ page }) => {
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const leave = new LeavePage(page);
  const time = new TimePage(page);
  const myinfo = new MyInfoPage(page);

  // Login
  await login.goto();
  await login.login();

  // My Info
  await myinfo.navigate();
  await myinfo.updateName('Vikram', 'Bhat');
  await myinfo.verifyName('Vikram');

  // Time
  await dashboard.goToTime();
  await time.openTimesheets();
  await time.verifyTimesheetPage();

  // Leave
  await dashboard.goToLeave();
  await leave.clickApply();
  await leave.selectLeaveType();
  await leave.enterDates();
  await leave.submitLeave();
  await leave.verifySuccess();

  // PIM
  await dashboard.goToPIM();
  await page.locator('input[placeholder="Type for hints..."]').first().fill('Admin');
  await page.locator('button:has-text("Search")').click();
});