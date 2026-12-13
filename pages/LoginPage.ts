import { Page, Locator } from '@playwright/test';

export const BASE_URL = 'https://sauce-demo.myshopify.com';

/** The hCaptcha challenge iframe. The hCaptcha badge is a different element, so this matches only the puzzle. */
export const CHALLENGE = 'iframe[src*="frame=challenge"]';

/** Locators and actions for the login area. Assertions belong in the spec, not here. */
export class LoginPage {
  readonly page: Page;
  readonly email: Locator;
  readonly password: Locator;
  readonly signIn: Locator;
  readonly headerLogIn: Locator;
  readonly headerLogOut: Locator;
  readonly errorMessage: Locator;
  // Puzzle locators. The puzzle appears on most submits and is not always present.
  readonly challenge: Locator;
  readonly challengeAlert: Locator;
  readonly challengeBody: Locator;

  constructor(page: Page) {
    this.page = page;
    this.email = page.getByRole('textbox', { name: 'Email Address', exact: true });
    this.password = page.getByRole('textbox', { name: 'Password', exact: true });
    this.signIn = page.getByRole('button', { name: 'Sign In', exact: true });
    this.headerLogIn = page.getByRole('link', { name: 'Log In', exact: true });
    this.headerLogOut = page.getByRole('link', { name: 'Log Out', exact: true });
    this.errorMessage = page.getByText('Incorrect email or password.', { exact: true });
    this.challenge = page.locator(CHALLENGE);
    // The alert is drawn inside the challenge iframe, so it is found through the frame.
    this.challengeAlert = page.frameLocator(CHALLENGE).getByText('Please try again');
    // TODO(locator): the challenge body has no test id. `body` is used to wait for the puzzle to render.
    this.challengeBody = page.frameLocator(CHALLENGE).locator('body');
  }

  async goto(): Promise<void> {
    await this.page.goto(`${BASE_URL}/account/login`);
  }

  async login(email: string, password: string): Promise<void> {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.signIn.click();
  }

  /** Waits up to 10 seconds for the challenge iframe to attach. Resolves either way; the spec checks whether it appeared. */
  async waitForChallengeAttached(): Promise<void> {
    // `.first()` is intentional: the page may hold more than one challenge frame.
    await this.challenge.first().waitFor({ state: 'attached', timeout: 10000 }).catch(() => undefined);
  }

  /** True when the browser's own email validation rejects the typed value. */
  async emailTypeMismatch(): Promise<boolean> {
    return this.email.evaluate((el) => (el as HTMLInputElement).validity.typeMismatch);
  }
}
