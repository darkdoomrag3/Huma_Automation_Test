import { expect, type Locator, type Page } from '@playwright/test';

export class HistoryPage {
  readonly page: Page;
  readonly historyTitle: Locator;
  readonly historyTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.historyTitle = page.getByTestId('history-title');
    this.historyTable = page.getByTestId('history-table');
  }

  async expectHasWinRow(): Promise<void> {
    await expect(this.historyTable).toBeVisible();
    await expect(this.page.locator('[data-testid^="history-row-"]').first()).toBeVisible();
    await expect(this.page.locator('[data-testid^="history-result-"]').first()).toContainText(
      /win/i,
    );
  }
}
