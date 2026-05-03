import { test } from '@playwright/test';
import { AuthPage } from '../pages/auth.page';
import { GamePage } from '../pages/game.page';
import { HistoryPage } from '../pages/history.page';
import { NavPage } from '../pages/nav.page';
import { openAppWithCleanStorage } from '../open-app';
import { uniqueName } from './utils';

test.describe('History', () => {
  test('win recorded in table', async ({ page }) => {
    await openAppWithCleanStorage(page);
    const auth = new AuthPage(page);
    const nav = new NavPage(page);
    const game = new GamePage(page);
    const history = new HistoryPage(page);
    await auth.register(uniqueName('hist'));
    await nav.openPlay();
    await game.setDifficulty('easy');
    await game.winEasyRowScenario();
    await nav.openHistory();
    await history.expectHasWinRow();
  });
});
