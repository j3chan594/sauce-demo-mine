import { Page, Locator } from '@playwright/test';
import { BASE_URL } from './LoginPage';

export const PRODUCT_PATH = '/products/flower-print-jeans'; // product titled "Black heels" (£45.00)

/** Locators and actions for the cart area. Assertions belong in the spec, not here. */
export class CartPage {
  readonly page: Page;
  readonly headerCount: Locator;
  readonly addToCart: Locator;
  readonly cartForm: Locator;
  readonly quantityInput: Locator;
  readonly updateButton: Locator;
  readonly cartTotal: Locator;
  readonly emptyMessage: Locator;
  readonly removedMessage: Locator;
  readonly errorMessage: Locator;
  readonly removeLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    // Header link; its text changes with the count, so match the prefix.
    this.headerCount = page.getByRole('link', { name: /^My Cart \(/ });
    this.addToCart = page.getByRole('button', { name: 'Add to Cart', exact: true });
    // TODO(locator): the cart form and quantity input have no accessible names. Ask the site team for
    // data-testid="cart-form" and data-testid="cart-quantity". The drawer also has a quantity input, so scope to #cart.
    this.cartForm = page.locator('#cart');
    this.quantityInput = this.cartForm.locator('input[name="updates[]"]');
    this.updateButton = page.getByRole('button', { name: 'Update', exact: true });
    this.cartTotal = page.getByRole('heading', { name: /^Total £/ });
    // The sentence shares a paragraph with the "Continue Shopping" link, so match the sentence, not the whole text.
    this.emptyMessage = page.getByText('It appears that your cart is currently empty!');
    // Placeholder wording for CART-EDGE-01: no removal message is recorded in the notes.
    this.removedMessage = page.getByText(/removed/i);
    // Placeholder wording for CART-EDGE-02: the notes record no error text. Confirm it before relying on it.
    this.errorMessage = page.getByText(/invalid|at least 1|must be/i);
    // TODO(locator): the remove link is an "x" with no accessible label. Ask for an aria-label "Remove item".
    this.removeLinks = this.cartForm.getByRole('link', { name: 'x', exact: true });
  }

  /** Locator for a line-item total, scoped to the cart form. */
  lineTotal(amount: string): Locator {
    return this.cartForm.getByText(amount, { exact: true });
  }

  /** Locator for a quantity input whose saved value is the given number. */
  quantityAt(value: string): Locator {
    // TODO(locator): matches on the input's value attribute. A labelled quantity input would be more stable.
    return this.cartForm.locator(`input[name="updates[]"][value="${value}"]`);
  }

  async gotoCart(): Promise<void> {
    await this.page.goto(`${BASE_URL}/cart`);
  }

  async gotoProduct(): Promise<void> {
    await this.page.goto(`${BASE_URL}${PRODUCT_PATH}`);
  }

  /** Adds the product from its page. The header count updates asynchronously, so the spec waits on it. */
  async addFromProductPage(): Promise<void> {
    await this.gotoProduct();
    await this.addToCart.click();
  }

  /** Sets the quantity and clicks Update. */
  async setQuantityAndUpdate(value: string): Promise<void> {
    await this.quantityInput.fill(value);
    await this.updateButton.click();
  }

  /** Clicks the first remove link. The spec waits for the count to drop, because this only triggers the removal. */
  async removeOneLine(): Promise<void> {
    // `.first()` is intentional here: each call removes one line, and the spec repeats the call until none are left.
    await this.removeLinks.first().click();
  }
}
