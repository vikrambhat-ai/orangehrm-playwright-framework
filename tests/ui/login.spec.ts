// tests/ui/login.spec.ts
import { test } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';

test('Login Test', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login();
});