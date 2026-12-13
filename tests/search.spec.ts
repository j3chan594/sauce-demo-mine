import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

// Search cases are logged out (per test-cases.md).

test.describe('Search', () => {
  // SRCH-POS-01
  test('Search for "jacket" shows 2 results and states the count in the title', async ({ page }) => {
    const search = new SearchPage(page);
    await search.gotoSearch('jacket');
    await expect(page).toHaveTitle('Search: 2 results found for "jacket" – Sauce Demo');
    await expect(search.results).toHaveCount(2);
  });

  // SRCH-NEG-01
  test('Search with no match shows "No results found"', async ({ page }) => {
    const search = new SearchPage(page);
    await search.gotoSearch('zzqxnotaproduct');
    await expect(page).toHaveTitle('Search: 0 results found for "zzqxnotaproduct" – Sauce Demo');
    await expect(search.noResultsMessage('zzqxnotaproduct')).toBeVisible();
  });

  // SRCH-NEG-02
  test('Empty search shows "No search performed"', async ({ page }) => {
    const search = new SearchPage(page);
    await search.gotoSearch('');
    await expect(page).toHaveTitle('Search – Sauce Demo');
    await expect(search.emptySearchMessage).toBeVisible();
  });

  // SRCH-POS-02, SRCH-NEG-03, SRCH-NEG-04, SRCH-EDGE-01..03 are TO VERIFY: the notes do not record the behaviour yet.
  test.skip('Header search box returns the same results as the search page (TO VERIFY)', async () => {});
  test.skip('Whitespace-only query is handled (TO VERIFY)', async () => {});
  test.skip('Query text is shown as text, not as markup (TO VERIFY)', async () => {});
  test.skip('Single-character query returns results or the no-results message (TO VERIFY)', async () => {});
  test.skip('Long query returns the no-results message (TO VERIFY)', async () => {});
  test.skip('Search is case-insensitive (TO VERIFY)', async () => {});
});
