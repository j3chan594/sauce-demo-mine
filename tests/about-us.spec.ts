import { test, expect } from '@playwright/test';
import { AboutUsPage } from '../pages/AboutUsPage';

// About Us cases are logged out (per test-cases.md).

test.describe('About Us', () => {
  // ABOUT-POS-01
  test('About Us page shows the demo description under its heading', async ({ page }) => {
    const about = new AboutUsPage(page);
    await about.gotoAboutUs();
    await expect(page).toHaveTitle('About Us – Sauce Demo');
    await expect(about.pageHeading).toBeVisible();
    await expect(about.description).toBeVisible();
  });

  // ABOUT-POS-02
  test('"About Us" links in the header and sidebar open the page', async ({ page }) => {
    const about = new AboutUsPage(page);
    await about.gotoHome();
    await about.headerAbout.click();
    await expect(page).toHaveURL(/\/pages\/about-us$/);
    await about.goBack();
    await about.sidebarAbout.click();
    await expect(page).toHaveURL(/\/pages\/about-us$/);
  });

  // ABOUT-EDGE-01 PLANNED REGRESSION (About Us surprise 1)
  test('Footer does not repeat the full About Us paragraph (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();
    const about = new AboutUsPage(page);
    await about.gotoAboutUs();
    // Positive signal first: the page content must be shown, so the footer absence is checked on a loaded page.
    await expect(about.description).toBeVisible();
    await expect(about.footerText).toHaveCount(0);
  });

  // ABOUT-NEG-01 TO VERIFY: the notes do not record the unknown-page response.
  test.skip('Unknown page path does not show the About Us content (TO VERIFY)', async () => {});
});
