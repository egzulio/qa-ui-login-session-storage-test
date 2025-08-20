# qa-ui-login-session-storage-test

## Overview

The test aims to demonstrate the functionality of logging in and saving cookies using global setup and global teardown. Global setup includes logging in with credentials that are added to the .env file and playwright.config.ts. After logging in, the test creates a storageState for this session in the /tmp folder. Global teardown includes deleting this session after the tests are completed. Global setup and teardown are configured as projects in playwright.config.ts.

## Prerequisites

Before you start, make sure you have the following installed:

- [Node.js](https://nodejs.org) (v20 or later)
- [npm](https://www.npmjs.com/)

## Setup

1. Clone the repository:

   ```bash
   git clone
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

## Dependencies

The project includes the following dependencies:

- `@eslint/js`
- `@playwright/test`
- `@types/node`
- `eslint`
- `eslint-config-prettier`
- `eslint-plugin-playwright`
- `prettier`
- `typescript`
- `typescript-eslint`
- `dotenv`
- `tslog`

## Scripts

The

package.json

file includes several scripts to help you run and manage your tests:

- `pretest`: Runs TypeScript compiler without emitting files and lints the code using ESLint.
- `test`: Runs all Playwright tests.
- `test:headed`: Runs all Playwright tests in headed mode.
- `test:debug`: Runs all Playwright tests in debug mode.
- `test:ui`: Opens the Playwright test runner UI.
- `test:nolint`: Runs all Playwright tests without linting.
- `show-report`: Opens the Playwright test report.

## Running Tests

1. Install dependencies:

   ```sh
   npm install
   ```

2. Run test:

   ```sh
   npx playwright test tests/login-session.spec.ts --project=storage-state-chromium
   ```

   ```

   ```

To run the tests, you can also use the following commands:

1. Install dependencies:

   ```sh
   npm install
   ```

2. Run tests:

   ```sh
   npm run test
   ```

3. Run tests in headed mode:

   ```sh
   npm run test:headed
   ```

4. Run tests in debug mode:

   ```sh
   npm run test:debug
   ```

5. Open the Playwright test runner UI:

   ```sh
   npm run test:ui
   ```

6. Run tests without linting:

   ```sh
   npm run test:nolint
   ```

7. Show the Playwright test report:

   ```sh
   npm run show-report
   ```

## Configuration

The project is configured to use Prettier and ESLint for code formatting and linting. The configuration files are located in the `.vscode` directory and the root of the project:

- `settings.json`: Contains VS Code settings for auto-saving, formatting, and linting.
- `extensions.json`: Recommends extensions for VS Code.
- `tsconfig.json`: TypeScript configuration file.
- `.prettierignore`: Files and directories to ignore for Prettier.
- `.gitignore`: Files and directories to ignore for Git.

## Fun Facts

Did you know? Writing tests is like preparing for a heist: plan meticulously, cover all scenarios, and hope nothing breaks at the last second. 📍

Happy hacking!
