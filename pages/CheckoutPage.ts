import { Page, Locator, FrameLocator } from '@playwright/test';
import { CartPage } from './CartPage';

/** Test data for checkout. Fake placeholder values only. Specs import these; they never type them inline. */
export const SHIPPING = {
  email: 'checkout-test@example.com',
  lastName: 'Tester',
  address: '1 Test Street',
  postcode: '1012 JS',
  city: 'Amsterdam',
};

export const ADDRESS_NL = { country: 'Netherlands', ...SHIPPING };
export const ADDRESS_UK = { ...SHIPPING, country: 'United Kingdom' };

export const CARD = {
  placeholderNumber: '1',
  futureExpiry: '12 / 40',
  pastExpiry: '01 / 20',
  validCvv: '123',
  oneDigitCvv: '1',
};

export type CardKind = 'number' | 'expiry' | 'verification_value' | 'name';

/** Locators and actions for checkout. Assertions belong in the spec. */
export class CheckoutPage {
  readonly page: Page;
  readonly payButton: Locator;
  readonly discountToggle: Locator;
  readonly discountInput: Locator;
  readonly applyDiscount: Locator;
  readonly country: Locator;
  readonly email: Locator;
  readonly lastName: Locator;
  readonly address: Locator;
  readonly postcode: Locator;
  readonly city: Locator;
  // Messages and totals. Named here so specs never build raw locators.
  readonly internationalShipping: Locator;
  readonly shippingAmount: Locator;
  readonly orderTotal: Locator;
  readonly discountError: Locator;
  readonly expiryError: Locator;
  readonly cvvError: Locator;
  readonly cardNumberError: Locator;
  readonly paymentUnavailable: Locator;
  readonly postcodeSuggestion: Locator;
  readonly returnToStoreLink: Locator;

  constructor(page: Page) {
    this.page = page;
    // TODO(locator): the text appears in the summary and the shipping line. `.first()` picks the summary line.
    this.internationalShipping = page.getByText('International Shipping', { exact: false }).first();
    // TODO(locator): £20.00 and £65.00 appear in more than one place (summary and pay area). Scope to the total rows.
    this.shippingAmount = page.getByText('£20.00', { exact: true }).first();
    this.orderTotal = page.getByText('£65.00', { exact: true }).first();
    this.discountError = page.getByText('Enter a valid discount code');
    this.expiryError = page.getByText('Enter a valid expiration date.');
    this.cvvError = page.getByText('Enter the CVV or security code on your card');
    this.cardNumberError = page.getByText(/card number/i).filter({ hasText: /valid|invalid|enter/i });
    this.paymentUnavailable = page.getByText("Credit and debit card payments aren't available right now");
    this.postcodeSuggestion = page.getByText(/Did you mean/);
    this.returnToStoreLink = page.getByRole('link', { name: /Sauce Demo|Return to cart|Continue shopping/i }).first();
    this.payButton = page.locator('#checkout-pay-button');
    this.discountToggle = page.getByRole('button', { name: 'Add discount', exact: true });
    this.discountInput = page.getByLabel('Discount code', { exact: true });
    this.applyDiscount = page.getByRole('button', { name: 'Apply', exact: true });
    // TODO(locator): no accessible label in the snapshot; name attribute used. Ask for a label or data-testid.
    this.country = page.locator('select[name="countryCode"]');
    // TODO(locator): checkout renders duplicate autofill inputs with the same names. `.first()` picks the form field.
    // Scope these to the shipping form container once a stable id or label exists.
    this.email = page.locator('input[name="email"]').first();
    this.lastName = page.locator('input[name="lastName"]').first();
    this.address = page.locator('input[name="address1"]').first();
    this.postcode = page.locator('input[name="postalCode"]').first();
    this.city = page.locator('input[name="city"]').first();
  }

  /** Card fields live in Shopify's PCI iframes. Each is identified by the iframe source. */
  private cardFrame(kind: CardKind): FrameLocator {
    // TODO(locator): two matching iframes exist, so `nth=0` is used. Replace with a stable title or name once known.
    return this.page.frameLocator(`iframe[src*="${kind}-ltr"] >> nth=0`);
  }

  /** Fills one card field. The field is the only input in its frame. */
  async fillCard(kind: CardKind, value: string): Promise<void> {
    await this.cardFrame(kind).locator('input').first().fill(value);
  }

  /** Fills all three card fields in one step. Used by every test that submits a card. */
  async fillCardDetails(number: string, expiry: string, cvv: string): Promise<void> {
    await this.fillCard('number', number);
    await this.fillCard('expiry', expiry);
    await this.fillCard('verification_value', cvv);
  }

  /** Clears the cart, adds the product, and opens checkout from the cart. Leaves the cart with one item. */
  async openFromCart(): Promise<void> {
    const cart = new CartPage(this.page);
    await cart.gotoCart();
    await cart.clearCart();
    await cart.addFromProductPage();
    await cart.gotoCart();
    await this.page.getByRole('button', { name: 'Check Out', exact: true }).click();
    await this.page.waitForURL(/\/checkouts\//);
  }

  /** Fills the shipping address. Pass the country name as shown in the dropdown. */
  async fillAddress(address: typeof ADDRESS_NL): Promise<void> {
    await this.country.selectOption({ label: address.country });
    await this.email.fill(address.email);
    await this.lastName.fill(address.lastName);
    await this.address.fill(address.address);
    await this.postcode.fill(address.postcode);
    await this.city.fill(address.city);
  }

  /** Enters a discount code and clicks Apply. */
  async applyDiscountCode(code: string): Promise<void> {
    await this.discountToggle.click();
    await this.discountInput.fill(code);
    await this.applyDiscount.click();
  }

  async submitPayment(): Promise<void> {
    await this.payButton.click();
  }

  /** Moves focus out of the current field, which triggers field validation. */
  async leaveField(): Promise<void> {
    await this.page.keyboard.press('Tab');
  }
}
