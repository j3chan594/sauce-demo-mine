import { test, expect } from '@playwright/test';
import { SocialLinksPage } from '../pages/SocialLinksPage';

// Social-link cases are logged out (per test-cases.md). External links are not followed; only their targets are read.

test.describe('Social links', () => {
  // SOCIAL-POS-01
  test('Sidebar shows five social icons: Facebook, Twitter, Instagram, Pinterest and RSS', async ({ page }) => {
    const social = new SocialLinksPage(page);
    await social.gotoHome();
    await expect(social.facebook).toHaveCount(1);
    await expect(social.twitter).toHaveCount(1);
    await expect(social.instagram).toHaveCount(1);
    await expect(social.pinterest).toHaveCount(1);
    await expect(social.rss).toHaveCount(1);
  });

  // SOCIAL-EDGE-01 PLANNED REGRESSION (Social links surprise 1). The store's own handle is not recorded in the notes,
  // so this checks that the link is not the third-party user board found in exploration.
  test('Pinterest icon does not point to another user\'s board (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();
    const social = new SocialLinksPage(page);
    await social.gotoHome();
    // Positive signal first: the icon must exist, so the absence of the bad target is checked on a real link.
    await expect(social.pinterest).toHaveCount(1);
    await expect(social.pinterest).not.toHaveAttribute('href', /chrisjhoughton/);
  });

  // SOCIAL-EDGE-02 PLANNED REGRESSION (Social links surprise 2)
  test('Instagram icon does not point to Shopify\'s account (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();
    const social = new SocialLinksPage(page);
    await social.gotoHome();
    // Positive signal first: the icon must exist, so the absence of the bad target is checked on a real link.
    await expect(social.instagram).toHaveCount(1);
    await expect(social.instagram).not.toHaveAttribute('href', /instagram\.com\/shopify/);
  });

  // SOCIAL-POS-02 TO VERIFY: the feed content was not checked.
  test.skip('RSS icon points to the blog feed (TO VERIFY)', async () => {});

  // SOCIAL-NEG-01 needs approval: opens external sites.
  test.skip('External social links open a real page (needs approval: opens external sites)', async () => {});
});
