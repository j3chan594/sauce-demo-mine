import { test, expect, HAS_SIGNED_IN_SESSION } from './fixtures';
import { BASE_URL, LoginPage } from '../pages/LoginPage';
import { AccountPage } from '../pages/AccountPage';

// Source: test-cases.md, "## Login". Case IDs match that file.
// Regression cases use test.fail(): they assert the correct behaviour, fail on the current site,
// and are reported as "expected failure". When a bug is fixed the test passes, test.fail() reports
// that, and the marker should be removed.
// Cases that type the real TEST_PASSWORD are in login-credentials.spec.ts, where tracing is off.

const NEEDS_SIGNED_IN = 'No signed-in session: set AUTH_STATE, or LOGIN_CAPTCHA_FREE=1 with credentials';

// Values that are not secrets: they are deliberately wrong or obviously fake.
const WRONG_PASSWORD = 'wrong-password-value';
const DUMMY_EMAIL = 'login-check@example.com';

test.describe('Login page', () => {
  // LOGIN-POS-01
  test('Login page shows the email and password fields and a Sign In button', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(loginPage.email).toBeVisible();
    await expect(loginPage.password).toBeVisible();
    await expect(loginPage.signIn).toBeVisible();
    await expect(page).toHaveTitle('Account – Sauce Demo');
  });

  // LOGIN-POS-05 (password input masks what is typed)
  test('Password field masks the typed value', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(loginPage.password).toHaveAttribute('type', 'password');
  });

  // LOGIN-NEG-01
  // TO VERIFY: the notes record no visible message on empty submit. This asserts only the observed outcome.
  test('Login with empty fields keeps the user on the login page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.signIn.click();

    await expect(page).toHaveURL(`${BASE_URL}/account/login`);
  });

  // LOGIN-NEG-02
  test('Login rejects an email without "@" and does not submit', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'placeholder-password');

    // The browser's own email validation blocks the submit, so the page stays put.
    await expect.poll(() => loginPage.emailTypeMismatch()).toBe(true);
    await expect(page).toHaveURL(`${BASE_URL}/account/login`);
  });

  // LOGIN-EDGE-04 PLANNED REGRESSION (Login surprise 7: console errors on every load)
  test('Login page loads with no console errors (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();

    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await page.waitForLoadState('load');

    expect(errors).toEqual([]);
  });

  // LOGIN-EDGE-05 PLANNED REGRESSION (Login surprise 9: password input has no autocomplete attribute)
  test('Password input has autocomplete="current-password" (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();

    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(loginPage.password).toHaveAttribute('autocomplete', 'current-password');
  });
});

test.describe('Login puzzle alert', () => {
  // LOGIN-EDGE-03 PLANNED REGRESSION (Login surprise 3: "Please try again" shows before any attempt).
  // Uses a dummy address, so it sends no real credentials. It needs the puzzle to appear this run.
  test('Puzzle alert is not shown before any attempt (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(DUMMY_EMAIL, WRONG_PASSWORD);

    await loginPage.waitForChallengeAttached();
    // The puzzle does not appear on every submit (Login surprise 2), so skip when it did not show.
    test.skip((await loginPage.challenge.count()) === 0, 'No puzzle appeared this run');

    // Positive signal first: the challenge must have rendered its content, otherwise the zero-count check
    // can pass before the alert appears.
    await expect(loginPage.challengeBody).toHaveText(/\S/);
    await expect(loginPage.challengeAlert).toHaveCount(0);
  });
});

test.describe('Signed-in session', () => {
  // Skipped at describe level, so the authedPage fixture (which throws without a session) is never set up.
  test.skip(!HAS_SIGNED_IN_SESSION, NEEDS_SIGNED_IN);

  // LOGIN-POS-03
  test('Log Out returns the user to the home page and shows Log In again', async ({ authedPage }) => {
    const loginPage = new LoginPage(authedPage);
    const account = new AccountPage(authedPage);
    await account.goto();
    await loginPage.headerLogOut.click();

    await expect(authedPage).toHaveURL(`${BASE_URL}/`);
    await expect(loginPage.headerLogIn).toBeVisible();
  });

  // LOGIN-POS-04 PLANNED REGRESSION (Login surprise 8: the "Tel:" value is blank on the account page)
  test('Account panel shows the phone number on file (PLANNED REGRESSION)', async ({ authedPage }) => {
    test.fail();

    const account = new AccountPage(authedPage);
    await account.goto();

    await expect(account.tel).toBeVisible();
  });
});
