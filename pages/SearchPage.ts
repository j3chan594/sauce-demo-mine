import { Page, Locator } from '@playwright/test';
import { BASE_URL } from './LoginPage';

/** Locators and actions for search. Assertions belong in the spec, not here. */
export class SearchPage {
  readonly page: Page;
  readonly headerSearch: Locator;
  readonly headerSubmit: Locator;
  readonly emptySearchMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.headerSearch = page.getByRole('textbox', { name: 'Search', exact: true });
    this.headerSubmit = page.getByRole('button', { name: 'Submit', exact: true });
    // The page text ends "...try our homepage" with no full stop. test-cases.md has a full stop, recorded as a discrepancy.
    this.emptySearchMessage = page.getByText(/No search performed\. If you are looking for something, please try our homepage/);
  }

  /** The no-results message for a query. */
  noResultsMessage(query: string): Locator {
    return this.page.getByText(`No results found for ${query}`);
  }

  async gotoSearch(query: string): Promise<void> {
    await this.page.goto(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
  }

  async gotoHome(): Promise<void> {
    await this.page.goto(`${BASE_URL}/`);
  }

  async searchFromHeader(query: string): Promise<void> {
    await this.gotoHome();
    await this.headerSearch.fill(query);
    await this.headerSubmit.click();
  }

  /** Product result headings on the search page. */
  get results(): Locator {
    return this.page.getByRole('heading', { level: 3 }).filter({ hasText: /jacket/i });
  }
}
