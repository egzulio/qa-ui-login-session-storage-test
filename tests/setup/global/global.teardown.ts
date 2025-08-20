import { test as teardown } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { Logger } from 'tslog';
import { USER_LOGIN_SESSION } from '../../../playwright.config';

teardown('clean save storage', async () => {
  const log = new Logger();

  const userSessionPath = path.resolve(__dirname, USER_LOGIN_SESSION);

  if (fs.existsSync(userSessionPath)) {
    fs.unlinkSync(userSessionPath);
    log.info('Storage session deleted!');
  }
});
