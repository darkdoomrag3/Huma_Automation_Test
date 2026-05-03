import type { Page } from '@playwright/test';


export async function openApp(page: Page): Promise<void> {
  await page.goto('/');
}

export async function openAppWithCleanStorage(page: Page): Promise<void> {
  await openApp(page);
  await page.evaluate(() => localStorage.clear());
  await openApp(page);
}
