import { type Locator, type Page } from '@playwright/test';

export class NavPage {
  readonly page: Page;
  readonly playButton: Locator;
  readonly profileButton: Locator;
  readonly historyButton: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.playButton = page.getByTestId('nav-play');
    this.profileButton = page.getByTestId('nav-profile');
    this.historyButton = page.getByTestId('nav-history');
    this.logoutButton = page.getByTestId('btn-logout');
  }

  async openPlay(): Promise<void> {
    await this.playButton.click();
  }

  async openProfile(): Promise<void> {
    await this.profileButton.click();
  }

  async openHistory(): Promise<void> {
    await this.historyButton.click();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
