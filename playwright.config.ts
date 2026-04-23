import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  timeout: 120000,
  expect: { timeout: 15000 },
  use: {
    baseURL: process.env.URL,
    contextOptions: {
      storageState: undefined,
    },
    launchOptions: {
      args: ['--disable-features=PasswordManager'],
    },
  },
});
