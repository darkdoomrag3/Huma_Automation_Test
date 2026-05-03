import { expect, type Locator, type Page } from '@playwright/test';

export class ProfilePage {
  readonly page: Page;
  readonly profileForm: Locator;
  readonly nameInput: Locator;
  readonly savedProfileAlert: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.profileForm = page.getByTestId('profile-form');
    this.nameInput = page.getByTestId('input-profile-name');
    this.savedProfileAlert = page.getByTestId('profile-message');
    this.saveButton = page.getByTestId('btn-save-profile');
  }

  async saveDisplayName(newName: string): Promise<void> {
    await this.nameInput.fill(newName);
    await this.saveButton.click();
  }

  async expectSaveSuccess(): Promise<void> {
    await expect(this.savedProfileAlert).toBeVisible();
  }
}
