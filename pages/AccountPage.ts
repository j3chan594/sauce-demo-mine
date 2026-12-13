import { Page, Locator } from '@playwright/test';
import { BASE_URL } from './LoginPage';

/** Locators and actions for the signed-in account page. Assertions belong in the spec, not here. */
export class AccountPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly addresses: Locator;
  readonly noOrders: Locator;
  readonly tel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Account Details and Order History', exact: true });
    this.addresses = page.getByRole('button', { name: /addresses \(\d+\)/i });
    this.noOrders = page.getByText("You haven't placed any orders yet.");
    // The phone line in the account panel. It is blank on the test account (Login surprise 8).
    this.tel = page.getByText(/^Tel:\s*\S/);
  }

  async goto(): Promise<void> {
    await this.page.goto(`${BASE_URL}/account`);
  }
}
