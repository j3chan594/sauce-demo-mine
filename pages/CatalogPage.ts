import { Page, Locator } from '@playwright/test';
import { BASE_URL } from './LoginPage';
import { PRODUCT_PATH } from './CartPage';

/** Locators and actions for the catalog and product pages. Assertions belong in the spec, not here. */
export class CatalogPage {
  readonly page: Page;
  readonly navCatalog: Locator;
  readonly addToCart: Locator;
  readonly productPageAddToCart: Locator;
  readonly sizeSelect: Locator;
  readonly colorSelect: Locator;

  constructor(page: Page) {
    this.page = page;
    // TODO(locator): the navigation has more than one "Catalog" link. `.first()` picks the header link.
    this.navCatalog = page.getByRole('navigation').getByRole('link', { name: 'Catalog', exact: true }).first();
    this.addToCart = page.getByRole('button', { name: /Add to Cart|SOLD OUT/i });
    this.productPageAddToCart = page.getByRole('button', { name: 'Add to Cart', exact: true });
    this.sizeSelect = page.getByRole('combobox', { name: 'Size', exact: true });
    this.colorSelect = page.getByRole('combobox', { name: 'Color', exact: true });
  }

  /** A product card's name heading on a listing page. */
  productName(name: string): Locator {
    return this.page.getByRole('heading', { level: 3, name, exact: true });
  }

  /** A product card's price heading on a listing page. */
  productPrice(price: string): Locator {
    return this.page.getByRole('heading', { level: 4, name: price, exact: true });
  }

  /** The price heading on a product page. Used as the positive signal before a product-page absence check. */
  productPagePrice(price: string): Locator {
    return this.page.getByRole('heading', { level: 2, name: price, exact: true });
  }

  async gotoCatalog(): Promise<void> {
    await this.page.goto(`${BASE_URL}/collections/all`);
  }

  async gotoHome(): Promise<void> {
    await this.page.goto(`${BASE_URL}/`);
  }

  async gotoProduct(): Promise<void> {
    await this.page.goto(`${BASE_URL}${PRODUCT_PATH}`);
  }

  async openProduct(name: string): Promise<void> {
    // TODO(locator): the card link name is matched by prefix. `.first()` picks the card link.
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    await this.page.getByRole('link', { name: new RegExp(`^${escaped}`) }).first().click();
  }

  /** The product image on a product page. */
  get productImage(): Locator {
    return this.page.getByRole('img', { name: 'Product Image', exact: true });
  }

  /** The product description block, which holds the placeholder text in the notes. */
  get description(): Locator {
    return this.page.getByText(/This area is populated by the product description/);
  }
}
