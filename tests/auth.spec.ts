import { expect, test } from '@playwright/test';
import { HeaderPage } from '../pages/header.page';
import { AuthPage } from '../pages/auth.page';
import { NavPage } from '../pages/nav.page';
import { openAppWithCleanStorage } from '../open-app';
import { uniqueName } from './utils';

test.describe('Auth', () => {
  test('register shows Play', async ({ page }) => {
    await openAppWithCleanStorage(page);
    const header = new HeaderPage(page);
    const auth = new AuthPage(page);
    const nav = new NavPage(page);
    await auth.register(uniqueName('user'));
    await expect(nav.playButton).toBeVisible();
    await expect(header.appTitle).toHaveText(/Tic-Tac-Toe/i);
  });

  test('empty name shows error', async ({ page }) => {
    await openAppWithCleanStorage(page);
    const auth = new AuthPage(page);
    await auth.submitEmpty();
    await auth.expectErrorVisible();
  });

  test('duplicate register shows auth-error', async ({ page }) => {
    await openAppWithCleanStorage(page);
    const auth = new AuthPage(page);
    const nav = new NavPage(page);
    const name = uniqueName('taken');
    await auth.register(name);
    await nav.logout();
    await auth.register(name);
    await auth.expectDuplicateDisplayNameError();
  });

  test('login after logout', async ({ page }) => {
    await openAppWithCleanStorage(page);
    const auth = new AuthPage(page);
    const nav = new NavPage(page);
    const name = uniqueName('login');
    await auth.register(name);
    await nav.logout();
    await auth.login(name);
    await expect(nav.playButton).toBeVisible();
  });

  test('logout returns to auth form', async ({ page }) => {
    await openAppWithCleanStorage(page);
    const auth = new AuthPage(page);
    const nav = new NavPage(page);
    await auth.register(uniqueName('out'));
    await nav.logout();
    await auth.expectVisible();
  });
});
