import { test as setup } from '@playwright/test';
import { Logger } from 'tslog';
import { USER_LOGIN_SESSION } from '../../../playwright.config';

setup('login and save storage', async ({ page }) => {
  const log = new Logger();

  if (!process.env.USERNAME || !process.env.PASSWORD) {
    throw new Error('Something went wrong with credentials!');
  }

  await page.goto('/login');
  await page.fill('#username', process.env.USERNAME);
  await page.fill('#password', process.env.PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.context().storageState({ path: USER_LOGIN_SESSION });
  log.info('Storage session created!');
  console.log(USER_LOGIN_SESSION);
});
