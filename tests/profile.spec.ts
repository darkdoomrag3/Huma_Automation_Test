import { test } from '@playwright/test';
import { AuthPage } from '../pages/auth.page';
import { NavPage } from '../pages/nav.page';
import { ProfilePage } from '../pages/profile.page';
import { openAppWithCleanStorage } from '../open-app';
import { uniqueName } from './utils';

test.describe('Profile', () => {
  test('save profile shows success', async ({ page }) => {
    await openAppWithCleanStorage(page);
    const auth = new AuthPage(page);
    const nav = new NavPage(page);
    const profile = new ProfilePage(page);
    await auth.register(uniqueName('prof'));
    await nav.openProfile();
    await profile.saveDisplayName(uniqueName('renamed'));
    await profile.expectSaveSuccess();
  });
});
