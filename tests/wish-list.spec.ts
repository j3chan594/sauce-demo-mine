import { test, expect } from '@playwright/test';
import { SidebarPanelPage } from '../pages/SidebarPanelPage';

// Wish list cases are logged out (per test-cases.md). The panel never opened in exploration.

test.describe('Wish list', () => {
  // WISH-POS-01 PLANNED REGRESSION (Wish list surprise 1)
  test('Clicking "Wish list" shows a wish-list panel (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();
    const sidebar = new SidebarPanelPage(page);
    await sidebar.gotoHome();
    await sidebar.wishList.click();
    await expect(sidebar.wishListPanelHeading).toBeVisible();
  });

  // WISH-EDGE-02 (observed in exploration): the click changes only the URL hash and does not reload the page.
  test('Clicking "Wish list" does not reload the page', async ({ page }) => {
    const sidebar = new SidebarPanelPage(page);
    await sidebar.gotoHome();
    await sidebar.markPage();
    await sidebar.wishList.click();
    await expect(page).toHaveURL(/#sauce-show-wish-list$/);
    await expect.poll(() => sidebar.readMarker()).toBe(1);
  });

  // WISH-POS-02, WISH-POS-03, WISH-NEG-01..03, WISH-EDGE-01, WISH-EDGE-03 are TO VERIFY.
  test.skip('Wish list is available without logging in (TO VERIFY)', async () => {});
  test.skip('Adding an item shows it in the wish list (TO VERIFY: no add control seen)', async () => {});
  test.skip('Empty wish list shows an empty state (TO VERIFY)', async () => {});
  test.skip('Logged-out user gets a sign-in prompt (TO VERIFY)', async () => {});
  test.skip('Adding the same item twice does not duplicate it (TO VERIFY)', async () => {});
  test.skip('Clicking "Wish list" twice does not break the page (TO VERIFY)', async () => {});
  test.skip('Wish list survives a page reload (TO VERIFY)', async () => {});
});
