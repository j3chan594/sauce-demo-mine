import { test, expect, HAS_SIGNED_IN_SESSION } from './fixtures';
import { CartPage } from '../pages/CartPage';

// The cart belongs to the signed-in customer, so these tests need a session (see fixtures.ts).
test.describe('Cart', () => {
  test.skip(!HAS_SIGNED_IN_SESSION, 'Needs AUTH_STATE, or LOGIN_CAPTCHA_FREE=1 with TEST_EMAIL and TEST_PASSWORD');

  // Each test starts from an empty cart, so no test depends on another test's cart contents.
  // The loop is in the spec, not the page object, so the assertion that each removal finished stays here.
  test.beforeEach(async ({ authedPage }) => {
    const cart = new CartPage(authedPage);
    await cart.gotoCart();
    let count = await cart.removeLinks.count();
    while (count > 0) {
      await cart.removeOneLine();
      // Positive signal: wait for one line fewer, so the next count is not read from the old page.
      await expect(cart.removeLinks).toHaveCount(count - 1);
      count = await cart.removeLinks.count();
    }
    await expect(cart.emptyMessage).toBeVisible();
  });

  // CART-POS-01
  test('Add to Cart updates the header count to My Cart (1)', async ({ authedPage }) => {
    const cart = new CartPage(authedPage);
    await cart.addFromProductPage();
    await expect(cart.headerCount).toHaveText('My Cart (1)');
  });

  // CART-POS-02: the order total follows the quantity.
  test('Quantity 2 updates the line total and cart total to £90.00', async ({ authedPage }) => {
    const cart = new CartPage(authedPage);
    await cart.addFromProductPage();
    await expect(cart.headerCount).toHaveText('My Cart (1)');

    await cart.gotoCart();
    await cart.setQuantityAndUpdate('2');

    await expect(cart.lineTotal('£90.00')).toBeVisible();
    await expect(cart.cartTotal).toHaveText('Total £90.00');
    await expect(cart.headerCount).toHaveText('My Cart (2)');
  });

  // CART-EDGE-03
  test('Quantity 1 is the lowest valid quantity: line total £45.00', async ({ authedPage }) => {
    const cart = new CartPage(authedPage);
    await cart.addFromProductPage();
    await expect(cart.headerCount).toHaveText('My Cart (1)');

    await cart.gotoCart();
    await cart.setQuantityAndUpdate('2');
    await expect(cart.cartTotal).toHaveText('Total £90.00');

    await cart.setQuantityAndUpdate('1');

    // £45.00 appears twice in the cart (unit price and line total), so check the quantity and the totals instead.
    await expect(cart.quantityAt('1')).toBeVisible();
    await expect(cart.cartTotal).toHaveText('Total £45.00');
    await expect(cart.headerCount).toHaveText('My Cart (1)');
  });

  // CART-EDGE-01 PLANNED REGRESSION (Cart surprise 1). Expected to fail on the current site.
  test('Quantity 0 does not silently remove the item (PLANNED REGRESSION)', async ({ authedPage }) => {
    test.fail();

    const cart = new CartPage(authedPage);
    await cart.addFromProductPage();
    await expect(cart.headerCount).toHaveText('My Cart (1)');

    await cart.gotoCart();
    await cart.setQuantityAndUpdate('0');

    // Correct behaviour: the item is still in the cart at quantity 1, or a message says it was removed.
    await expect(cart.quantityAt('1').or(cart.removedMessage)).toBeVisible();
  });

  // CART-EDGE-02 PLANNED REGRESSION (Cart surprise 2). Expected to fail on the current site.
  test('Quantity -1 is rejected or shown as an error, not silently reset (PLANNED REGRESSION)', async ({ authedPage }) => {
    test.fail();

    const cart = new CartPage(authedPage);
    await cart.addFromProductPage();
    await expect(cart.headerCount).toHaveText('My Cart (1)');

    await cart.gotoCart();
    await cart.setQuantityAndUpdate('2');
    await expect(cart.cartTotal).toHaveText('Total £90.00');

    await cart.setQuantityAndUpdate('-1');

    // Correct behaviour per CART-EDGE-02: an error or message is shown. An unchanged quantity with no
    // message is not enough, because the case requires the message.
    await expect(cart.errorMessage).toBeVisible();
  });

  // CART-NEG-02 / discount: the cart page has no discount field, and no valid code is recorded.
  test.skip('Discount reduces the cart total (TO VERIFY: no discount field on the cart)', async () => {
    // Reason: the notes record no discount entry on the cart page, and no valid discount code.
    // Discount maths is covered at checkout once a valid code is supplied (see test-cases.md, Checkout).
  });
});
