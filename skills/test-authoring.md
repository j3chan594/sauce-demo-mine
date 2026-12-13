# Skill: test-authoring

Use this skill whenever asked to write Playwright tests for the Sauce Demo store (https://sauce-demo.myshopify.com/). Input: test cases from the `test-case-design` matrix (or the user's list). Output: Playwright spec files, page objects, and fixtures that follow the rules below.

## Locators

- Prefer `getByRole` (with `name`) and `getByLabel`. Then `getByText` for messages.
- Never use CSS or structural chains such as `div > div:nth-child(3) a`, or XPath.
- Use `frameLocator` only for embedded frames (hCaptcha, Shopify card fields). Prefer the `name`/`src` attribute prefix over a random suffix.
- If no good locator exists (for example, the Sauce Demo login and sign-up textboxes have no accessible names), do not work around it with CSS. Write the test with the best available locator, mark it `// TODO(locator): ask the site team for a stable data-testid or label`, and list it in the final report as a recommendation to add one.
- Every raw locator (`page.locator(...)`, `frameLocator(...)`, CSS, `nth=`) lives in the page object, never in a spec. Specs call named members of the page object only.
- Do not use `.first()` to silence a multiple-match error. Scope the locator to a container (form, navigation, region) until it matches one element, or assert the count. If a duplicate is real, say so in a `TODO(locator)`.
- Do not match on CSS class names (for example `[class*="spinner"]`). Assert the visible outcome instead, such as the button's enabled state or its text.

## Absence checks

- A check that something is NOT there (`toHaveCount(0)`, `not.toBeVisible()`, `not.toHaveURL(...)`) passes immediately if the action has not finished yet. It proves nothing.
- Before an absence check, first wait for a positive signal that the action completed: the error message, the new URL, or the button returning to enabled. Then assert the absence.
- Never end a test with an absence check alone.

## Shared steps

- A sequence used by more than one test (open checkout from the cart, enter a card, fill the shipping address) is one method on the page object, not a helper in the spec and not copied steps.
- Test data (addresses, card values, expiry dates, discount codes) is a named constant exported from the page object or a data file. Specs never type those values inline.

## Assertions

- Every test asserts the real outcome: a URL, a message's text, a field's value, a total, or a visible element.
- A test passes only when the expected result from the test case is true. "The page did not crash" or "no error thrown" is not an assertion.
- Use web-first assertions (`await expect(locator).toHaveText(...)`, `toHaveURL`, `toHaveValue`, `toBeVisible`). Do not assert on values that never change, such as a fixed string already in the test.
- Money and quantities: assert the exact value shown (for example `£90.00`), not "greater than zero".

## Structure

- One spec file per feature area: `tests/login.spec.ts`, `tests/cart.spec.ts`, `tests/checkout.spec.ts`. Catalog and the missing flows follow the same pattern.
- One page object per area, in `pages/`: for example `pages/LoginPage.ts`. It holds the locators and the actions (`login(email, password)`), not the assertions.
- Tests call page objects and assert in the spec. Do not put assertions inside page objects.

## Fixtures

- Shared setup goes in a fixture (`fixtures/index.ts`), for example a `loggedInPage` fixture. Never copy the same setup steps into several tests.
- Login-dependent tests use a fixture, not a login step repeated in each test.

## Isolation

- Every test runs on its own, in any order, with its own setup. No test depends on the result of another test.
- Tests that change state (cart contents, sign-up, checkout) start from a clean state. Clear the cart or use a fresh session in the fixture.
- Never create a real order or account as part of a test unless the test case says so and the user has approved it. The exploration run placed a real test order; do not repeat that by default.

## Secrets

- Credentials come from environment variables: `TEST_EMAIL` and `TEST_PASSWORD`. Read them with `process.env` and fail the test with a clear message when they are missing.
- Never hardcode an email, password, card number, or token in a spec, page object, fixture, or config file.
- Do not copy secret values into comments, snapshot files, or the report. Playwright MCP snapshots record typed values, so do not keep them in the project.

## hCaptcha on login

- The Sauce Demo login shows an hCaptcha puzzle on most submits. Automated login cannot pass it.
- Login tests that need a signed-in session use a saved session (`storageState`), created once by a person who solves the puzzle. Store the file outside the repo, and refresh it when it expires.
- Tests that cannot reach a state without the puzzle (for example, the wrong-password message) are marked `test.skip` with the reason, or moved to a non-protected environment. Do not try to solve the puzzle in code.

## Forbidden

- No manual sleeps or fixed waits (`waitForTimeout`, `sleep`). Rely on auto-waiting and web-first assertions.
- No hardcoded secrets.
- No assertions on values that never change.
- No tests that only check the page loaded, with no outcome asserted.
- No test that changes real store data unless the test case allows it.

## Output

- Write the files, then run them: `npx playwright test`. Report the pass and fail counts.
- For each failing test, report the test name, the assertion that failed, and whether it matches a known bug from the notes. Do not change the expected value to make a test pass.
- List every `TODO(locator)` and every skipped test, with its reason.
