import { expect, test } from '@playwright/test';
import { HeaderPage } from '../pages/header.page';
import { AuthPage } from '../pages/auth.page';
import { NavPage } from '../pages/nav.page';
import { openAppWithCleanStorage } from '../open-app';
import { uniqueName } from './utils';

test.describe('Theme & language', () => {
  test('theme toggles on html element', async ({ page }) => {
    await openAppWithCleanStorage(page);
    const header = new HeaderPage(page);
    const auth = new AuthPage(page);
    const nav = new NavPage(page);
    await auth.register(uniqueName('theme'));
    await header.expectTheme('light');
    await header.themeToggle.click();
    await header.expectTheme('dark');
    await header.themeToggle.click();
    await header.expectTheme('light');
    await expect(nav.playButton).toBeVisible();
  });

  test('language updates html lang', async ({ page }) => {
    await openAppWithCleanStorage(page);
    const header = new HeaderPage(page);
    await header.languageSelect.selectOption('fa');
    await header.expectDocumentLang('fa');
    await header.languageSelect.selectOption('en');
    await header.expectDocumentLang('en');
  });
});
