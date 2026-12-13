# Exploration notes

## Login

Site: https://sauce-demo.myshopify.com/account/login
Credentials are not recorded here. Use test values from the environment.

### Flows

1. Go to https://sauce-demo.myshopify.com/account/login (or click "Log In" in the header).
2. Enter an email address in "Email Address". The field requires a valid email format (contains "@").
3. Enter the password in "Password".
4. Click "Sign In".
5. If the hCaptcha image puzzle appears, it must be solved by a person before the form is accepted. Automated runs stop here.
6. On success, the page moves to `/account` ("Account Details and Order History"). The header shows "My Account" and "Log Out".
7. On failure, the page stays on `/account/login` and shows "Incorrect email or password." above the form.
8. To sign out, click "Log Out" in the header. This returns to the home page.

### Selectors

| Element | Recommended locator |
| --- | --- |
| Email field | `page.getByRole('textbox', { name: 'Email Address' })` or `page.getByLabel('Email Address')` |
| Password field | `page.getByRole('textbox', { name: 'Password' })` or `page.getByLabel('Password')` |
| Sign-in button | `page.getByRole('button', { name: 'Sign In' })` |
| Error message | `page.getByText('Incorrect email or password.')` |
| Header "Log In" link | `page.getByRole('link', { name: 'Log In' })` |
| Header "Log Out" link (after login) | `page.getByRole('link', { name: 'Log Out' })` |
| hCaptcha frame | `page.frameLocator('iframe[src*="hcaptcha"]')` (only present when the puzzle appears) |

### Surprises

1. **Username is not an email, form blocks submit.** Entering `standard_user` as the email and clicking Sign In did not send a request. The browser showed "Please include an '@' in the email address." Expected: a clear message on the page, or a login attempt. Actual: a browser-only tooltip and no server response.
2. **hCaptcha puzzle on normal login.** A valid-format email and password with Sign In showed the puzzle. Expected: login without a challenge for a normal attempt. Actual: the puzzle appeared on most attempts, including valid credentials, and was not consistent across runs.
3. **"Please try again" shown before any puzzle attempt.** The puzzle appeared with the alert "Please try again." already visible. Expected: no error state before the user acts. Actual: the alert was present on first display.
4. **Puzzle type changes between attempts.** Puzzles included "Find the item powered by electricity," "Select every item that uses electricity to work," and "Drag the matching puzzle piece into the gap." Expected: a consistent challenge. Actual: different types, which is hard to script or explain to testers.
5. **Wrong password clears the email field.** After "Incorrect email or password.", both fields were empty. Expected: the email stays filled so the user doesn't retype it. Actual: the email was cleared. The password being cleared is expected.
6. **Empty-field submit shows no visible message.** Clicking Sign In with both fields blank kept the user on the login page with no message in a screenshot taken about a second after the click. Expected: "required" messages on the empty fields. Actual: none visible in headless screenshots. Needs confirmation in a headed browser, since native validation tooltips may not appear in screenshots.
7. **Console errors on the login page.** Loading the page logs "Provider's accounts list is empty." Submitting logs "Not signed in with the identity provider." and a 404 from `shop.app/pay/authentication/login/check?email=...`. Expected: no errors on normal page use. Actual: these errors appear on every run.
8. **Account page "Tel:" is blank.** After a successful login, the "Your Account" panel shows the name and country but an empty "Tel:" value. Expected: the phone field is either filled or hidden. Actual: a label with no value.
9. **Password input has no autocomplete attribute.** The browser console flags the password input as missing `autocomplete="current-password"`. Expected: the attribute is set so password managers work. Actual: it is missing. Minor.
10. **Email and password are recorded in page snapshots.** Playwright MCP snapshot files saved to `.playwright-mcp/` contain the typed values. Handle this in the test workflow.

## Catalog

### Flows

1. Go to https://sauce-demo.myshopify.com/collections/all (page title "Products – Sauce Demo"), or click "Catalog" in the navbar.
2. Each card shows the product image, name and price. Sold-out items show a "Sold Out" label.
3. Click a card to open `/products/<handle>` (title "<Product> – Sauce Demo"). The page shows name, price, Size and Color dropdowns (defaults S and Red for Black heels), and an "Add to Cart" button.
4. Sold-out products (Brown Shades, White sandals) show a disabled "SOLD OUT" button.
5. Navbar while logged out: "Log In" and "Sign up" links, and "My Cart (0)". Checked on the catalog, product and cart pages.
6. Prices matched between the home page and the catalog (Grey jacket £55.00, Noir jacket £60.00, Striped top £50.00).

### Selectors

| Element | Recommended locator |
| --- | --- |
| Product card | `page.getByRole('link', { name: /Black heels/ })` (card name includes the price, so use a partial match) |
| Card name | `page.getByRole('heading', { level: 3, name: 'Black heels' })` |
| Card price | `card.getByRole('heading', { level: 4 })` |
| Sold-out label | `card.getByText('Sold Out')` |
| Product page title | `page.getByRole('heading', { level: 1 })` |
| Size dropdown | `page.getByRole('combobox', { name: 'Size' })` |
| Color dropdown | `page.getByRole('combobox', { name: 'Color' })` |
| Add to Cart | `page.getByRole('button', { name: 'Add to Cart' })` |
| Sold-out button | `page.getByRole('button', { name: /sold out/i })` (seen in screenshot only; verify) |

### Surprises

1. **"Black heels" shows jeans.** The product `flower-print-jeans` is titled "Black heels," priced £45.00, and its main photo shows a model in jeans and heels. Expected: the photo matches the title. Actual: mismatch. The URL slug also says "jeans."
2. **Placeholder description.** Every product checked shows Shopify's placeholder text ("This area is populated by the product description…"). Expected: a real description. Actual: placeholder text.
3. **Generic image alt on product pages.** The main product image has alt "Product Image" on the product page, but the product name on the list. Expected: descriptive alt text. Actual: generic. Minor.
4. **Inconsistent "Catalog" link.** On `/collections/all` the navbar "Catalog" link has an empty href; on other pages it points to `/collections/all`. Expected: the same link everywhere. Actual: empty href on that page. Minor.

## Cart

### Flows

1. On an in-stock product, choose options and click "Add to Cart." The button disables briefly, and the header count changes to My Cart (1).
2. Go to https://sauce-demo.myshopify.com/cart (title "Your Shopping Cart – Sauce Demo"). The line shows name, price, quantity field, line total and an "x" remove link. The total appears at the bottom.
3. Set quantity to 2 and click "Update." Line total and cart total become £90.00; header shows My Cart (2). Totals updated correctly.
4. Set quantity to 0 and click "Update." The item is removed, and the page shows "It appears that your cart is currently empty!"
5. With the quantity at 2, set quantity to -1 and click "Update." The quantity stays at 2, the line total stays £90.00, and no message appears. (Starting from quantity 1 looks like a reset to 1, because the quantity was already 1.)
6. The cart page has no discount-code field. It has an "Add a note to your order…" field. Discount codes are entered at checkout (see Checkout).
7. "Check Out" on the cart page moves to the checkout.

### Selectors

| Element | Recommended locator |
| --- | --- |
| Cart heading | `page.getByRole('heading', { name: 'My Cart' })` |
| Line item row | `page.getByRole('row', { name: /Black heels/ })` |
| Quantity field | `page.locator('#cart input[name="updates[]"]')`. No accessible name, and the mini-cart drawer has a second `updates[]` input, so scope to `#cart`. |
| Update button | `page.getByRole('button', { name: 'Update' })` |
| Remove link | `row.getByRole('link', { name: 'x' })` |
| Cart total | `page.getByRole('heading', { level: 2, name: /Total/ })` |
| Header cart count | `page.getByRole('link', { name: /My Cart/ })` |
| Check Out (cart) | `page.getByRole('button', { name: 'Check Out' })` |
| Empty-cart message | `page.getByText('It appears that your cart is currently empty!')` |

### Surprises

1. **Quantity 0 removes the item with no removal message.** Expected: a confirmation that names the removal, or a clamp to 1. Actual: the item is removed and the generic "It appears that your cart is currently empty!" message appears. That message does not say an item was removed.
2. **Quantity -1 is accepted without a message.** Expected: an error or message. Actual: from a quantity of 2, the quantity stays at 2 and no message appears. An earlier note said it "resets to 1," but that was observed from a quantity of 1.
6. **Add to Cart can be lost if the page is left too soon.** The header updates a few seconds after the click. Leaving the product page straight after the click left the cart empty. Waiting about 3 seconds kept the item. Observed on repeated runs; needs a formal check.
3. **No discount field on the cart.** Expected (per the exploration brief): discount entry somewhere in the cart. Actual: only at checkout.
4. **Header "Check Out" link has an empty href on the cart page.** Expected: `/cart` or `/checkout`. Actual: empty. Minor.
5. **Same picture mismatch.** The cart thumbnail for "Black heels" shows jeans (see Catalog).

## Checkout

### Flows

1. From the cart, click "Check Out." The URL moves to a checkout path on the same domain (`/checkouts/cn/...`), title "Checkout - Sauce Demo." The page shows the logo and a cart icon, with no navbar.
2. Fill in Email, Last name, Address (typing opens a suggestions list), Postal code and City. Country defaults to Netherlands.
3. A shipping method appears and is selected automatically: "International Shipping £20.00." The total updates to £65.00.
4. Optional: enter a discount code and click "Apply." An invalid code shows "Enter a valid discount code" in red and leaves the total unchanged.
5. Payment is "Test Payment Gateway," using Shopify-hosted card fields (card number, expiry, security code, name). The page lists test values: `1` approved, `2` declined, `3` gateway failure, any future expiry, any 3-digit CVV.
6. Expiry in the past shows "Enter a valid expiration date." A one-digit CVV shows "Enter the CVV or security code on your card."
7. Click "Pay now £65.00." With valid values the page moves to `/checkouts/cn/.../thank-you`, title "Thank you for your purchase! - Sauce Demo - Checkout." It shows "Thank you!", "Confirmation #2PQ0ZCJNX," "Your order is confirmed," the card as "•••• 1," and the totals.

### Selectors

| Element | Recommended locator |
| --- | --- |
| Email | `page.getByRole('textbox', { name: 'Email' })` |
| Last name | `page.getByRole('textbox', { name: 'Last name' })` |
| Address | `page.getByRole('combobox', { name: 'Address' })` |
| Postal code | `page.getByRole('textbox', { name: 'Postal code' })` |
| City | `page.getByRole('textbox', { name: 'City' })` |
| Discount code | `page.getByRole('textbox', { name: 'Discount code' })` |
| Apply discount | `page.getByRole('button', { name: 'Apply' })` |
| Card number (in iframe) | `page.frameLocator('iframe[name^="card-fields-number"]').getByRole('textbox', { name: 'Card number' })` |
| Expiry (in iframe) | `page.frameLocator('iframe[name^="card-fields-expiry"]').getByRole('textbox', { name: 'Expiration date (MM / YY)' })` |
| Security code (in iframe) | `page.frameLocator('iframe[name^="card-fields-verification_value"]').getByRole('textbox', { name: 'Security code' })` |
| Name on card (in iframe) | `page.frameLocator('iframe[name^="card-fields-name"]').getByRole('textbox', { name: 'Name on card' })` |
| Pay now | `page.getByRole('button', { name: /Pay now/ })` |
| Validation messages | `page.getByText('Enter a valid expiration date')`, `page.getByText('Enter the CVV or security code on your card')`, `page.getByText('Enter a valid discount code')` |
| Confirmation | `page.waitForURL(/thank-you/)`, `page.getByRole('heading', { name: 'Thank you!' })`, `page.getByText(/Confirmation #/)` |

The iframe `name` suffixes are random per session, so the prefix match is used. Verify before relying on it.

### Surprises

1. **Card number "1" gets no error before submit.** Expected: a format check on the card number (or a message for a non-card value). Actual: no error until submit. Only the approved test value was tried, so invalid numbers such as `1234` are untested.
2. **Pay button spins after a validation error.** After the one-digit CVV error, "Pay now" kept showing a spinner for several seconds, and the console error count kept rising. Expected: the button returns to normal after a field error. Actual: it stayed in the loading state.
3. **Payment becomes unavailable after that attempt.** The payment area then showed "Credit and debit card payments aren't available right now. Refresh this page or try again later." and "Your order total has changed. Review and try again." The card fields disappeared. Reloading restored them and cleared the discount error. The cause is not confirmed.
4. **Domestic address gets "International Shipping."** The Netherlands address was given "International Shipping £20.00" automatically. Expected: a domestic option for a domestic address. Actual: the international option.
5. **Valid postcode flagged.** `1011 AB` (Amsterdam) showed "Did you mean 1012 JS?" Expected: no suggestion for a valid postcode. Actual: a suggestion was shown.
6. **Discount error persists.** After "Enter a valid discount code," the red error and red outline stayed on later actions, including payment attempts, until the page was reloaded. Expected: the error clears when the field changes or on the next valid action. Actual: it persists.
7. **No navbar on checkout.** Only the logo and a cart icon show. Expected (per the brief, navbar shows before login): the navbar on checkout as well, or a clear way back. Actual: no navbar; the logo is the only way back to the store.
8. **Inconsistent title separator.** Account, Products, Cart and Product pages use an en dash ("Products – Sauce Demo"). Checkout uses a hyphen ("Checkout - Sauce Demo"). Minor.
9. **A real test order was created.** The successful run created a test order (Confirmation #2PQ0ZCJNX, £65.00) on the demo store. Clean up or avoid repeats.

## Missing flows

Pages found from the home page and login page that had no section before this one. Explored by viewing and clicking; no forms were submitted.

### 1. Search

**Flow**

1. Use the header search box, or go to https://sauce-demo.myshopify.com/search?q=jacket.
2. Result page title: "Search: 2 results found for "jacket" – Sauce Demo."

**Selectors**

- Search box: `page.getByRole('textbox', { name: 'Search' })`
- Submit: `page.getByRole('button', { name: 'Submit' })`

**Surprises**

None found. Search returns 2 results for "jacket."

### 2. Sign up (Create Account)

**Flow**

1. Click "Sign up" in the header, or go to https://sauce-demo.myshopify.com/account/register.
2. The page shows "Create Account" with First Name, Last Name, Email, Password and Create.
3. Not submitted, since that would create a real account.

**Selectors**

- Header link: `page.getByRole('link', { name: 'Sign up' })`
- Heading: `page.getByRole('heading', { name: 'Create Account' })`

**Surprises**

- Submit not tested end to end, so validation and the success path are unknown.

### 3. Forgot your password

**Flow**

1. On `/account/login`, click "Forgot your password?".

**Selectors**

- Link: `page.getByRole('link', { name: 'Forgot your password?' })`

**Surprises**

1. **Earlier note was wrong.** Clicking the link opens an in-page "Reset Password" form. The URL stays on `/account/login`. See "Forgot your password" below.

### 4. Blog

**Flow**

1. Click "Blog" in the sidebar, or go to https://sauce-demo.myshopify.com/blogs/news.
2. The page shows one post, "First Post," from Shopify's placeholder content.

**Selectors**

- Sidebar link: `page.getByRole('link', { name: 'Blog' })`

**Surprises**

1. **Placeholder content.** Expected: real posts. Actual: the Shopify placeholder post.

### 5. About Us

**Flow**

1. Click "About Us" in the header or sidebar, or go to https://sauce-demo.myshopify.com/pages/about-us.
2. The page shows static text only.

**Selectors**

- Header link: `page.getByRole('link', { name: 'About Us' })`

**Surprises**

None found. The text is a static description of the demo.

### 6. Wish list (sidebar)

**Flow**

1. On the home page, click "Wish list" in the sidebar.
2. The URL becomes `/#sauce-show-wish-list` and the link greys out.
3. No list or panel appears.

**Selectors**

- Sidebar link: `page.getByRole('link', { name: 'Wish list' })`

**Surprises**

1. **Nothing visible happens.** Expected: a wish-list panel or page. Actual: only the URL hash changes and the link greys out.

### 7. Refer a friend (sidebar)

**Flow**

1. On the home page, click "Refer a friend" in the sidebar.
2. The URL becomes `/#sauce-show-refer-friend` and the link greys out.
3. No form or panel appears.

**Selectors**

- Sidebar link: `page.getByRole('link', { name: 'Refer a friend' })`

**Surprises**

1. **Nothing visible happens.** Expected: a referral form or panel. Actual: only the URL hash changes and the link greys out. Same behaviour as Wish list.

### 8. Social links

**Flow**

1. Footer-area icons link to Facebook, Twitter, Instagram, Pinterest and the blog feed `/blogs/news.atom`.
2. External links were not followed.

**Selectors**

- Links: `page.getByRole('link', { name: /facebook|twitter|instagram|pinterest/i })` (accessible names not in the snapshot; verify)

**Surprises**

None found. Not tested beyond the link targets.

### 9. Account page (logged in)

**Flow**

1. Log in (see Login flow). The page moves to `/account`.
2. The page shows "Account Details and Order History," the name, country, "Addresses (1)," and "You haven't placed any orders yet."
3. The address book and order history were not explored.

**Selectors**

- Heading: `page.getByRole('heading', { name: /Account Details/ })`
- Addresses button: `page.getByRole('button', { name: /Addresses/ })`

**Surprises**

1. **Blank "Tel:" field.** Expected: the phone field is filled or hidden. Actual: a label with no value. Same as Login surprise 8.

## Search (detailed)

### Flows

1. Go to https://sauce-demo.myshopify.com/search?q=jacket. Title "Search: 2 results found for "jacket" – Sauce Demo." Two results shown.
2. Go to https://sauce-demo.myshopify.com/search?q=zzqxnotaproduct. Title "Search: 0 results found for "zzqxnotaproduct" – Sauce Demo." The body reads "No results found for zzqxnotaproduct."
3. Go to https://sauce-demo.myshopify.com/search?q= (empty). Title "Search – Sauce Demo." The body reads "No search performed. If you are looking for something, please try our homepage."
4. The header search box was not typed into in this pass; URL-based queries only.

### Selectors

- Header search box: `page.getByRole('textbox', { name: 'Search' })`
- Header submit: `page.getByRole('button', { name: 'Submit' })`
- No-results text: `page.getByText('No results found for')`
- Empty-search text: `page.getByText('No search performed')`

### Surprises

None found. The three cases give clear messages.

## Sign up (detailed)

### Flows

1. Go to https://sauce-demo.myshopify.com/account/register. Title "Create Account – Sauce Demo." The breadcrumb reads "Home — Register."
2. Fields in order: First Name, Last Name, Email Address, Password. The button is "Create" (shown in uppercase by CSS).
3. Click "Create" with all fields empty. The page stays the same, with no visible message in the screenshot.
4. The hCaptcha badge appears in the bottom-right corner. No puzzle was shown.
5. Not submitted with data, so no account was created.

### Selectors

- Create button: `page.getByRole('button', { name: 'Create' })`
- Heading: `page.getByRole('heading', { name: 'Create Account' })`
- Textboxes: the snapshot gives them no accessible names, so `getByRole('textbox', { name: ... })` will not match. Verify before use; the reliable option is probably `page.locator` by `name` or `id` attribute, which was not checked.
- hCaptcha badge: `page.frameLocator('iframe[src*="hcaptcha"]')`

### Surprises

1. **No visible validation on empty submit.** Expected: "required" messages on the empty fields. Actual: none in the screenshot. Needs a headed-browser check.
2. **Form fields have no accessible names.** The labels appear as text, but the inputs are not linked to them, so screen readers and role-based locators cannot identify them. Expected: each input labelled. Actual: unnamed textboxes.
3. **Bot check loads on an empty submit.** Expected: the bot check should not run before the form has any input. Actual: the hCaptcha badge loaded.

## Forgot your password (detailed)

### Flows

1. On https://sauce-demo.myshopify.com/account/login, click "Forgot your password?"
2. An in-page "Reset Password" form replaces the login form. The URL stays on `/account/login`.
3. The form has an Email textbox, the text "We will send you an email to reset your password.", a SUBMIT button, and "or Cancel."
4. Not submitted, since that would send a reset email.

### Selectors

- Link: `page.getByRole('link', { name: 'Forgot your password?' })`
- Heading: `page.getByRole('heading', { name: 'Reset Password' })`
- Submit: `page.getByRole('button', { name: 'Submit' })`
- Cancel: `page.getByRole('link', { name: 'Cancel' })`
- Email textbox: no accessible name in the snapshot; verify.

### Surprises

1. **Earlier note was wrong.** The link does open a form. The first pass only checked the `href="#"` and missed the in-page form.
2. **Email textbox has no accessible name.** Same as Sign up.
3. **Cancel uses `href="#"`.** It probably only works with JavaScript. Minor.

## Blog (detailed)

### Flows

1. Go to https://sauce-demo.myshopify.com/blogs/news. Title "News – Sauce Demo."
2. One post, "First Post," dated 12 Mar and posted by Shopify.
3. The post body is Shopify's default text: "This is your store's blog…," then "How do I remove this post?" with a link to the admin area, and "Why use Shopify?" with several Shopify links.

### Selectors

- Post link: `page.getByRole('link', { name: 'First Post' })`
- Sidebar link: `page.getByRole('link', { name: 'Blog' })`

### Surprises

1. **Template text is live on the store.** Expected: real blog content. Actual: Shopify's default post, including instructions to log in to the admin area.

## About Us (detailed)

### Flows

1. Go to https://sauce-demo.myshopify.com/pages/about-us. Title "About Us – Sauce Demo."
2. The body is one paragraph describing the demo, with a link to "Sauce."

### Selectors

- Heading: `page.getByRole('heading', { name: 'About Us', level: 1 })`
- Body text: `page.getByText('This is a demo site created for')`

### Surprises

1. **Same paragraph in the footer.** Expected: a short footer blurb, or none. Actual: the full paragraph repeats in the footer on every page. Minor.

## Wish list (detailed)

### Flows

1. On the home page, click "Wish list" in the sidebar.
2. The URL becomes `/#sauce-show-wish-list`. The link turns grey.
3. No list or panel appears. This was seen in the first pass; the store was not logged in, and the feature may need an account.

### Selectors

- Sidebar link: `page.getByRole('link', { name: 'Wish list' })`
- Its URL hash: `page.url()` should end with `#sauce-show-wish-list`

### Surprises

1. **No visible result.** Expected: a wish-list panel or page. Actual: only the URL hash changes. It may depend on a third-party widget that did not load. Not confirmed.

## Refer a friend (detailed)

### Flows

1. On the home page, click "Refer a friend" in the sidebar.
2. The URL becomes `/#sauce-show-refer-friend`. The link turns grey.
3. No form or panel appears. Same as Wish list.

### Selectors

- Sidebar link: `page.getByRole('link', { name: 'Refer a friend' })`
- Its URL hash: `page.url()` should end with `#sauce-show-refer-friend`

### Surprises

1. **No visible result.** Expected: a referral form or panel. Actual: only the URL hash changes. Same cause as Wish list; not confirmed.

## Social links (detailed)

### Flows

1. The sidebar shows five icons: Facebook, Twitter, Instagram, Pinterest and RSS.
2. Their targets are: facebook.com/shopify, twitter.com/sauce_io, instagram.com/shopify, a Pinterest board under a personal username, and `/blogs/news.atom`.
3. Links were not clicked, since they leave the site.

### Selectors

- Icons have no accessible names in the snapshot. Use `page.locator('a[href*="facebook.com"]')` and similar, and verify.

### Surprises

1. **Pinterest link goes to a third-party user's board.** Expected: the store's own profile. Actual: a board under another person's username, with a path that says "awesome-facebook-integration."
2. **Instagram link goes to Shopify's account.** Expected: the store's own account. Actual: `instagram.com/shopify`.

## Account page, logged in (not explored in this pass)

Login needs an hCaptcha solve, so this pass did not reach the account pages. The earlier view showed "Account Details and Order History," the name, an empty "Tel:" field, "Addresses (1)," and "You haven't placed any orders yet." The address book and order history are still unexplored.
