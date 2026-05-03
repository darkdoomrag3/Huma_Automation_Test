import { expect, type Locator, type Page } from '@playwright/test';

export class AuthPage {
  readonly page: Page;
  readonly authForm: Locator;
  readonly displayNameInput: Locator;
  readonly primarySubmitButton: Locator;
  readonly switchAuthModeButton: Locator;
  readonly authErrorAlert: Locator;
  readonly authError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.authForm = page.getByTestId('auth-form');
    this.displayNameInput = page.getByTestId('input-name')
    this.primarySubmitButton = page.getByTestId('btn-register')
    this.switchAuthModeButton = page.getByTestId('btn-switch-mode');
    this.authErrorAlert = page.getByRole('alert');
    this.authError = page.getByTestId('auth-error');
  }

  async register(displayName: string): Promise<void> {
    await this.authForm.waitFor({ state: 'visible', timeout: 20000 });
    await this.displayNameInput.fill(displayName);
    await this.primarySubmitButton.click();
  }

  async login(displayName: string): Promise<void> {
    await this.authForm.waitFor({ state: 'visible', timeout: 20000 });
    if ((await this.authForm.getAttribute('data-mode')) === 'register') {
      await this.switchAuthModeButton.click();
      await expect(this.authForm).toHaveAttribute('data-mode', 'login');
    }
    await this.displayNameInput.fill(displayName);
    await this.page.getByTestId('btn-login').click();
  }

  async submitEmpty(): Promise<void> {
    await this.authForm.waitFor({ state: 'visible', timeout: 20000 });
    await this.primarySubmitButton.click();
  }

  async expectVisible(): Promise<void> {
    await expect(this.authForm).toBeVisible();
  }

  async expectErrorVisible(): Promise<void> {
    await expect(this.authErrorAlert).toBeVisible();
  }

  async expectDuplicateDisplayNameError(): Promise<void> {
    await expect(this.authError).toBeVisible();
    await expect(this.authError).toContainText(/already taken/i);
    await expect(this.authError).toContainText(/logging in/i);
  }
}
