import type { Locator, Page } from '@playwright/test';

export const loginError = (page: Page): Locator => page.getByTestId('error');

export const fillUsername = (page: Page, value: string): Promise<void> => page.getByTestId('username').fill(value);

export const fillPassword = (page: Page, value: string): Promise<void> => page.getByTestId('password').fill(value);

export const clickLogin = (page: Page): Promise<void> => page.getByTestId('login-button').click();
