# Skill: bug-reporting

Use this skill whenever asked to report a bug from a failing test and its trace. Input: the failing test name, its assertion error, and the Playwright trace and screenshot. Output: one bug report in the structure below. The skill applies to any project.

## Title

- Name the specific behaviour that is wrong, in one line.
- Good: "Proceed to Checkout button does not respond to click"
- Bad: "Checkout broken", "Cart bug", "Test failed"

## Environment

- **App version:** the version or build where the bug occurs, and the version where it was fixed (if known). If the app shows no version, state the date and commit of the test run.
- **Browser:** name and version, plus the Playwright project if relevant (for example `chromium`).
- **URL:** the exact starting URL.
- **Other:** OS, viewport, and whether the user was logged in. Leave out anything not relevant.

## Steps to reproduce

- Number each step. One action per step.
- Use exact labels, link text, and values, for example `Enter "3" in the Quantity field`.
- Start from a stated precondition (for example, "Logged out, cart empty").
- Do not include credentials. Write `<valid email>` and `<password>` and state where they come from.
- Include only the steps that are needed to reproduce the bug.

## Expected result

- One field. Describe what should happen, in observable terms: a message, a URL, a value, a visible element.

## Actual result

- A separate field from Expected result. Never combine them into one sentence.
- Describe what happened, with the exact message text, URL, or value seen.

## Severity

Choose one: Critical, High, Medium, or Low. Give a one-line justification that names the impact.

- **Critical:** the app is unusable or data is lost or exposed, for example a checkout that cannot complete or a login that exposes data.
- **High:** a core flow fails with no workaround, for example adding to cart does nothing.
- **Medium:** a core flow works but gives a wrong result or a misleading message, or a secondary feature fails.
- **Low:** cosmetic, minor wording, or a rare case with a clear workaround.

Example: `Severity: High. Adding an item to the cart is blocked for every product, so customers cannot buy.`

## Evidence

- Reference the Playwright trace by file path (for example `test-results/checkout-chromium/trace.zip`). Tell the reader to open it with `npx playwright show-trace <path>`.
- Attach or reference the screenshot at the failing step.
- Quote the failing assertion line and its error text from the test output.
- Do not paste whole traces. Do not include secrets from the trace. Playwright traces record typed values, so remove or redact credentials before sharing.

## Known bug link

- If the bug matches a surprise in `exploration-notes.md`, cite its section and number, and say the bug was already noted during exploration.

## Final self-check

Before the report is done, answer this question:

**Could a developer reproduce this from the steps alone?**

- If yes, the report is done.
- If no, the report is not done. Rewrite the steps until a developer who was not present can follow them without guessing, or state what is missing (for example, "the exact product is unknown").

## Output

- Produce one report in the structure above, in this order: Title, Environment, Steps to reproduce, Expected result, Actual result, Severity, Evidence, then the self-check result.
- Keep it short. One bug per report.
