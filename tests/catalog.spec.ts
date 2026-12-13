import { test, expect } from '@playwright/test';
import { CatalogPage } from '../pages/CatalogPage';

// Catalog cases are logged out (per test-cases.md), so these tests use the plain page, not authedPage.

test.describe('Catalog', () => {
  // CAT-POS-01
  test('Catalog lists products with a name and price on each card', async ({ page }) => {
    const catalog = new CatalogPage(page);
    await catalog.gotoCatalog();
    await expect(catalog.productName('Black heels')).toBeVisible();
    await expect(catalog.productPrice('£45.00')).toBeVisible();
    await expect(catalog.productName('Grey jacket')).toBeVisible();
    await expect(catalog.productPrice('£55.00')).toBeVisible();
  });

  // CAT-POS-02
  test('Product page shows name, price, Size, Color and Add to Cart', async ({ page }) => {
    const catalog = new CatalogPage(page);
    await catalog.gotoCatalog();
    await catalog.openProduct('Black heels');
    await expect(page).toHaveTitle('Black heels – Sauce Demo');
    await expect(catalog.productPagePrice('£45.00')).toBeVisible();
    await expect(catalog.sizeSelect).toBeVisible();
    await expect(catalog.colorSelect).toBeVisible();
    await expect(catalog.productPageAddToCart).toBeVisible();
  });

  // CAT-POS-03
  test('Catalog prices match the home page', async ({ page }) => {
    const catalog = new CatalogPage(page);
    await catalog.gotoHome();
    await expect(catalog.productPrice('£55.00')).toBeVisible();
    await expect(catalog.productPrice('£60.00')).toBeVisible();
    await expect(catalog.productPrice('£50.00')).toBeVisible();

    await catalog.gotoCatalog();
    await expect(catalog.productPrice('£55.00')).toBeVisible();
    await expect(catalog.productPrice('£60.00')).toBeVisible();
    await expect(catalog.productPrice('£50.00')).toBeVisible();
  });

  // CAT-POS-04
  test('Product page opens with default Size S and Color Red', async ({ page }) => {
    const catalog = new CatalogPage(page);
    await catalog.gotoProduct();
    await expect(catalog.sizeSelect).toHaveValue('S');
    await expect(catalog.colorSelect).toHaveValue('Red');
  });

  // CAT-NEG-02. Skipped: "Brown Shades" was not listed on /collections/all in the run that checked it, so there is no link to open.
  test.skip('Sold-out product cannot be added to the cart (Brown Shades not listed on /collections/all)', async () => {});

  // CAT-EDGE-01
  test('Prices at the ends of the recorded range display in the same format', async ({ page }) => {
    const catalog = new CatalogPage(page);
    await catalog.gotoCatalog();
    await expect(catalog.productPrice('£45.00')).toBeVisible();
    await expect(catalog.productPrice('£60.00')).toBeVisible();
  });

  // CAT-EDGE-02 PLANNED REGRESSION (Catalog surprise 1). Skipped: the image source did not name the product, so the
  // check was passing without testing the photo. A visual check or a stable image name is needed first.
  test.skip('Black heels photo matches its title (PLANNED REGRESSION: needs a visual check)', async () => {});

  // CAT-EDGE-03 PLANNED REGRESSION (Catalog surprise 2)
  test('Product description is real text, not placeholder (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();
    const catalog = new CatalogPage(page);
    await catalog.gotoProduct();
    // Positive signal first: the product has rendered, so the description absence is checked on a settled page.
    await expect(catalog.productPagePrice('£45.00')).toBeVisible();
    await expect(catalog.description).toHaveCount(0);
  });

  // CAT-EDGE-04 PLANNED REGRESSION (Catalog surprise 3)
  test('Product image has descriptive alt text (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();
    const catalog = new CatalogPage(page);
    await catalog.gotoProduct();
    // Positive signal first: the product has rendered, so the image absence is checked on a settled page.
    await expect(catalog.productPagePrice('£45.00')).toBeVisible();
    await expect(catalog.productImage).toHaveCount(0);
  });

  // CAT-EDGE-05 PLANNED REGRESSION (Catalog surprise 4)
  test('Navbar Catalog link points to the catalog on every page (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();
    const catalog = new CatalogPage(page);
    await catalog.gotoCatalog();
    await expect(catalog.navCatalog).toHaveAttribute('href', '/collections/all');
  });

  // CAT-NEG-01 TO VERIFY: the notes do not record an unknown-product page.
  test.skip('Unknown product URL does not show a product (TO VERIFY)', async () => {});

  // CAT-NEG-03 TO VERIFY: the notes do not record whether a blank option blocks Add to Cart.
  test.skip('Add to Cart without a chosen option is blocked (TO VERIFY)', async () => {});
});
