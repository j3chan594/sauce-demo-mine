import { test as base, expect, BrowserContextOptions } from '@playwright/test';
import { BASE_URL, LoginPage } from '../pages/LoginPage';

// A storageState value: either a path to a saved session file, or the session object itself.
type StorageStateValue = Exclude<BrowserContextOptions['storageState'], undefined>;

type WorkerFixtures = {
  /** Signed-in session, shared by every test in the same worker. Logs in at most once per worker. */
  sessionState: StorageStateValue;
};

type TestFixtures = {
  /** A page that starts signed in. Request it in a test instead of logging in yourself. */
  authedPage: import('@playwright/test').Page;
};

/**
 * True when authedPage can get a session. Use this to skip signed-in describes.
 * Defined once here, so no spec repeats the environment check.
 */
export const HAS_SIGNED_IN_SESSION =
  !!process.env.AUTH_STATE ||
  (process.env.LOGIN_CAPTCHA_FREE === '1' && !!process.env.TEST_EMAIL && !!process.env.TEST_PASSWORD);

export const test = base.extend<TestFixtures, WorkerFixtures>({
  sessionState: [
    async ({ browser }, use) => {
      // Option 1: a session file created once by a person who solved the login puzzle.
      const savedSession = process.env.AUTH_STATE;
      if (savedSession) {
        await use(savedSession);
        return;
      }

      // Option 2: log in automatically. Only works where the login puzzle is turned off.
      if (process.env.LOGIN_CAPTCHA_FREE !== '1') {
        throw new Error(
          'No signed-in session available. Set AUTH_STATE to a saved session file, ' +
            'or set LOGIN_CAPTCHA_FREE=1 on an environment without the login puzzle.',
        );
      }

      const email = process.env.TEST_EMAIL;
      const password = process.env.TEST_PASSWORD;
      if (!email || !password) {
        throw new Error('TEST_EMAIL and TEST_PASSWORD must be set to log in automatically.');
      }

      const context = await browser.newContext();
      const page = await context.newPage();
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(email, password);
      await expect(page).toHaveURL(`${BASE_URL}/account`);

      const state = await context.storageState();
      await context.close();
      await use(state);
    },
    { scope: 'worker' },
  ],

  authedPage: async ({ browser, sessionState }, use) => {
    // A fresh context per test keeps tests isolated, while the login itself is reused.
    const context = await browser.newContext({ storageState: sessionState });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },
});

export { expect };
