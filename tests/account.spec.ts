import { test, expect, HAS_SIGNED_IN_SESSION } from './fixtures';
import { AccountPage } from '../pages/AccountPage';
import { BASE_URL } from '../pages/LoginPage';

// The account page is only available signed in. Uses the login fixture (authedPage), so no login steps are repeated here.

test.describe('Account page (logged in)', () => {
  test.skip(!HAS_SIGNED_IN_SESSION, 'Needs AUTH_STATE, or LOGIN_CAPTCHA_FREE=1 with TEST_EMAIL and TEST_PASSWORD');

  // ACCOUNT-POS-01
  test('Signed-in user sees "Account Details and Order History"', async ({ authedPage }) => {
    const account = new AccountPage(authedPage);
    await account.goto();
    await expect(authedPage).toHaveURL(`${BASE_URL}/account`);
    await expect(account.heading).toBeVisible();
  });

  // ACCOUNT-POS-02 (the test account has one address on file, as recorded in the notes)
  test('Address section shows one saved address', async ({ authedPage }) => {
    const account = new AccountPage(authedPage);
    await account.goto();
    await expect(account.addresses).toHaveText(/Addresses \(1\)/i);
  });

  // ACCOUNT-POS-03 (depends on the test account having no orders)
  test('Order history shows the empty message when there are no orders', async ({ authedPage }) => {
    const account = new AccountPage(authedPage);
    await account.goto();
    await expect(account.noOrders).toBeVisible();
  });

  // ACCOUNT-EDGE-01 needs an account with a phone number on file. The test account has none, so it is skipped.
  test.skip('"Tel:" shows the saved phone number (needs an account with a phone number on file)', async () => {});

  // ACCOUNT-NEG-01 TO VERIFY: the signed-out redirect was not recorded.
  test.skip('Signed-out visitor is sent to the login page for /account (TO VERIFY)', async () => {});

  // ACCOUNT-NEG-02 TO VERIFY: the address book was not explored.
  test.skip('Address form rejects a missing postcode (TO VERIFY)', async () => {});

  // ACCOUNT-EDGE-02 TO VERIFY: the zero-address state was not seen.
  test.skip('Addresses count changes from zero to one (TO VERIFY)', async () => {});
});
