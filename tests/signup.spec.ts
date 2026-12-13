import { test, expect } from '@playwright/test';
import { SignUpPage } from '../pages/SignUpPage';

// Sign-up cases are logged out. The valid submit (SIGNUP-POS-02) creates a real account, so it stays skipped.

test.describe('Sign up', () => {
  // SIGNUP-POS-01
  test('Create Account page shows four fields and a Create button', async ({ page }) => {
    const signUp = new SignUpPage(page);
    await signUp.goto();
    await expect(page).toHaveTitle('Create Account – Sauce Demo');
    await expect(signUp.firstName).toBeVisible();
    await expect(signUp.lastName).toBeVisible();
    await expect(signUp.email).toBeVisible();
    await expect(signUp.password).toBeVisible();
    await expect(signUp.create).toBeVisible();
  });

  // SIGNUP-NEG-02 PLANNED REGRESSION (Sign up surprise 2)
  test('Each field has an accessible name (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();
    const signUp = new SignUpPage(page);
    await signUp.goto();
    await expect(signUp.labelled('First Name')).toBeVisible();
    await expect(signUp.labelled('Last Name')).toBeVisible();
    await expect(signUp.labelled('Email Address')).toBeVisible();
    await expect(signUp.labelled('Password')).toBeVisible();
  });

  // SIGNUP-POS-02, SIGNUP-NEG-01, SIGNUP-NEG-03..05, SIGNUP-EDGE-01..04 are TO VERIFY or need approval (real account).
  test.skip('Valid details create an account and show a success message (needs approval: creates a real account)', async () => {});
  test.skip('Empty submit shows "required" messages (TO VERIFY: confirm in a headed browser)', async () => {});
  test.skip('Invalid email format is rejected (TO VERIFY)', async () => {});
  test.skip('Email containing a space is blocked (TO VERIFY)', async () => {});
  test.skip('Name with digits is rejected (TO VERIFY)', async () => {});
  test.skip('Minimum password length (TO VERIFY)', async () => {});
  test.skip('Empty submit shows no bot challenge (TO VERIFY)', async () => {});
  test.skip('Existing email is rejected (TO VERIFY: needs approval)', async () => {});
  test.skip('Maximum name length (TO VERIFY)', async () => {});
});
