import { Page, Locator } from '@playwright/test';
import { BASE_URL } from './LoginPage';

/** Locators and actions for the Create Account page. Assertions belong in the spec. */
export class SignUpPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly create: Locator;

  constructor(page: Page) {
    this.page = page;
    // TODO(locator): the four inputs have no accessible names (the labels are not linked). The name attributes are used
    // until the site adds labels; see SIGNUP-NEG-02.
    this.firstName = page.locator('input[name="customer[first_name]"]');
    this.lastName = page.locator('input[name="customer[last_name]"]');
    this.email = page.locator('input[name="customer[email]"]');
    this.password = page.locator('input[name="customer[password]"]');
    this.create = page.getByRole('button', { name: 'Create', exact: true });
  }

  async goto(): Promise<void> {
    await this.page.goto(`${BASE_URL}/account/register`);
  }

  /** Labelled-field lookups, used to check the accessible names (SIGNUP-NEG-02). */
  labelled(name: string): Locator {
    return this.page.getByRole('textbox', { name, exact: true });
  }
}
