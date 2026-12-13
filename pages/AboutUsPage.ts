import { Page, Locator } from '@playwright/test';
import { BASE_URL } from './LoginPage';

/** Locators and actions for the About Us page. Assertions belong in the spec, not here. */
export class AboutUsPage {
  readonly page: Page;
  readonly headerAbout: Locator;
  readonly sidebarAbout: Locator;
  readonly pageHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    // TODO(locator): the header link is matched by position in the navigation. `.first()` picks the header link.
    this.headerAbout = page.getByRole('navigation').getByRole('link', { name: 'About Us', exact: true }).first();
    // TODO(locator): the sidebar link is the second "About Us" link on the page. Ask for a unique label.
    this.sidebarAbout = page.getByRole('link', { name: 'About Us', exact: true }).nth(1);
    // TODO(locator): the page heading and the header link share the name. `.first()` picks the page heading.
    this.pageHeading = page.getByRole('heading', { name: 'About Us', exact: true }).first();
  }

  async gotoAboutUs(): Promise<void> {
    await this.page.goto(`${BASE_URL}/pages/about-us`);
  }

  async gotoHome(): Promise<void> {
    await this.page.goto(`${BASE_URL}/`);
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  /** The demo description paragraph in the page content. TODO(locator): the page uses id="page-content". */
  get description(): Locator {
    return this.page.locator('#page-content').getByText('This is a demo site created for', { exact: false });
  }

  /** The footer block that repeats the About Us text (ABOUT-EDGE-01). TODO(locator): uses id="footer-content". */
  get footerText(): Locator {
    return this.page.locator('#footer-content').getByText('This is a demo site created for', { exact: false });
  }
}
