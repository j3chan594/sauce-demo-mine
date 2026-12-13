import { test, expect } from '@playwright/test';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';

// Forgot-password cases are logged out. The valid submit sends a real email, so it stays skipped.

test.describe('Forgot your password', () => {
  // FORGOT-POS-01
  test('"Forgot your password?" opens a Reset Password form on the login page', async ({ page }) => {
    const forgot = new ForgotPasswordPage(page);
    await forgot.gotoLogin();
    await forgot.forgotLink.click();
    await expect(forgot.heading).toBeVisible();
    await expect(forgot.email).toBeVisible();
    await expect(forgot.introText).toBeVisible();
    await expect(page).toHaveURL(/\/account\/login$/);
  });

  // FORGOT-POS-02, FORGOT-NEG-01..03, FORGOT-EDGE-01..03 are TO VERIFY or send real email. Skipped below.
  test.skip('Valid email submits a reset request (needs approval: sends a real email)', async () => {});
  test.skip('Empty email submit shows a message (TO VERIFY)', async () => {});
  test.skip('Invalid email format is rejected (TO VERIFY)', async () => {});
  test.skip('Email with a space is blocked (TO VERIFY)', async () => {});
  test.skip('Cancel returns to the login form (TO VERIFY)', async () => {});
  test.skip('Unknown email gets the same response as a known email (TO VERIFY)', async () => {});
  test.skip('Repeated submit does not send duplicate emails (needs approval: sends a real email)', async () => {});
});
