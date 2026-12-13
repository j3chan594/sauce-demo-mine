import { Page, Locator } from '@playwright/test';
import { BASE_URL } from './LoginPage';

/** Locators and actions for the Forgot your password form on the login page. Assertions belong in the spec. */
export class ForgotPasswordPage {
  readonly page: Page;
  readonly forgotLink: Locator;
  readonly heading: Locator;
  readonly email: Locator;
  readonly submit: Locator;
  readonly cancel: Locator;
  readonly introText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.introText = page.getByText('We will send you an email to reset your password.');
    this.forgotLink = page.getByRole('link', { name: 'Forgot your password?', exact: true });
    this.heading = page.getByRole('heading', { name: 'Reset Password', exact: true });
    // The email input has no accessible name, so its id is used. TODO(locator): ask for a labelled input.
    this.email = page.locator('#recover-email');
    this.submit = page.getByRole('button', { name: 'Submit', exact: true });
    this.cancel = page.getByRole('link', { name: 'Cancel', exact: true });
  }

  async gotoLogin(): Promise<void> {
    await this.page.goto(`${BASE_URL}/account/login`);
  }
}
