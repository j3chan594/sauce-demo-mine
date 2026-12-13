import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type Fixtures = {
  /** Login page object on a fresh page. */
  loginPage: LoginPage;
  /**
   * Page that starts signed in, using a saved session file.
   * Set AUTH_STATE to the path of a storageState file created by a person who
   * solved the login puzzle. Tests using this fixture must check AUTH_STATE first.
   */
  authedPage: Page;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  authedPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: process.env.AUTH_STATE });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },
});

export { expect };
