import { test, expect } from '@playwright/test';
import { BlogPage } from '../pages/BlogPage';
import { BASE_URL } from '../pages/LoginPage';

// Blog cases are logged out (per test-cases.md).

test.describe('Blog', () => {
  // BLOG-POS-01
  test('Blog page lists the post "First Post" dated 12 Mar', async ({ page }) => {
    const blog = new BlogPage(page);
    await blog.gotoBlog();
    await expect(page).toHaveTitle('News – Sauce Demo');
    await expect(blog.firstPostLink).toBeVisible();
    await expect(blog.postDate).toBeVisible();
  });

  // BLOG-POS-02
  test('Sidebar "Blog" link opens the blog', async ({ page }) => {
    const blog = new BlogPage(page);
    await blog.gotoHome();
    await blog.sidebarBlog.click();
    await expect(page).toHaveURL(`${BASE_URL}/blogs/news`);
  });

  // BLOG-EDGE-01 PLANNED REGRESSION (Blog surprise 1)
  test('Post body is store content, not Shopify template text (PLANNED REGRESSION)', async ({ page }) => {
    test.fail();
    const blog = new BlogPage(page);
    await blog.gotoBlog();
    // Positive signal first: the post must be listed, so the template-text absence is checked on a loaded page.
    await expect(blog.firstPostLink).toBeVisible();
    await expect(blog.templateText).toHaveCount(0);
  });

  // BLOG-POS-03, BLOG-NEG-01, BLOG-EDGE-02 are TO VERIFY: the notes do not record the behaviour yet.
  test.skip('Post title opens the full post page (TO VERIFY)', async () => {});
  test.skip('Unknown blog path does not show a post (TO VERIFY)', async () => {});
  test.skip('Blog with no posts shows an empty state (TO VERIFY: needs a store with no posts)', async () => {});
});
