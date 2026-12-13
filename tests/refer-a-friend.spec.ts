import { test, expect } from '@playwright/test';
import { SidebarPanelPage } from '../pages/SidebarPanelPage';

// Refer-a-friend cases are logged out (per test-cases.md). The form never opened in exploration.

test.describe('Refer a friend', () => {
  // REFER-POS-01 PLANNED REGRESSION (Refer a friend surprise 1)
  test('Clicking "Refer a friend" shows a referral form (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();
    const sidebar = new SidebarPanelPage(page);
    await sidebar.gotoHome();
    await sidebar.referFriend.click();
    await expect(sidebar.referPanelHeading).toBeVisible();
  });

  // REFER-EDGE-02 (observed in exploration): the click changes only the URL hash and does not reload the page.
  test('Clicking "Refer a friend" does not reload the page', async ({ page }) => {
    const sidebar = new SidebarPanelPage(page);
    await sidebar.gotoHome();
    await sidebar.markPage();
    await sidebar.referFriend.click();
    await expect(page).toHaveURL(/#sauce-show-refer-friend$/);
    await expect.poll(() => sidebar.readMarker()).toBe(1);
  });

  // REFER-POS-02 and REFER-EDGE-03 send a real referral email, so they need approval.
  test.skip('Valid friend email sends a referral (needs approval: sends a real email)', async () => {});
  test.skip('Referral form cannot be submitted twice (needs approval: sends a real email)', async () => {});

  // REFER-NEG-01..03 and REFER-EDGE-01 are TO VERIFY: no form was shown in exploration.
  test.skip('Empty friend email shows a message (TO VERIFY)', async () => {});
  test.skip('Invalid friend email is rejected (TO VERIFY)', async () => {});
  test.skip('A user cannot refer their own email address (TO VERIFY)', async () => {});
  test.skip('Clicking "Refer a friend" twice does not break the page (TO VERIFY)', async () => {});
});
