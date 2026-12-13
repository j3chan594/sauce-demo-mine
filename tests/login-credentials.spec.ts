import { test, expect } from '@playwright/test';
import { BASE_URL, LoginPage } from '../pages/LoginPage';

// Login cases that type the real TEST_PASSWORD, or submit real credentials. Source: test-cases.md, "## Login".
// They live in their own file because traces store typed values. The trace is off for this whole file, so the
// password never reaches the uploaded trace artifact. (Playwright does not allow this inside a describe block.)
test.use({ trace: 'off' });

// Credentials come from the environment only (skills/test-authoring.md, Secrets).
const TEST_EMAIL = process.env.TEST_EMAIL ?? '';
const TEST_PASSWORD = process.env.TEST_PASSWORD ?? '';
const HAS_CREDENTIALS = TEST_EMAIL !== '' && TEST_PASSWORD !== '';

// The login form shows an hCaptcha puzzle on most submits, which automation cannot pass.
// LOGIN_CAPTCHA_FREE=1 is only for an environment where the bot check is off.
const CAPTCHA_FREE = process.env.LOGIN_CAPTCHA_FREE === '1';
const NEEDS_CAPTCHA_FREE = 'Submitting credentials shows an hCaptcha puzzle; set LOGIN_CAPTCHA_FREE=1 on a non-protected environment';
const NEEDS_CREDENTIALS = 'TEST_EMAIL and TEST_PASSWORD are not set';

// A value that is deliberately wrong and not a secret.
const WRONG_PASSWORD = 'wrong-password-value';

test.describe('Login with credentials and the puzzle', () => {
  // These submit real credentials and need the bot check turned off. Skipped unless both are set.
  test.skip(!CAPTCHA_FREE || !HAS_CREDENTIALS, !CAPTCHA_FREE ? NEEDS_CAPTCHA_FREE : NEEDS_CREDENTIALS);

  // LOGIN-NEG-03
  test('Login shows "Incorrect email or password." for a wrong password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(TEST_EMAIL, WRONG_PASSWORD);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL(`${BASE_URL}/account/login`);
  });

  // LOGIN-NEG-04 (the password is cleared after a wrong password; the notes record this as expected)
  test('Wrong password clears the password field', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(TEST_EMAIL, WRONG_PASSWORD);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.password).toHaveValue('');
  });

  // LOGIN-NEG-05 PLANNED REGRESSION (Login surprise 5: the email field is cleared on a wrong password)
  test('Wrong password keeps the email filled in (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(TEST_EMAIL, WRONG_PASSWORD);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.email).toHaveValue(TEST_EMAIL);
  });

  // LOGIN-POS-02
  test('Valid credentials move the user to the account page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);

    await expect(page).toHaveURL(`${BASE_URL}/account`);
    await expect(loginPage.headerLogOut).toBeVisible();
  });
});

test.describe('Valid login submits real credentials', () => {
  // LOGIN-EDGE-02 PLANNED REGRESSION (Login surprise 2: the puzzle appears on a normal login).
  // This submits real credentials, so it runs only when credentials are set.
  test('Valid login shows no bot challenge (PLANNED REGRESSION)', async ({ page }) => {
    test.skip(!HAS_CREDENTIALS, NEEDS_CREDENTIALS);
    test.fail();

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);

    await expect(loginPage.challenge).toHaveCount(0, { timeout: 15000 });
    await expect(page).toHaveURL(`${BASE_URL}/account`);
  });
});
