import { Page, Locator } from '@playwright/test';
import { BASE_URL } from './LoginPage';

/** Locators and actions for the blog. Assertions belong in the spec, not here. */
export class BlogPage {
  readonly page: Page;
  readonly sidebarBlog: Locator;
  readonly firstPostLink: Locator;
  readonly postDate: Locator;

  constructor(page: Page) {
    this.page = page;
    // TODO(locator): the sidebar link appears in more than one navigation. `.first()` picks the sidebar link.
    this.sidebarBlog = page.getByRole('navigation').getByRole('link', { name: 'Blog', exact: true }).first();
    this.firstPostLink = page.getByRole('link', { name: 'First Post', exact: true });
    // TODO(locator): the date text has no test id. `.first()` picks the post card date.
    this.postDate = page.getByText('12 Mar', { exact: false }).first();
  }

  async gotoBlog(): Promise<void> {
    await this.page.goto(`${BASE_URL}/blogs/news`);
  }

  async gotoHome(): Promise<void> {
    await this.page.goto(`${BASE_URL}/`);
  }

  /** Shopify's default template text that the post body wrongly shows (BLOG-EDGE-01). */
  get templateText(): Locator {
    return this.page.getByText('How do I remove this post?');
  }
}
