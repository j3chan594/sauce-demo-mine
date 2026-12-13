# Test cases: Sauce Demo

Source of truth: `exploration-notes.md`. Format and rules: `skills/test-case-design.md`.

Placeholders: `<valid-email>`, `<password>`, `<wrong-password>`, `<valid-discount-code>`. Real values come from the environment, never from this file.

Run notes:
- Login cases that submit credentials need the login puzzle solved by a person, or a site with the bot check off.
- Checkout POS cases create a real test order on the demo store. Run them only with approval.
- Sign-up submit and Forgot password submit send real requests. Run them only with approval.

Status key: `PLANNED REGRESSION` = a known bug from the notes; the expected result is the correct behaviour. `TO VERIFY` = the notes do not record the rule; observe it first.

---

## Login

Summary: 4 positive, 9 negative, 6 edge. Planned regressions: 6. To verify: 7.

### Positive

#### LOGIN-POS-01 Login page shows email, password and Sign In controls
- Preconditions: logged out.
- Steps: 1. Open `/account/login`.
- Expected result: "Email Address" and "Password" fields and a "Sign In" button are visible. Page title is "Account – Sauce Demo".
- Source: Login, Flows 1; Selectors table.

#### LOGIN-POS-02 Valid credentials move the user to the account page
- Preconditions: logged out; valid `<valid-email>` and `<password>` in the environment; puzzle solved by a person.
- Steps: 1. Open `/account/login`. 2. Enter `<valid-email>` in "Email Address". 3. Enter `<password>` in "Password". 4. Click "Sign In".
- Expected result: URL is `/account`. Page shows "Account Details and Order History". Header shows "Log Out".
- Source: Login, Flows 5–6.

#### LOGIN-POS-03 Log Out returns the user to the home page
- Preconditions: logged in (see LOGIN-POS-02).
- Steps: 1. Click "Log Out" in the header.
- Expected result: the home page loads. Header shows "Log In" again.
- Source: Login, Flows 8.

#### LOGIN-POS-04 Account panel shows the phone field with a value — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Login surprise 8, "Tel:" blank)
- Preconditions: logged in with an account that has a phone number on file.
- Steps: 1. Open `/account`. 2. Read the "Your Account" panel.
- Expected result: the "Tel:" value shows the account's phone number, or the field is hidden.
- Source: Login, Surprises 8.

### Negative

#### LOGIN-NEG-01 Login with both fields empty keeps the user on the login page — TO VERIFY
- Status: TO VERIFY (Login surprise 6: no visible message seen in a headless screenshot)
- Preconditions: logged out.
- Steps: 1. Open `/account/login`. 2. Leave both fields empty. 3. Click "Sign In".
- Expected result: URL stays `/account/login`. A "required" message appears on each empty field. Confirm the message in a headed browser.
- Source: Login, Surprises 6.

#### LOGIN-NEG-02 Login rejects an email without "@" and does not submit
- Preconditions: logged out.
- Steps: 1. Enter `standard_user` in "Email Address". 2. Enter any value in "Password". 3. Click "Sign In".
- Expected result: the browser shows "Please include an '@' in the email address." No request is sent; URL stays `/account/login`.
- Source: Login, Surprises 1.

#### LOGIN-NEG-03 Login shows "Incorrect email or password." for a wrong password
- Preconditions: logged out; `<valid-email>` in the environment; puzzle solved by a person.
- Steps: 1. Enter `<valid-email>` in "Email Address". 2. Enter `<wrong-password>` in "Password". 3. Click "Sign In".
- Expected result: "Incorrect email or password." appears above the form. URL stays `/account/login`.
- Source: Login, Flows 7.

#### LOGIN-NEG-04 Wrong password clears the password field
- Preconditions: as LOGIN-NEG-03.
- Steps: 1. Run LOGIN-NEG-03.
- Expected result: "Password" field is empty after the error.
- Source: Login, Surprises 5 (password clear noted as expected).

#### LOGIN-NEG-05 Wrong password keeps the email filled in — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Login surprise 5, email cleared)
- Preconditions: as LOGIN-NEG-03.
- Steps: 1. Run LOGIN-NEG-03.
- Expected result: "Email Address" still shows `<valid-email>`.
- Source: Login, Surprises 5.

#### LOGIN-NEG-06 Login with a valid email and an empty password — TO VERIFY
- Status: TO VERIFY (the notes do not record password-required behaviour)
- Preconditions: logged out.
- Steps: 1. Enter `<valid-email>` in "Email Address". 2. Leave "Password" empty. 3. Click "Sign In".
- Expected result: observe whether a required message appears, or whether the form submits. Record the result.
- Source: Login, Flows 2–4 (no empty-password case recorded).

#### LOGIN-NEG-07 Password with leading or trailing spaces is rejected — TO VERIFY
- Status: TO VERIFY (no whitespace rule recorded)
- Preconditions: logged out.
- Steps: 1. Enter `<valid-email>` in "Email Address". 2. Enter `<password>` with a space before and after it in "Password". 3. Click "Sign In".
- Expected result: observe whether the password is trimmed, or rejected. Record the result.
- Source: Login, Flows 3 (no rule recorded).

#### LOGIN-NEG-08 Email with a space inside is blocked by the browser — TO VERIFY
- Status: TO VERIFY (the notes record only the missing "@" rule)
- Preconditions: logged out.
- Steps: 1. Enter `user name@example.com` in "Email Address". 2. Enter any value in "Password". 3. Click "Sign In".
- Expected result: observe whether the browser blocks the submit. If it does, no request is sent and the URL stays `/account/login`.
- Source: Login, Flows 2 (format rule).

#### LOGIN-NEG-09 Email in upper case signs in to the same account — TO VERIFY
- Status: TO VERIFY (not recorded)
- Preconditions: logged out; `<valid-email>` and `<password>`; puzzle solved by a person.
- Steps: 1. Enter `<valid-email>` in upper case in "Email Address". 2. Enter `<password>`. 3. Click "Sign In".
- Expected result: observe whether the same account signs in. Record the result.
- Source: Login, Flows 5–6 (no case rule recorded).

### Edge

#### LOGIN-EDGE-01 Email with "@" but no domain is rejected — TO VERIFY
- Status: TO VERIFY (the notes do not record this input)
- Preconditions: logged out.
- Steps: 1. Enter `user@` in "Email Address". 2. Enter any value in "Password". 3. Click "Sign In".
- Expected result: observe whether the browser blocks the submit. Record the message.
- Source: Login, Flows 2 (format rule only).

#### LOGIN-EDGE-02 Valid login shows no bot challenge — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Login surprise 2, puzzle on normal login)
- Preconditions: logged out; valid credentials in the environment.
- Steps: 1. Run LOGIN-POS-02 steps 1–4 without solving any puzzle.
- Expected result: login completes with no challenge. URL is `/account`.
- Source: Login, Surprises 2.

#### LOGIN-EDGE-03 Puzzle alert is not shown before any attempt — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Login surprise 3, "Please try again" before any attempt)
- Preconditions: logged out.
- Steps: 1. Open `/account/login`. 2. Enter `<valid-email>` and any password. 3. Click "Sign In". 4. Look at the puzzle as it first appears.
- Expected result: no "Please try again" alert is shown before the user acts on the puzzle.
- Source: Login, Surprises 3.

#### LOGIN-EDGE-04 Login page loads with no console errors — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Login surprise 7, console errors on load)
- Preconditions: logged out.
- Steps: 1. Open `/account/login` with console capture on.
- Expected result: no "Provider's accounts list is empty." error on load.
- Source: Login, Surprises 7.

#### LOGIN-EDGE-05 Password field has an autocomplete attribute — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Login surprise 9, minor)
- Preconditions: logged out.
- Steps: 1. Open `/account/login`. 2. Inspect the "Password" input.
- Expected result: the input has `autocomplete="current-password"`.
- Source: Login, Surprises 9.

#### LOGIN-EDGE-06 Very long password is rejected with a message, or accepted — TO VERIFY
- Status: TO VERIFY (no maximum recorded)
- Preconditions: logged out.
- Steps: 1. Enter `<valid-email>` in "Email Address". 2. Enter a 256-character password. 3. Click "Sign In".
- Expected result: observe whether a length message appears, or the form submits. Record the result.
- Source: Login, Flows 3 (no maximum recorded).

---

## Catalog

Summary: 4 positive, 3 negative, 5 edge. Planned regressions: 4. To verify: 2.

### Positive

#### CAT-POS-01 Catalog lists products with a name and price on each card
- Preconditions: logged out.
- Steps: 1. Open `/collections/all`. 2. Read each card.
- Expected result: each card shows a name and a price. Sold-out cards show a "Sold Out" label.
- Source: Catalog, Flows 1–2.

#### CAT-POS-02 Product page shows name, price, Size, Color and Add to Cart
- Preconditions: logged out.
- Steps: 1. Open `/collections/all`. 2. Click "Black heels".
- Expected result: page title is "<Product> – Sauce Demo". Shows the price, "Size" dropdown (default S), "Color" dropdown (default Red), and "Add to Cart".
- Source: Catalog, Flows 3.

#### CAT-POS-03 Catalog prices match the home page
- Preconditions: logged out.
- Steps: 1. Note the prices for "Grey jacket", "Noir jacket" and "Striped top" on the home page. 2. Open `/collections/all` and read the same three cards.
- Expected result: £55.00, £60.00 and £50.00 on both pages.
- Source: Catalog, Flows 6.

#### CAT-POS-04 Product page opens with default Size S and Color Red
- Preconditions: logged out.
- Steps: 1. Open the "Black heels" product page.
- Expected result: "Size" shows S and "Color" shows Red by default.
- Source: Catalog, Flows 3.

### Negative

#### CAT-NEG-01 Unknown product URL does not show a product — TO VERIFY
- Status: TO VERIFY (the notes do not record an unknown-product page)
- Preconditions: logged out.
- Steps: 1. Open `/products/<unknown-handle>`.
- Expected result: observe the response: not-found page, or redirect. Record it.
- Source: Catalog, Flows 3 (URL pattern only).

#### CAT-NEG-02 Sold-out product cannot be added to the cart
- Preconditions: logged out.
- Steps: 1. Open the "Brown Shades" product page. 2. Look at the purchase button.
- Expected result: the button reads "SOLD OUT" and is disabled. No item is added.
- Source: Catalog, Flows 4.

#### CAT-NEG-03 Add to Cart without a chosen option is blocked — TO VERIFY
- Status: TO VERIFY (default options are recorded; no blocking rule is)
- Preconditions: logged out.
- Steps: 1. Open the "Black heels" product page. 2. Clear the "Size" option if the site allows a blank value. 3. Click "Add to Cart".
- Expected result: observe whether the item is added. Record the result.
- Source: Catalog, Flows 3.

### Edge

#### CAT-EDGE-01 Prices at the ends of the recorded range display in the same format
- Preconditions: logged out.
- Steps: 1. Read the price on "Black heels" (£45.00). 2. Read the price on "Noir jacket" (£60.00).
- Expected result: both prices show as "£" then two decimal places.
- Source: Catalog, Flows 3 and 6 (lowest and highest prices recorded in the notes).

#### CAT-EDGE-02 Black heels photo matches its title — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Catalog surprise 1, jeans photo)
- Preconditions: logged out.
- Steps: 1. Open the "Black heels" product page.
- Expected result: the main photo shows heels, matching the title.
- Source: Catalog, Surprises 1.

#### CAT-EDGE-03 Product description is real text, not placeholder — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Catalog surprise 2, placeholder text)
- Preconditions: logged out.
- Steps: 1. Open any product page. 2. Read the description.
- Expected result: a product-specific description. No "This area is populated by the product description" text.
- Source: Catalog, Surprises 2.

#### CAT-EDGE-04 Product image has descriptive alt text — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Catalog surprise 3, minor)
- Preconditions: logged out.
- Steps: 1. Open any product page. 2. Inspect the main product image.
- Expected result: `alt` names the product, not "Product Image".
- Source: Catalog, Surprises 3.

#### CAT-EDGE-05 Navbar "Catalog" link points to the catalog on every page — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Catalog surprise 4, minor)
- Preconditions: logged out.
- Steps: 1. Open `/collections/all`. 2. Inspect the navbar "Catalog" link.
- Expected result: the link has `href="/collections/all"`, as on other pages.
- Source: Catalog, Surprises 4.

---

## Cart

Summary: 5 positive, 4 negative, 6 edge. Planned regressions: 3. To verify: 7.

### Positive

#### CART-POS-01 Add to Cart updates the header count to My Cart (1)
- Preconditions: logged out; cart empty.
- Steps: 1. Open an in-stock product (e.g. "Black heels"). 2. Choose Size and Color. 3. Click "Add to Cart".
- Expected result: header shows "My Cart (1)".
- Source: Cart, Flows 1.

#### CART-POS-02 Quantity 2 updates the line total and cart total to £90.00
- Preconditions: cart holds "Black heels" at £45.00 (quantity 1).
- Steps: 1. Open `/cart`. 2. Set quantity to `2`. 3. Click "Update".
- Expected result: line total £90.00. Cart total £90.00. Header shows "My Cart (2)".
- Source: Cart, Flows 3.

#### CART-POS-03 "Check Out" on the cart page opens checkout
- Preconditions: cart holds one item.
- Steps: 1. Open `/cart`. 2. Click "Check Out".
- Expected result: URL moves to `/checkouts/cn/...`.
- Source: Cart, Flows 7.

#### CART-POS-04 Remove link deletes the line item — TO VERIFY
- Status: TO VERIFY (the "x" link is recorded; its behaviour is not)
- Preconditions: cart holds one item.
- Steps: 1. Open `/cart`. 2. Click the "x" link on the item row.
- Expected result: the line is removed. Header shows "My Cart (0)". Record any message.
- Source: Cart, Selectors (remove link).

#### CART-POS-05 Quantity 0 shows the empty-cart message
- Preconditions: cart holds one item.
- Steps: 1. Open `/cart`. 2. Set quantity to `0`. 3. Click "Update".
- Expected result: the page shows "It appears that your cart is currently empty!" This is observed behaviour. The item is removed with no removal-specific message, which is flagged in CART-EDGE-01.
- Source: Cart, Flows 4.

### Negative

#### CART-NEG-01 Non-numeric quantity is rejected — TO VERIFY
- Status: TO VERIFY (the notes do not record a non-numeric input)
- Preconditions: cart holds one item.
- Steps: 1. Open `/cart`. 2. Set quantity to `abc`. 3. Click "Update".
- Expected result: observe whether the field is blocked, or a message appears. Record the result.
- Source: Cart, Flows 3 (quantity rule only).

#### CART-NEG-02 Discount entry is available on the cart page — TO VERIFY
- Status: TO VERIFY (the notes record no discount field on the cart; the exploration brief expected one)
- Preconditions: cart holds one item.
- Steps: 1. Open `/cart`. 2. Look for a discount field.
- Expected result: observe. Record whether discounts belong on the cart or only at checkout.
- Source: Cart, Flows 6; Surprises 3.

#### CART-NEG-03 Decimal quantity such as 1.5 is rejected — TO VERIFY
- Status: TO VERIFY (not recorded)
- Preconditions: cart holds one item.
- Steps: 1. Open `/cart`. 2. Set quantity to `1.5`. 3. Click "Update".
- Expected result: observe whether the value is rejected, rounded, or accepted. Record the result.
- Source: Cart, Flows 3 (quantity rule only).

#### CART-NEG-04 Checkout cannot start from an empty cart — TO VERIFY
- Status: TO VERIFY (not recorded)
- Preconditions: cart is empty (see CART-EDGE-01 or CART-POS-05).
- Steps: 1. Open `/cart`. 2. Click "Check Out".
- Expected result: observe whether checkout opens. Record the result.
- Source: Cart, Flows 4 and 7 (no empty-cart checkout recorded).

### Edge

#### CART-EDGE-01 Quantity 0 is not silently removing the item — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Cart surprise 1. The item is removed with no removal message; only the generic empty-cart message appears.)
- Preconditions: cart holds one item.
- Steps: 1. Open `/cart`. 2. Set quantity to `0`. 3. Click "Update".
- Expected result: a confirmation message appears, or quantity is clamped to 1. The item is not removed silently.
- Source: Cart, Surprises 1.

#### CART-EDGE-02 Quantity -1 is rejected or shown as an error — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Cart surprise 2. From quantity 2, `-1` leaves the quantity at 2 with no message.)
- Preconditions: cart holds one item at quantity 2.
- Steps: 1. Open `/cart`. 2. Set quantity to `-1`. 3. Click "Update".
- Expected result: an error or message appears. The quantity does not change silently.
- Source: Cart, Surprises 2.

#### CART-EDGE-03 Quantity 1 is the lowest valid quantity: line total £45.00
- Preconditions: cart holds "Black heels" at quantity 2.
- Steps: 1. Open `/cart`. 2. Set quantity to `1`. 3. Click "Update".
- Expected result: line total £45.00. Cart total £45.00. Header shows "My Cart (1)".
- Source: Cart, Flows 5.

#### CART-EDGE-04 Maximum quantity — TO VERIFY
- Status: TO VERIFY (the notes record no maximum)
- Preconditions: cart holds one item.
- Steps: 1. Open `/cart`. 2. Set quantity to a large value, e.g. `999`. 3. Click "Update".
- Expected result: observe whether a maximum applies, or a message appears. Record the result.
- Source: Cart, Flows 3 (no limit recorded).

#### CART-EDGE-05 Header "Check Out" link on the cart page has a real href — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Cart surprise 4, minor)
- Preconditions: logged out.
- Steps: 1. Open `/cart`. 2. Inspect the header "Check Out" link.
- Expected result: `href` is `/cart` or `/checkout`, not empty.
- Source: Cart, Surprises 4.

#### CART-EDGE-06 Quantity change survives a page reload — TO VERIFY
- Status: TO VERIFY (not recorded)
- Preconditions: cart holds one item.
- Steps: 1. Set quantity to `2`. 2. Click "Update". 3. Reload `/cart`.
- Expected result: quantity still shows `2`, and the line total is £90.00.
- Source: Cart, Flows 3 (no reload check recorded).

---

## Checkout

Summary: 5 positive, 13 negative, 10 edge. Planned regressions: 8. To verify: 12.

### Positive

#### CHK-POS-01 Check Out from the cart opens checkout with the store logo and no navbar
- Preconditions: cart holds one item.
- Steps: 1. Open `/cart`. 2. Click "Check Out".
- Expected result: URL is `/checkouts/cn/...`. Title contains "Checkout". Logo and cart icon are shown.
- Source: Checkout, Flows 1.

#### CHK-POS-02 Netherlands address gets International Shipping £20.00 and total £65.00
- Preconditions: cart holds "Black heels" at £45.00 (quantity 1).
- Steps: 1. Enter `<valid-email>` in "Email". 2. Enter `<last-name>` in "Last name". 3. Enter `<address>` in "Address". 4. Enter `<postal-code>` in "Postal code". 5. Enter `<city>` in "City". 6. Keep Country as Netherlands.
- Expected result: "International Shipping £20.00" is selected automatically. Total is £65.00.
- Source: Checkout, Flows 2–3.

#### CHK-POS-03 Valid card completes the order and shows the confirmation page
- Status: runs create a real test order; run only with approval
- Preconditions: CHK-POS-02 completed; card `1`, a future expiry date, and any 3-digit CVV.
- Steps: 1. Enter card `1` in "Card number". 2. Enter a future expiry in "Expiration date (MM / YY)". 3. Enter a 3-digit CVV in "Security code". 4. Enter a name in "Name on card". 5. Click "Pay now £65.00".
- Expected result: URL moves to `/checkouts/cn/.../thank-you`. Title is "Thank you for your purchase! - Sauce Demo - Checkout". Page shows "Thank you!", "Confirmation #", and "Your order is confirmed".
- Source: Checkout, Flows 5, 7.

#### CHK-POS-04 Confirmation page shows the card as •••• 1
- Preconditions: CHK-POS-03 completed.
- Steps: 1. Read the payment section on the confirmation page.
- Expected result: card shows "•••• 1".
- Source: Checkout, Flows 7.

#### CHK-POS-05 A valid discount code reduces the total — TO VERIFY
- Status: TO VERIFY (no valid code is recorded in the notes)
- Preconditions: CHK-POS-02 completed; `<valid-discount-code>` in the environment.
- Steps: 1. Enter `<valid-discount-code>` in "Discount code". 2. Click "Apply".
- Expected result: the discount appears and the total drops. Record the new total.
- Source: Checkout, Flows 4.

### Negative

#### CHK-NEG-01 Invalid discount code shows "Enter a valid discount code" and total is unchanged
- Preconditions: CHK-POS-02 completed.
- Steps: 1. Enter `INVALID123` in "Discount code". 2. Click "Apply".
- Expected result: "Enter a valid discount code" appears in red. Total stays £65.00.
- Source: Checkout, Flows 4.

#### CHK-NEG-02 Expiry in the past shows "Enter a valid expiration date."
- Preconditions: CHK-POS-02 completed.
- Steps: 1. Enter card `1` in "Card number". 2. Enter a past expiry date (e.g. `01 / 20`) in "Expiration date (MM / YY)". 3. Enter a 3-digit CVV. 4. Click "Pay now £65.00".
- Expected result: "Enter a valid expiration date." appears. No order is placed.
- Source: Checkout, Flows 6.

#### CHK-NEG-03 One-digit CVV shows "Enter the CVV or security code on your card."
- Preconditions: CHK-POS-02 completed.
- Steps: 1. Enter card `1` in "Card number". 2. Enter a future expiry. 3. Enter `1` in "Security code". 4. Click "Pay now £65.00".
- Expected result: "Enter the CVV or security code on your card" appears. No order is placed.
- Source: Checkout, Flows 6.

#### CHK-NEG-04 Invalid card number is rejected before submit — TO VERIFY
- Status: TO VERIFY (Checkout surprise 1: invalid numbers untested)
- Preconditions: CHK-POS-02 completed.
- Steps: 1. Enter `1234` in "Card number". 2. Move focus out of the field.
- Expected result: observe whether a card-number error appears before submit. Record the result.
- Source: Checkout, Surprises 1.

#### CHK-NEG-05 Card number `1` gives an error before submit — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Checkout surprise 1, no format check)
- Preconditions: CHK-POS-02 completed.
- Steps: 1. Enter `1` in "Card number". 2. Move focus out of the field.
- Expected result: a card-number format error appears before submit (the notes expect a format check on the card number).
- Source: Checkout, Surprises 1.

#### CHK-NEG-06 Declined test card `2` shows a decline message — TO VERIFY
- Status: TO VERIFY (test value `2` is published; its message is not recorded)
- Preconditions: CHK-POS-02 completed; future expiry; 3-digit CVV.
- Steps: 1. Enter card `2` in "Card number". 2. Click "Pay now £65.00".
- Expected result: observe the decline message. Record the wording. No order is placed.
- Source: Checkout, Flows 5.

#### CHK-NEG-07 Submitting with required fields empty shows messages — TO VERIFY
- Status: TO VERIFY (the notes record no empty-field behaviour on checkout)
- Preconditions: cart holds one item; checkout open with no fields filled.
- Steps: 1. Click "Pay now £65.00" without filling anything.
- Expected result: observe the messages shown for each required field. Record the result.
- Source: Checkout, Flows 2 (fields listed; no empty case recorded).

#### CHK-NEG-08 CVV with letters is rejected — TO VERIFY
- Status: TO VERIFY (only digit-count CVV errors are recorded)
- Preconditions: CHK-POS-02 completed.
- Steps: 1. Enter card `1`. 2. Enter a future expiry. 3. Enter `ab1` in "Security code". 4. Click "Pay now £65.00".
- Expected result: "Enter the CVV or security code on your card" appears. No order is placed.
- Source: Checkout, Flows 6 (letters not recorded).

#### CHK-NEG-09 Expiry month above 12 is rejected — TO VERIFY
- Status: TO VERIFY (only past dates are recorded)
- Preconditions: CHK-POS-02 completed.
- Steps: 1. Enter card `1`. 2. Enter `13 / 30` in "Expiration date (MM / YY)". 3. Enter a 3-digit CVV. 4. Click "Pay now £65.00".
- Expected result: "Enter a valid expiration date." appears. No order is placed.
- Source: Checkout, Flows 6 (invalid month not recorded).

#### CHK-NEG-10 Card number with letters is rejected before submit — TO VERIFY
- Status: TO VERIFY (letters not recorded)
- Preconditions: CHK-POS-02 completed.
- Steps: 1. Enter `abcd` in "Card number". 2. Move focus out of the field.
- Expected result: observe whether a card-number error appears before submit. Record the result.
- Source: Checkout, Surprises 1.

#### CHK-NEG-11 Invalid postcode format is rejected — TO VERIFY
- Status: TO VERIFY (format rule not recorded)
- Preconditions: cart holds one item.
- Steps: 1. Enter `ABCDE` in "Postal code". 2. Move focus out of the field.
- Expected result: observe whether an error or suggestion appears. Record the result.
- Source: Checkout, Flows 2; Surprises 5.

#### CHK-NEG-12 Discount code is case-sensitive — TO VERIFY
- Status: TO VERIFY (no case rule recorded)
- Preconditions: CHK-POS-02 completed; `<valid-discount-code>` in the environment.
- Steps: 1. Enter `<valid-discount-code>` in lower case in "Discount code". 2. Click "Apply".
- Expected result: observe whether the discount applies. Record the result.
- Source: Checkout, Flows 4.

#### CHK-NEG-13 Checkout cannot be paid with an empty cart — TO VERIFY
- Status: TO VERIFY (not recorded)
- Preconditions: cart is empty (see CART-NEG-04).
- Steps: 1. Try to open checkout with no items in the cart.
- Expected result: observe whether payment is offered. Record the result.
- Source: Checkout, Flows 1 (no empty-cart case recorded).

### Edge

#### CHK-EDGE-01 CVV with exactly 3 digits is accepted
- Preconditions: CHK-POS-02 completed.
- Steps: 1. Enter card `1`, a future expiry, and `123` in "Security code". 2. Click "Pay now £65.00".
- Expected result: no CVV error appears. The order proceeds to the confirmation page.
- Source: Checkout, Flows 5–6 (any 3-digit CVV). Runs create a real order; run only with approval.

#### CHK-EDGE-02 Expiry in the current month — TO VERIFY
- Status: TO VERIFY (the notes record past and future dates only)
- Preconditions: CHK-POS-02 completed.
- Steps: 1. Enter card `1`. 2. Enter the current month and year in "Expiration date (MM / YY)". 3. Enter a 3-digit CVV. 4. Click "Pay now £65.00".
- Expected result: observe whether the current month is accepted. Record the result.
- Source: Checkout, Flows 6 (past and future dates only).

#### CHK-EDGE-03 Pay button returns to normal after a field error — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Checkout surprise 2, spinner stays)
- Preconditions: CHK-NEG-03 steps 1–4 completed.
- Steps: 1. Observe the "Pay now" button for 5 seconds after the error appears.
- Expected result: the button returns to its normal state. No spinner remains.
- Source: Checkout, Surprises 2.

#### CHK-EDGE-04 Payment stays available after a field error — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Checkout surprise 3, payment unavailable)
- Preconditions: CHK-NEG-03 steps 1–4 completed.
- Steps: 1. Retry "Pay now £65.00" with a corrected CVV.
- Expected result: the card fields remain shown. The payment area does not show "Credit and debit card payments aren't available right now."
- Source: Checkout, Surprises 3.

#### CHK-EDGE-05 Domestic address is not shown as International Shipping — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Checkout surprise 4)
- Preconditions: cart holds one item.
- Steps: 1. Complete CHK-POS-02 steps 1–5 with a Netherlands address.
- Expected result: a domestic shipping option is shown for a domestic address. "International Shipping" is not shown for that address.
- Source: Checkout, Surprises 4.

#### CHK-EDGE-06 Valid postcode `1011 AB` shows no suggestion — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Checkout surprise 5)
- Preconditions: cart holds one item.
- Steps: 1. Enter `1011 AB` in "Postal code". 2. Move focus out of the field.
- Expected result: no "Did you mean" suggestion appears for a valid postcode.
- Source: Checkout, Surprises 5.

#### CHK-EDGE-07 Discount error clears after the field changes — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Checkout surprise 6)
- Preconditions: CHK-NEG-01 completed.
- Steps: 1. Replace `INVALID123` with `<valid-discount-code>` in "Discount code". 2. Click "Apply" or any other action.
- Expected result: the red error and red outline clear once the field changes. No reload is needed.
- Source: Checkout, Surprises 6.

#### CHK-EDGE-08 Checkout gives a way back to the store — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Checkout surprise 7, no navbar)
- Preconditions: cart holds one item; checkout open.
- Steps: 1. Look for a navbar or a clear link back to the store.
- Expected result: a navbar, or a clear link back to the store, is shown.
- Source: Checkout, Surprises 7.

#### CHK-EDGE-09 Page titles use the same separator — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Checkout surprise 8, minor)
- Preconditions: logged out.
- Steps: 1. Read the title on `/collections/all`. 2. Read the title on checkout.
- Expected result: both titles use the same separator (en dash, as on other pages).
- Source: Checkout, Surprises 8.

#### CHK-EDGE-10 Shipping stays £20.00 when the quantity is 2 — TO VERIFY
- Status: TO VERIFY (the notes record shipping for one item only)
- Preconditions: cart holds "Black heels" at quantity 2 (£90.00).
- Steps: 1. Open checkout. 2. Complete the address fields with a Netherlands address.
- Expected result: observe the shipping amount and total. Record them. If shipping is flat, the total is £110.00.
- Source: Checkout, Flows 3 (single item only).

---

## Search

Summary: 2 positive, 4 negative, 3 edge. Planned regressions: 0. To verify: 6.

### Positive

#### SRCH-POS-01 Search for "jacket" shows 2 results and states the count in the title
- Preconditions: logged out.
- Steps: 1. Open `/search?q=jacket` (or type "jacket" in the header search box).
- Expected result: title is "Search: 2 results found for "jacket" – Sauce Demo". Two results are shown.
- Source: Search (detailed), Flows 1.

#### SRCH-POS-02 Header search box returns the same results as the search page — TO VERIFY
- Status: TO VERIFY (the header box was not typed into in exploration)
- Preconditions: logged out.
- Steps: 1. Type `jacket` in the header search box. 2. Press Enter or click "Submit".
- Expected result: the search page shows 2 results for "jacket".
- Source: Search (detailed), Flows 4.

### Negative

#### SRCH-NEG-01 Search with no match shows "No results found"
- Preconditions: logged out.
- Steps: 1. Open `/search?q=zzqxnotaproduct`.
- Expected result: title is "Search: 0 results found for "zzqxnotaproduct" – Sauce Demo". Body reads "No results found for zzqxnotaproduct".
- Source: Search (detailed), Flows 2.

#### SRCH-NEG-02 Empty search shows "No search performed"
- Preconditions: logged out.
- Steps: 1. Open `/search?q=`.
- Expected result: title is "Search – Sauce Demo". Body reads "No search performed. If you are looking for something, please try our homepage."
- Source: Search (detailed), Flows 3.

#### SRCH-NEG-03 Whitespace-only query is handled — TO VERIFY
- Status: TO VERIFY (no whitespace case recorded)
- Steps: 1. Type three spaces in the header search box. 2. Submit.
- Expected result: observe whether the empty-search message appears. Record the result.
- Source: Search (detailed), Flows 3.

#### SRCH-NEG-04 Query text is shown as text, not as markup — TO VERIFY
- Status: TO VERIFY (no markup case recorded)
- Steps: 1. Search for `<b>x</b>` typed literally.
- Expected result: the no-results message shows the text as typed, with no bold rendering. Record the result.
- Source: Search (detailed), Flows 2.

### Edge

#### SRCH-EDGE-01 Single-character query returns results or the no-results message — TO VERIFY
- Status: TO VERIFY (the notes record no minimum query length)
- Steps: 1. Search for `a`.
- Expected result: observe the response. Record whether results or the no-results message appear.
- Source: Search (detailed), Flows 1–2 (no minimum recorded).

#### SRCH-EDGE-02 Long query returns the no-results message — TO VERIFY
- Status: TO VERIFY (the notes record no maximum query length)
- Steps: 1. Search for a 200-character string of letters.
- Expected result: observe the response. Record the message.
- Source: Search (detailed), Flows 2 (no maximum recorded).

#### SRCH-EDGE-03 Search is case-insensitive — TO VERIFY
- Status: TO VERIFY (the notes record only lower-case queries)
- Steps: 1. Search for `JACKET`.
- Expected result: observe whether the same 2 results appear. Record the result.
- Source: Search (detailed), Flows 1 (lower case only).

---

## Sign up

Summary: 2 positive, 5 negative, 4 edge. Planned regressions: 1. To verify: 9.

### Positive

#### SIGNUP-POS-01 Create Account page shows four fields and a Create button
- Preconditions: logged out.
- Steps: 1. Open `/account/register`.
- Expected result: title is "Create Account – Sauce Demo". Fields for First Name, Last Name, Email Address and Password are shown, with a "Create" button.
- Source: Sign up (detailed), Flows 1–2.

#### SIGNUP-POS-02 Valid details create an account and show a success message — TO VERIFY
- Status: TO VERIFY (not submitted in exploration; creates a real account, run only with approval)
- Preconditions: a new `<valid-email>` not already registered; `<password>`.
- Steps: 1. Enter first name, last name, `<valid-email>` and `<password>`. 2. Click "Create".
- Expected result: observe the outcome. Record the success message or redirect.
- Source: Sign up (detailed), Flows 5 (not yet run).

### Negative

#### SIGNUP-NEG-01 Empty submit shows "required" messages — TO VERIFY
- Status: TO VERIFY (Sign up surprise 1: no visible message in a headless screenshot)
- Preconditions: logged out; all fields empty.
- Steps: 1. Click "Create".
- Expected result: "required" messages appear on each empty field. Confirm in a headed browser.
- Source: Sign up (detailed), Surprises 1.

#### SIGNUP-NEG-02 Each field has an accessible name — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Sign up surprise 2, unnamed fields)
- Preconditions: logged out.
- Steps: 1. Open `/account/register`. 2. Check each textbox's accessible name.
- Expected result: each of First Name, Last Name, Email Address and Password is linked to its label.
- Source: Sign up (detailed), Surprises 2.

#### SIGNUP-NEG-03 Invalid email format is rejected — TO VERIFY
- Status: TO VERIFY (the notes record no email format rule for sign-up)
- Preconditions: logged out.
- Steps: 1. Enter `standard_user` in "Email Address". 2. Fill other fields. 3. Click "Create".
- Expected result: observe whether the browser blocks the submit. Record the message.
- Source: Sign up (detailed), Flows 2 (format rule from login).

#### SIGNUP-NEG-04 Email containing a space is blocked — TO VERIFY
- Status: TO VERIFY (only the login format rule is recorded)
- Steps: 1. Enter `user name@example.com` in "Email Address". 2. Fill other fields. 3. Click "Create".
- Expected result: observe whether the browser blocks the submit. Record the message.
- Source: Sign up (detailed), Flows 2 (format rule from login).

#### SIGNUP-NEG-05 Name with digits is rejected — TO VERIFY
- Status: TO VERIFY (no name rule recorded)
- Steps: 1. Enter `Jo3` in "First Name". 2. Fill other fields. 3. Click "Create".
- Expected result: observe whether a validation message appears. Record the result.
- Source: Sign up (detailed), Flows 2.

### Edge

#### SIGNUP-EDGE-01 Minimum password length — TO VERIFY
- Status: TO VERIFY (no password rule recorded)
- Steps: 1. Enter a one-character password. 2. Fill other fields with new values. 3. Click "Create" (do not submit with real data).
- Expected result: observe whether a length message appears. Record the minimum.
- Source: Sign up (detailed), Flows 2 (no rule recorded).

#### SIGNUP-EDGE-02 Empty submit shows no bot challenge — TO VERIFY
- Status: TO VERIFY (Sign up surprise 3: the bot badge loaded on an empty submit)
- Preconditions: logged out; all fields empty.
- Steps: 1. Click "Create". 2. Observe the bot check.
- Expected result: observe whether the bot check loads before any input. Record the result.
- Source: Sign up (detailed), Surprises 3.

#### SIGNUP-EDGE-03 Existing email is rejected — TO VERIFY
- Status: TO VERIFY (not recorded; run only with approval)
- Preconditions: an email already registered.
- Steps: 1. Enter that email with a new password. 2. Click "Create".
- Expected result: observe the message. Record whether the duplicate is rejected.
- Source: Sign up (detailed), Flows 5 (not yet run).

#### SIGNUP-EDGE-04 Maximum name length — TO VERIFY
- Status: TO VERIFY (no maximum recorded)
- Steps: 1. Enter a 256-character value in "First Name". 2. Click "Create" (do not submit with real data).
- Expected result: observe whether a length message appears. Record the maximum.
- Source: Sign up (detailed), Flows 2.

---

## Forgot your password

Summary: 2 positive, 3 negative, 3 edge. Planned regressions: 0. To verify: 7.

### Positive

#### FORGOT-POS-01 "Forgot your password?" opens a Reset Password form on the login page
- Preconditions: logged out.
- Steps: 1. Open `/account/login`. 2. Click "Forgot your password?".
- Expected result: a "Reset Password" heading and an Email field appear. Text reads "We will send you an email to reset your password." URL stays `/account/login`.
- Source: Forgot your password (detailed), Flows 1–3.

#### FORGOT-POS-02 Valid email submits a reset request — TO VERIFY
- Status: TO VERIFY (sends a real email; run only with approval)
- Preconditions: FORGOT-POS-01 completed; `<valid-email>`.
- Steps: 1. Enter `<valid-email>` in "Email". 2. Click "SUBMIT".
- Expected result: observe the confirmation message. Record the wording.
- Source: Forgot your password (detailed), Flows 4 (not yet run).

### Negative

#### FORGOT-NEG-01 Empty email submit shows a message — TO VERIFY
- Status: TO VERIFY (not recorded)
- Preconditions: FORGOT-POS-01 completed; Email empty.
- Steps: 1. Click "SUBMIT".
- Expected result: observe whether a "required" message appears. Record it.
- Source: Forgot your password (detailed), Flows 3.

#### FORGOT-NEG-02 Invalid email format is rejected — TO VERIFY
- Status: TO VERIFY (not recorded)
- Preconditions: FORGOT-POS-01 completed.
- Steps: 1. Enter `standard_user` in "Email". 2. Click "SUBMIT".
- Expected result: observe whether the browser blocks the submit. Record the message.
- Source: Forgot your password (detailed), Flows 3 (format rule from login).

#### FORGOT-NEG-03 Email with a space is blocked — TO VERIFY
- Status: TO VERIFY (only the login format rule is recorded)
- Preconditions: FORGOT-POS-01 completed.
- Steps: 1. Enter `user name@example.com` in "Email". 2. Click "SUBMIT".
- Expected result: observe whether the browser blocks the submit. Record the message.
- Source: Forgot your password (detailed), Flows 3 (format rule from login).

### Edge

#### FORGOT-EDGE-01 Cancel returns to the login form — TO VERIFY
- Status: TO VERIFY (the Cancel link has `href="#"`; behaviour not recorded)
- Preconditions: FORGOT-POS-01 completed.
- Steps: 1. Click "Cancel".
- Expected result: observe whether the login form returns. Record the result.
- Source: Forgot your password (detailed), Surprises 3.

#### FORGOT-EDGE-02 Unknown email gets the same response as a known email — TO VERIFY
- Status: TO VERIFY (not recorded; relevant to account enumeration)
- Preconditions: FORGOT-POS-01 completed; an email not registered.
- Steps: 1. Submit the unknown email.
- Expected result: observe the message. Compare it with FORGOT-POS-02. Record both.
- Source: Forgot your password (detailed), Flows 4 (not yet run).

#### FORGOT-EDGE-03 Repeated submit does not send duplicate emails — TO VERIFY
- Status: TO VERIFY (sends a real email; run only with approval)
- Preconditions: FORGOT-POS-01 completed; `<valid-email>`.
- Steps: 1. Submit `<valid-email>`. 2. Submit it again straight away.
- Expected result: observe whether a second email is sent, or a rate message appears. Record the result.
- Source: Forgot your password (detailed), Flows 4 (not yet run).

---

## Blog

Summary: 3 positive, 1 negative, 2 edge. Planned regressions: 1. To verify: 3.

### Positive

#### BLOG-POS-01 Blog page lists the post "First Post" dated 12 Mar
- Preconditions: logged out.
- Steps: 1. Open `/blogs/news`.
- Expected result: title is "News – Sauce Demo". One post "First Post" is shown, dated 12 Mar, posted by Shopify.
- Source: Blog (detailed), Flows 1–2.

#### BLOG-POS-02 Sidebar "Blog" link opens the blog
- Preconditions: logged out; on the home page.
- Steps: 1. Click "Blog" in the sidebar.
- Expected result: URL is `/blogs/news`.
- Source: Blog (detailed), Selectors.

#### BLOG-POS-03 Post title opens the full post page — TO VERIFY
- Status: TO VERIFY (the post page URL was not recorded)
- Steps: 1. Open `/blogs/news`. 2. Click "First Post".
- Expected result: observe the URL and page title. Record them.
- Source: Blog (detailed), Selectors (post link).

### Negative

#### BLOG-NEG-01 Unknown blog path does not show a post — TO VERIFY
- Status: TO VERIFY (not recorded)
- Preconditions: logged out.
- Steps: 1. Open `/blogs/<unknown-blog>`.
- Expected result: observe the response: not-found page or redirect. Record it.
- Source: Blog (detailed), Flows 1 (URL pattern only).

### Edge

#### BLOG-EDGE-01 Post body is store content, not Shopify template text — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Blog surprise 1, template text live)
- Preconditions: logged out.
- Steps: 1. Open `/blogs/news`. 2. Read the body of "First Post".
- Expected result: the body is store content. It does not include "How do I remove this post?" or instructions to log in to the admin area.
- Source: Blog (detailed), Surprises 1.

#### BLOG-EDGE-02 Blog with no posts shows an empty state — TO VERIFY
- Status: TO VERIFY (only one post exists; no empty state was seen)
- Preconditions: a blog with zero posts (store setting, if available).
- Steps: 1. Open `/blogs/news`.
- Expected result: observe the empty-state message. Record the wording.
- Source: Blog (detailed), Flows 2 (one post only).

---

## Wish list

Summary: 3 positive, 3 negative, 3 edge. Planned regressions: 1. To verify: 7.

### Positive

#### WISH-POS-01 Clicking "Wish list" shows a wish-list panel — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Wish list surprise 1, nothing visible)
- Preconditions: logged out; on the home page.
- Steps: 1. Click "Wish list" in the sidebar. 2. Look for a wish-list panel or page.
- Expected result: a wish-list panel or page is shown. Observed: only the URL changes to `/#sauce-show-wish-list` and the link greys out.
- Source: Wish list (detailed), Surprises 1.

#### WISH-POS-02 Wish list is available without logging in — TO VERIFY
- Status: TO VERIFY (the notes say the feature may need an account)
- Preconditions: logged out.
- Steps: 1. Click "Wish list" in the sidebar.
- Expected result: observe whether a list, or a sign-in prompt, appears. Record the result.
- Source: Wish list (detailed), Flows 3.

#### WISH-POS-03 Adding an item shows it in the wish list — TO VERIFY
- Status: TO VERIFY (no add control was seen; the panel did not open)
- Preconditions: logged in; wish-list panel shown (see WISH-POS-01).
- Steps: 1. Add a product to the wish list. 2. Open the wish list.
- Expected result: the product appears in the list.
- Source: Wish list (detailed), Flows 3 (no add control recorded).

### Negative

#### WISH-NEG-01 Empty wish list shows an empty state — TO VERIFY
- Status: TO VERIFY (no list was shown in exploration)
- Preconditions: logged in with no saved items.
- Steps: 1. Open the wish list.
- Expected result: observe the empty-state message. Record the wording.
- Source: Wish list (detailed), Flows 3.

#### WISH-NEG-02 Logged-out user gets a sign-in prompt — TO VERIFY
- Status: TO VERIFY (the notes say the feature may need an account)
- Preconditions: logged out.
- Steps: 1. Click "Wish list".
- Expected result: observe whether a sign-in prompt appears. Record the result.
- Source: Wish list (detailed), Flows 3.

#### WISH-NEG-03 Adding the same item twice does not duplicate it — TO VERIFY
- Status: TO VERIFY (no duplicate rule recorded)
- Preconditions: as WISH-POS-03; one item in the list.
- Steps: 1. Add the same product again.
- Expected result: the list still shows one entry. Record the result.
- Source: Wish list (detailed), Flows 3.

### Edge

#### WISH-EDGE-01 Clicking "Wish list" twice does not break the page — TO VERIFY
- Status: TO VERIFY (not tested)
- Preconditions: logged out; on the home page.
- Steps: 1. Click "Wish list". 2. Click "Wish list" again.
- Expected result: observe the page state after each click. Record any errors.
- Source: Wish list (detailed), Flows 2.

#### WISH-EDGE-02 Clicking "Wish list" does not reload the page
- Preconditions: logged out; on the home page.
- Steps: 1. Click "Wish list". 2. Check whether the page reloaded.
- Expected result: the URL changes only by its hash. The page does not reload.
- Source: Wish list (detailed), Flows 2 (observed in exploration).

#### WISH-EDGE-03 Wish list survives a page reload — TO VERIFY
- Status: TO VERIFY (no persistence recorded)
- Preconditions: as WISH-POS-03.
- Steps: 1. Reload the home page. 2. Open the wish list.
- Expected result: the item is still listed.
- Source: Wish list (detailed), Flows 3.

---

## Refer a friend

Summary: 2 positive, 3 negative, 3 edge. Planned regressions: 1. To verify: 6.

### Positive

#### REFER-POS-01 Clicking "Refer a friend" shows a referral form — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Refer a friend surprise 1, nothing visible)
- Preconditions: logged out; on the home page.
- Steps: 1. Click "Refer a friend" in the sidebar. 2. Look for a referral form or panel.
- Expected result: a referral form or panel is shown. Observed: only the URL changes to `/#sauce-show-refer-friend` and the link greys out.
- Source: Refer a friend (detailed), Surprises 1.

#### REFER-POS-02 Valid friend email sends a referral — TO VERIFY
- Status: TO VERIFY (no form was shown in exploration; sends a real email; run only with approval)
- Preconditions: REFER-POS-01 form shown; `<friend-email>`.
- Steps: 1. Enter `<friend-email>`. 2. Submit the form.
- Expected result: observe the confirmation message. Record the wording.
- Source: Refer a friend (detailed), Flows 3 (not yet shown).

### Negative

#### REFER-NEG-01 Empty friend email shows a message — TO VERIFY
- Status: TO VERIFY (no form was shown in exploration)
- Preconditions: REFER-POS-01 form shown.
- Steps: 1. Leave the friend email empty. 2. Submit.
- Expected result: observe whether a "required" message appears. Record it.
- Source: Refer a friend (detailed), Flows 3.

#### REFER-NEG-02 Invalid friend email is rejected — TO VERIFY
- Status: TO VERIFY (no form was shown in exploration)
- Preconditions: REFER-POS-01 form shown.
- Steps: 1. Enter `standard_user`. 2. Submit.
- Expected result: observe whether the browser blocks the submit. Record the message.
- Source: Refer a friend (detailed), Flows 3 (format rule from login).

#### REFER-NEG-03 A user cannot refer their own email address — TO VERIFY
- Status: TO VERIFY (no self-referral rule recorded)
- Preconditions: REFER-POS-01 form shown; `<valid-email>`.
- Steps: 1. Enter `<valid-email>` in the friend email field. 2. Submit.
- Expected result: observe whether the referral is rejected. Record the message.
- Source: Refer a friend (detailed), Flows 3.

### Edge

#### REFER-EDGE-01 Clicking "Refer a friend" twice does not break the page — TO VERIFY
- Status: TO VERIFY (not tested)
- Preconditions: logged out; on the home page.
- Steps: 1. Click "Refer a friend". 2. Click it again.
- Expected result: observe the page state after each click. Record any errors.
- Source: Refer a friend (detailed), Flows 2.

#### REFER-EDGE-02 Clicking "Refer a friend" does not reload the page
- Preconditions: logged out; on the home page.
- Steps: 1. Click "Refer a friend". 2. Check whether the page reloaded.
- Expected result: the URL changes only by its hash. The page does not reload.
- Source: Refer a friend (detailed), Flows 2 (observed in exploration).

#### REFER-EDGE-03 Referral form cannot be submitted twice — TO VERIFY
- Status: TO VERIFY (sends a real email; run only with approval)
- Preconditions: REFER-POS-01 form shown; `<friend-email>`.
- Steps: 1. Submit `<friend-email>`. 2. Submit again straight away.
- Expected result: observe whether a second referral is sent. Record the result.
- Source: Refer a friend (detailed), Flows 3 (not yet run).

---

## About Us

Summary: 2 positive, 1 negative, 1 edge. Planned regressions: 1. To verify: 1.

### Positive

#### ABOUT-POS-01 About Us page shows the demo description under its heading
- Preconditions: logged out.
- Steps: 1. Open `/pages/about-us`.
- Expected result: title is "About Us – Sauce Demo". Heading "About Us" is shown, followed by "This is a demo site created for Sauce…".
- Source: About Us (detailed), Flows 1–2.

#### ABOUT-POS-02 "About Us" links in the header and sidebar open the page
- Preconditions: logged out; on the home page.
- Steps: 1. Click "About Us" in the header. 2. Go back. 3. Click "About Us" in the sidebar.
- Expected result: URL is `/pages/about-us` after each click.
- Source: About Us (detailed), Selectors.

### Negative

#### ABOUT-NEG-01 Unknown page path does not show the About Us content — TO VERIFY
- Status: TO VERIFY (not recorded)
- Preconditions: logged out.
- Steps: 1. Open `/pages/<unknown-page>`.
- Expected result: observe the response: not-found page or redirect. Record it.
- Source: About Us (detailed), Flows 1 (URL pattern only).

### Edge

#### ABOUT-EDGE-01 Footer does not repeat the full About Us paragraph — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: About Us surprise 1, minor)
- Preconditions: logged out.
- Steps: 1. Open `/pages/about-us`. 2. Compare its paragraph with the footer "About Us" text.
- Expected result: the footer shows a short blurb, or none. The full paragraph is not repeated.
- Source: About Us (detailed), Surprises 1.

---

## Social links

Summary: 2 positive, 1 negative, 2 edge. Planned regressions: 2. To verify: 2.

### Positive

#### SOCIAL-POS-01 Sidebar shows five social icons: Facebook, Twitter, Instagram, Pinterest and RSS
- Preconditions: logged out; on the home page.
- Steps: 1. Look at the icons under the sidebar menu.
- Expected result: five icons are shown, in that order.
- Source: Social links (detailed), Flows 1.

#### SOCIAL-POS-02 RSS icon points to the blog feed — TO VERIFY
- Status: TO VERIFY (the feed content was not checked)
- Preconditions: logged out.
- Steps: 1. Read the link target of the RSS icon.
- Expected result: `href` is `/blogs/news.atom`. Open it, and record whether it returns a feed.
- Source: Social links (detailed), Flows 2.

### Negative

#### SOCIAL-NEG-01 External social links open a real page — TO VERIFY
- Status: TO VERIFY (external links were not followed; run only with approval)
- Preconditions: logged out.
- Steps: 1. Click each external icon in a new tab. 2. Record the page shown.
- Expected result: each link loads a page for the store. Record any that fail.
- Source: Social links (detailed), Flows 3 (not followed).

### Edge

#### SOCIAL-EDGE-01 Pinterest icon points to the store's own profile — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Social links surprise 1, third-party board)
- Preconditions: logged out.
- Steps: 1. Read the Pinterest link target.
- Expected result: the link points to the store's own Pinterest profile, not another user's board.
- Source: Social links (detailed), Surprises 1.

#### SOCIAL-EDGE-02 Instagram icon points to the store's own account — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Social links surprise 2, Shopify's account)
- Preconditions: logged out.
- Steps: 1. Read the Instagram link target.
- Expected result: the link points to the store's own Instagram account, not `instagram.com/shopify`.
- Source: Social links (detailed), Surprises 2.

---

## Account page (logged in)

Summary: 3 positive, 2 negative, 2 edge. Planned regressions: 1. To verify: 3.

Preconditions for all cases in this section: a signed-in session (`AUTH_STATE`), created by a person who solved the login puzzle.

### Positive

#### ACCOUNT-POS-01 Signed-in user sees "Account Details and Order History"
- Preconditions: signed-in session.
- Steps: 1. Open `/account`.
- Expected result: URL is `/account`. The page shows "Account Details and Order History" and the account name.
- Source: Account page (logged in), Flows 1–2.

#### ACCOUNT-POS-02 Address section shows one saved address
- Preconditions: signed-in session with one saved address.
- Steps: 1. Open `/account`. 2. Read the "Addresses" button.
- Expected result: the button shows "Addresses (1)".
- Source: Account page (logged in), Flows 2.

#### ACCOUNT-POS-03 Order history shows the empty message when there are no orders
- Preconditions: signed-in session with no orders.
- Steps: 1. Open `/account`.
- Expected result: "You haven't placed any orders yet." is shown.
- Source: Account page (logged in), Flows 2.

### Negative

#### ACCOUNT-NEG-01 Signed-out visitor is sent to the login page for `/account` — TO VERIFY
- Status: TO VERIFY (not recorded)
- Preconditions: logged out.
- Steps: 1. Open `/account` directly.
- Expected result: observe the redirect or message. Record it. The visitor should not see account details.
- Source: Account page (logged in), Flows 1 (access rule not recorded).

#### ACCOUNT-NEG-02 Address form rejects a missing postcode — TO VERIFY
- Status: TO VERIFY (the address book was not explored)
- Preconditions: signed-in session; address form open.
- Steps: 1. Leave "Postal code" empty. 2. Save the address.
- Expected result: observe whether a required message appears. Record it.
- Source: Account page (logged in), Flows 3 (address book not explored).

### Edge

#### ACCOUNT-EDGE-01 "Tel:" shows the saved phone number — PLANNED REGRESSION
- Status: PLANNED REGRESSION (known bug: Login surprise 8, blank "Tel:")
- Preconditions: signed-in session; account has a phone number on file.
- Steps: 1. Open `/account`. 2. Read the "Tel:" value.
- Expected result: the phone number is shown, or the field is hidden.
- Source: Account page (logged in), Surprises 1; Login, Surprises 8.

#### ACCOUNT-EDGE-02 Addresses count changes from zero to one — TO VERIFY
- Status: TO VERIFY (only the one-address state was seen)
- Preconditions: signed-in session with zero addresses.
- Steps: 1. Open `/account`. 2. Read the "Addresses" button. 3. Add one address. 4. Read it again.
- Expected result: the count reads "Addresses (0)", then "Addresses (1)".
- Source: Account page (logged in), Flows 2 (zero-address state not seen).

---

## Coverage review

All ten features now have positive, negative and edge cases. The totals are 141 cases: 39 positive, 52 negative and 50 edge (see each feature summary for its own counts). The About Us, Social links and Account page sections were added in this pass.

Gaps that remain thin:

- **Wish list and Refer a friend.** The panel never opened in exploration, so most cases are to verify. Close the gap by opening the panel once (logged in, then logged out) and recording what it shows. Then add the add/remove, duplicate and empty-state cases with real expected results.
- **Blog.** The store has one post, so there is no real boundary to test. BLOG-EDGE-02 needs a store with zero posts, or the case stays open.
- **Search.** The notes record no boundary besides an empty query. SRCH-EDGE-01 to 03 are to verify and need a run to set expected results.
- **Forgot password and Sign up submits.** No submit has been run, since each sends a real email or creates a real account. Positive submit cases stay open until you approve a run.
- **Checkout discount.** No valid discount code is recorded, so CHK-POS-05 and CHK-NEG-12 need `<valid-discount-code>` from you.
- **About Us, social links and account pages.** Now covered (see sections above). The account cases need a signed-in session, and the address-book cases are to verify because that area was not explored.

---

## Run log: approved submits on the demo store

Approved by the user for the demo store only. Test values used: `forgot-test@example.com`, `signup-test@example.com`, and a placeholder password. The test account `signup-test@example.com` now exists on the demo store, signed in.

Results by case ID:

- **FORGOT-NEG-01** (empty submit): no visible message. The hCaptcha badge loads, and no puzzle appears. Result: matches the earlier observation; the message is still to verify in a headed browser.
- **FORGOT-NEG-02** (`standard_user`): the browser blocks the submit with "Please include an '@' in the email address." No request is sent. Result: as expected.
- **FORGOT-POS-02** (valid fake address): the puzzle appeared with "Please try again" already showing. After it was solved, the page reloaded to the plain Customer Login form. No reset confirmation was shown. Result: unresolved. The notes don't show whether a reset email was sent, so the expected confirmation still needs to be recorded.
- **SIGNUP-NEG-04** (email with a space): the browser blocks the submit with "A part followed by '@' should not contain the symbol ' '." Result: as expected.
- **SIGNUP-POS-02** (valid new account): the puzzle appeared with "Please try again" already showing. After it was solved, the page redirected to the home page, and the header shows "My Account" and "Log Out." Result: account created and signed in.
- **ACCOUNT-POS-01**: `/account` shows "Account Details and Order History" and "Test Demo." Result: as expected.
- **ACCOUNT-POS-02**: "ADDRESSES (1)" is shown. Result: passes for the count, but the account had no address entered. This is unexpected and should be recorded as a finding to verify.
- **ACCOUNT-POS-03**: "You haven't placed any orders yet." Result: as expected.
- **ACCOUNT-EDGE-01** (Tel): the "Tel:" value is blank. Result: confirms the planned regression.
- **New observation:** a new account shows "Netherlands" under "Your Account" before any address is entered. Add a case: a new account shows no country until an address is saved.

Stable locators found in this run:

- Sign-up inputs: `input[name="customer[first_name]"]`, `input[name="customer[last_name]"]`, `input[name="customer[email]"]`, `input[name="customer[password]"]`.
- Reset email input: `#recover-email`.

Second pass:

- **FORGOT-EDGE-03** (repeat submit of `forgot-test@example.com`): the puzzle appeared again with "Please try again" already showing. After it was solved, the page reloaded to the plain Customer Login form. No confirmation. The second submit did not show any rate message either. Result: no confirmation on either submit.
- **SIGNUP-NEG-01** (empty submit): none of the four sign-up inputs has a `required` attribute. The browser reports no validation message on any field (checked with the field's own validation property). The submit goes through to the bot check (badge only, no puzzle). Result: no field validation exists, so the missing message is a real gap, not a headless-screenshot effect. A headed browser is not needed to confirm it.

Still open:

- The Forgot password confirmation. Neither submit showed one. The notes can't say whether a reset email was sent, and the demo store may not send one. Ask the store owner or check the store admin if this matters.
- Whether the reset email was sent. This may not be visible on the demo store.

Cleanup: the demo store keeps the `signup-test@example.com` account. Delete it from the store admin if you want the demo clean.

---

## Regression index

Every confirmed bug in `exploration-notes.md` has a REGRESSION case above. Each case asserts the correct behaviour, so it fails on the current site and should pass once the bug is fixed. Each one is marked `PLANNED REGRESSION` in its section.

Checkout blockers: the notes don't record a bug named "Proceed to Checkout." The closest checkout blockers are CHK-EDGE-03 (the Pay button spins after a field error) and CHK-EDGE-04 (payment becomes unavailable after that error). Those tests stay red until the blocker is fixed, since no payment can complete. Confirm which one you mean by "Proceed to Checkout" before the tests are labelled.

| Case ID | Bug (notes section, surprise) | Blocks checkout |
| --- | --- | --- |
| LOGIN-POS-04 | Blank "Tel:" on account (Login 8) | No |
| LOGIN-NEG-05 | Wrong password clears email (Login 5) | No |
| LOGIN-EDGE-02 | Puzzle on valid login (Login 2) | No |
| LOGIN-EDGE-03 | "Please try again" before any attempt (Login 3) | No |
| LOGIN-EDGE-04 | Console errors on load (Login 7) | No |
| LOGIN-EDGE-05 | Password has no autocomplete (Login 9) | No |
| CAT-EDGE-02 | Black heels photo shows jeans (Catalog 1) | No |
| CAT-EDGE-03 | Placeholder descriptions (Catalog 2) | No |
| CAT-EDGE-04 | Generic image alt (Catalog 3) | No |
| CAT-EDGE-05 | Navbar Catalog link empty href (Catalog 4) | No |
| CART-EDGE-01 | Quantity 0 removes item with no removal message; generic empty-cart message only (Cart 1) | No |
| CART-EDGE-02 | Quantity -1 from 2 leaves quantity unchanged with no message (Cart 2) | No |
| CART-EDGE-05 | Header Check Out href empty (Cart 4) | No |
| CHK-NEG-05 | Card number `1` gets no error before submit (Checkout 1) | No |
| CHK-EDGE-03 | Pay button spins after field error (Checkout 2) | Yes |
| CHK-EDGE-04 | Payment unavailable after field error (Checkout 3) | Yes |
| CHK-EDGE-05 | Domestic address gets International Shipping (Checkout 4) | No |
| CHK-EDGE-06 | Valid postcode `1011 AB` flagged (Checkout 5) | No |
| CHK-EDGE-07 | Discount error persists (Checkout 6) | No |
| CHK-EDGE-08 | No navbar on checkout (Checkout 7) | No |
| CHK-EDGE-09 | Title separator inconsistent (Checkout 8) | No |
| SIGNUP-NEG-02 | Sign-up fields have no accessible names (Sign up 2) | No |
| BLOG-EDGE-01 | Shopify template text live in blog post (Blog 1) | No |
| WISH-POS-01 | Wish list shows nothing (Wish list 1) | No |
| REFER-POS-01 | Refer a friend shows nothing (Refer a friend 1) | No |
| ABOUT-EDGE-01 | Footer repeats About Us paragraph (About Us 1) | No |
| SOCIAL-EDGE-01 | Pinterest link points to a third-party board (Social links 1) | No |
| SOCIAL-EDGE-02 | Instagram link points to Shopify's account (Social links 2) | No |
| ACCOUNT-EDGE-01 | Blank "Tel:" on account page (Login 8, account view) | No |

Total: 29 regression cases, of which 2 block checkout.
