# Skill: flake-triage

Use this skill whenever given a failing test and asked whether it is a real bug or a flaky test. Input: the test name, its error output, the number of runs so far, and the Playwright trace (if any). Output: one classification and one recommendation. Work through the checklist in order and do not skip steps.

## 1. Consistency

- Does the test fail on every run, or only some?
- **Consistent failure** (for example, failed 3 of 3 runs): leans toward a real bug.
- **Intermittent failure** (for example, passed on some runs): leans toward a flaky test.
- **Unclear** (one or two runs, or the history is missing): re-run the test before going further. Ask the user to confirm the re-run, or run it with `npx playwright test <file> --repeat-each=5` if the user agrees. Use at least 3 runs. Record the pass and fail counts for each run.

## 2. Cause

Read the error and the failing line. Decide which of these it is:

- **App behaving wrong:** the expected element, message, value, or URL is absent or wrong, and the test waited for it correctly.
- **Test problem:** a timeout while waiting for an element that appears late, a race between an action and an assertion, a locator that matches more than one element or the wrong one, a fixed sleep, or shared state from another test.

If the error is a timeout or a "strict mode violation" (more than one match), lean toward a test problem until the trace shows otherwise.

## 3. Evidence

Open the trace (`npx playwright show-trace <path>`) and check the failing step:

- **Real break:** the page shows the wrong state at the failing step (for example, the button is visible but disabled, or an error message is shown). The state is stable across the last few actions, not just a moment.
- **Test looked too early:** the page was still loading, the element appeared a moment later, or the assertion ran before the action took effect. Check the network and console tabs for requests still in progress.
- **Test confused:** the locator matched a different element, or the test ran with state left by another test (cart contents, login state).

Also check the screenshot at the failing step. Compare it with what the test expected.

## 4. Classification

State one of these, in capitals, on its own line:

- `REAL BUG`
- `FLAKY TEST`

Give one sentence of reasoning that cites the evidence from steps 1 to 3.

If the evidence is still unclear after the re-runs, say so, and state what would settle it. Do not guess a classification.

## 5. Recommendation

- **REAL BUG:** write the report with the `bug-reporting` skill (`skills/bug-reporting.md`). Include the trace path, the screenshot, and the number of runs that failed.
- **FLAKY TEST:** do not file a bug. Name the specific fix and where it goes:
  - A fragile locator: replace it with `getByRole` or `getByLabel` (see `skills/test-authoring.md`).
  - A fixed sleep or manual wait: remove it and use a web-first assertion that waits for the outcome.
  - Shared state or isolation: give the test its own setup or a fixture that resets the state.
  - A slow element: assert the outcome with `expect(...).toBeVisible()` instead of a fixed timeout, and only raise the timeout with a stated reason.

## Output

Produce, in order:

1. Consistency: the runs, and the pass/fail counts.
2. Cause: app behaviour or test problem.
3. Evidence: what the trace and screenshot show.
4. Classification: `REAL BUG` or `FLAKY TEST`, with one sentence of reasoning.
5. Recommendation: the next action, as above.

Keep each item to a few lines.
