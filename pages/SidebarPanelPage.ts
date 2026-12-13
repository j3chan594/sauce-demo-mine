import { Page, Locator } from '@playwright/test';
import { BASE_URL } from './LoginPage';

/**
 * Locators and actions for the two sidebar panels, Wish list and Refer a friend. Both links only change the URL hash
 * in exploration, so the panel locators are placeholders until the panels are seen. Assertions belong in the spec.
 * TODO(structure): this object serves two areas. Split it into WishListPage and ReferFriendPage if the panels grow.
 */
export class SidebarPanelPage {
  readonly page: Page;
  readonly wishList: Locator;
  readonly referFriend: Locator;
  readonly wishListPanelHeading: Locator;
  readonly referPanelHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    // TODO(locator): the sidebar link appears in more than one navigation. `.first()` picks the sidebar link.
    this.wishList = page.getByRole('navigation').getByRole('link', { name: 'Wish list', exact: true }).first();
    this.referFriend = page.getByRole('navigation').getByRole('link', { name: 'Refer a friend', exact: true }).first();
    // TODO(locator): the panel headings were never seen. Confirm the real headings when a panel appears.
    this.wishListPanelHeading = page.getByRole('heading', { name: /wish list/i });
    this.referPanelHeading = page.getByRole('heading', { name: /refer/i });
  }

  async gotoHome(): Promise<void> {
    await this.page.goto(`${BASE_URL}/`);
  }

  /** Sets a marker on the window. A full page reload would clear it. */
  async markPage(): Promise<void> {
    await this.page.evaluate(() => {
      (window as unknown as { __noReloadMarker: number }).__noReloadMarker = 1;
    });
  }

  /** Reads the marker. It is 1 if the page was not reloaded since markPage(). */
  async readMarker(): Promise<number | undefined> {
    return this.page.evaluate(() => (window as unknown as { __noReloadMarker?: number }).__noReloadMarker);
  }
}
