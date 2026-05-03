import { expect, type Locator, type Page } from '@playwright/test';


export class GamePage {
  readonly page: Page;
  readonly gameRegion: Locator;
  readonly board: Locator;
  readonly status: Locator;
  readonly difficultySelect: Locator;
  readonly newGameButton: Locator;
  readonly hintButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.gameRegion = page.getByTestId('game-display');
    this.board = page.getByTestId('board');
    this.status = page.getByRole('status');
    this.difficultySelect = page.getByTestId('select-difficulty');
    this.newGameButton = page.getByTestId('btn-new');
    this.hintButton = page.getByTestId('btn-hint');
  }

  cell(index: number): Locator {
    return this.page.getByTestId(`cell-${index}`);
  }

  async setDifficulty(value: 'easy' | 'medium' | 'hard'): Promise<void> {
    await this.difficultySelect.selectOption(value);
  }

  async waitForCpuTurnFinished(): Promise<void> {
    await expect(this.page.locator('[data-status="computer-thinking"]')).toHaveCount(0, {
      timeout: 15000,
    });
  }

  async expectHumanWin(): Promise<void> {
    await expect(this.status).toContainText(/You win/i, { timeout: 20000 });
    await expect(this.page.locator('.cell.is-win')).toHaveCount(3);
  }

  /**
   * winEasyRowScenario function has been wrriten by AI.
   * Each human turn: click the first empty playable square from a short preference list.
   */
  async winEasyRowScenario(): Promise<void> {
    const prefer = [4, 0, 2, 6, 8, 1, 3, 5, 7];
    for (let i = 0; i < 25; i++) {
      await this.waitForCpuTurnFinished();
      const line = await this.status.innerText();
      if (/you win/i.test(line)) {
        await this.expectHumanWin();
        return;
      }
      let played = false;
      for (const idx of prefer) {
        const sq = this.cell(idx);
        if (await sq.isEnabled()) {
          await sq.click();
          played = true;
          break;
        }
      }
      if (!played) throw new Error('expected a human move but every square was disabled');
    }
    throw new Error('did not see a human win');
  }
}
