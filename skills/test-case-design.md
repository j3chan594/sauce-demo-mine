# Skill: test-case-design

Use this skill when asked to design test cases for a feature of the Sauce Demo store (https://sauce-demo.myshopify.com/). Input: the feature name and the relevant section(s) of `exploration-notes.md`. Output: a test matrix in the format below.

## Inputs

1. Read the feature's section in `exploration-notes.md` (for example `## Login`, `## Cart`, `## Checkout`, or the "Missing flows" subsections).
2. Use only behaviour recorded in those notes. Do not invent UI text, validation rules, or limits that the notes do not show. If a rule is unknown, write the case as "to verify" and say what must be observed.
3. Do not put credentials, card numbers beyond the published test values, or personal details in the output. Use placeholders such as `<valid-email>` and `<password>`.

## Required categories

Every feature gets cases in all three categories. A feature with no cases in one category is incomplete.

- **Positive**: the feature works as intended with valid input.
- **Negative**: invalid input is rejected. Cover empty fields, wrong values, and bad formats.
- **Edge**: boundaries. Cover min and max, zero, just below the minimum, past dates, and maximum length. Include only the boundaries that apply to the feature.

## Case format

Every case uses the same fields, in this order:

```
ID: <FEATURE>-<CAT>-<NN>      e.g. CART-EDGE-02
Title: <behaviour statement>
Preconditions: <state before the steps, e.g. "Logged out; cart has one item">
Steps:
  1. ...
  2. ...
Expected result: <what the user sees or the state that results>
Source: <exploration-notes.md section and surprise/flow number>
```

- **ID**: feature code, category, and a two-digit number, for example `LOGIN-NEG-01`.
- **Title**: describe the behaviour, not the action. Good: "Login rejects empty password". Bad: "Test login with empty password".
- **Steps**: numbered, one action per step. Use the exact labels and link text from the notes.
- **Expected result**: observable. Name the message text, URL, or total when the notes record one.
- **Source**: the notes section this case comes from. This keeps cases tied to the real app.

## Known bugs

If the notes record a surprise or a bug (for example a "Surprises" entry where behaviour did not match expectation), flag it. Do not write the case to match the buggy behaviour. Mark it as a planned regression case:

```
Status: PLANNED REGRESSION (known bug: <surprise number and short name>)
Expected result: <the correct behaviour, as the feature should work>
```

If the notes say behaviour is unconfirmed (for example "needs a headed browser check"), mark the case `Status: TO VERIFY` and state what must be observed.

## Output

- Group cases by category (Positive, Negative, Edge), then by ID.
- Start with a one-line summary: feature name, count per category, and count of planned regressions and to-verify cases.
- Do not write test code or test files unless the user asks for them in a separate request.
