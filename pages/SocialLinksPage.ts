import { Page, Locator } from '@playwright/test';
import { BASE_URL } from './LoginPage';

/**
 * Locators for the sidebar social icons. The icons have no accessible names, so each is matched by its link target.
 * TODO(locator): ask the site team for labelled icon links (for example aria-label="Facebook").
 */
export class SocialLinksPage {
  readonly page: Page;
  readonly facebook: Locator;
  readonly twitter: Locator;
  readonly instagram: Locator;
  readonly pinterest: Locator;
  readonly rss: Locator;

  constructor(page: Page) {
    this.page = page;
    this.facebook = page.locator('a[href*="facebook.com/shopify"]');
    this.twitter = page.locator('a[href*="twitter.com/sauce_io"]');
    this.instagram = page.locator('a[href*="instagram.com"]');
    this.pinterest = page.locator('a[href*="pinterest.com"]');
    this.rss = page.locator('a[href$="/blogs/news.atom"]');
  }

  async gotoHome(): Promise<void> {
    await this.page.goto(`${BASE_URL}/`);
  }
}
