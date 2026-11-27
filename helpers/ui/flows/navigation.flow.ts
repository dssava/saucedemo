import type { Page } from '@playwright/test';

export const openLoginPage = async (page: Page): Promise<void> => {
  await page.goto('/');
};
