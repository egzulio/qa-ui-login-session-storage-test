import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env'), quiet: true });

export const USER_LOGIN_SESSION = path.join(__dirname, 'tmp/user-login-session.json');

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  // globalSetup: require.resolve('./tests/setup/global/global.setup'),
  // globalTeardown: require.resolve('./tests/setup/global/global.teardown'),
  use: {
    baseURL: 'https://the-internet.herokuapp.com/',
    trace: 'on',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'storage-state-chromium',
      use: { ...devices['Desktop Chrome'], storageState: USER_LOGIN_SESSION },
      dependencies: ['login session - setup'],
    },
    {
      name: 'login session - setup',
      use: { ...devices['Desktop Chrome'] },
      testMatch: 'global.setup.ts',
      teardown: 'login session - teardown',
    },
    {
      name: 'login session - teardown',
      testMatch: 'global.teardown.ts',
    },
  ],
});
