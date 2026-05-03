import { expect, type Locator, type Page } from '@playwright/test';
import { openApp, openAppWithCleanStorage } from '../open-app';


export class HeaderPage {
  readonly page: Page;
  readonly themeToggle: Locator;
  readonly languageSelect: Locator;
  readonly appTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.themeToggle = page.getByTestId('btn-theme');
    this.languageSelect = page.getByTestId('select-language');
    this.appTitle = page.getByTestId('title');
  }

  async visitApp(): Promise<void> {
    await openApp(this.page);
  }

  async visitAppWithCleanStorage(): Promise<void> {
    await openAppWithCleanStorage(this.page);
  }

  async expectTheme(theme: 'light' | 'dark'): Promise<void> {
    await expect(this.page.locator('html')).toHaveAttribute('data-theme', theme);
  }

  async expectDocumentLang(lang: string): Promise<void> {
    await expect(this.page.locator('html')).toHaveAttribute('lang', lang);
  }
}
