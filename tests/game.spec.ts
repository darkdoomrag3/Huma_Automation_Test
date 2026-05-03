import { expect, test } from '@playwright/test';
import { AuthPage } from '../pages/auth.page';
import { GamePage } from '../pages/game.page';
import { NavPage } from '../pages/nav.page';
import { openAppWithCleanStorage } from '../open-app';
import { uniqueName } from './utils';

test.describe('Game', () => {
  test.beforeEach(async ({ page }) => {
    await openAppWithCleanStorage(page);
    const auth = new AuthPage(page);
    const nav = new NavPage(page);
    const game = new GamePage(page);
    await auth.register(uniqueName('game'));
    await nav.openPlay();
    await game.setDifficulty('easy');
  });

  test('New game clears board', async ({ page }) => {
    const game = new GamePage(page);
    await game.cell(0).click();
    await game.waitForCpuTurnFinished();
    await game.newGameButton.click();
    await expect(game.cell(0)).toHaveText('');
    await expect(game.cell(1)).toHaveText('');
  });

  test('Hint enabled on player turn', async ({ page }) => {
    const game = new GamePage(page);
    await expect(game.hintButton).toBeEnabled();
  });

  test('Human wins on Easy', async ({ page }) => {
    const game = new GamePage(page);
    await game.winEasyRowScenario();
  });
});
