import type { Page } from '@playwright/test';
import { env } from '../../config/env';
import { clickLogin, fillPassword, fillUsername } from '../pages/login.page';
import { openLoginPage } from './navigation.flow';

export const login = async (page: Page, user: string, password: string): Promise<void> => {
  await fillUsername(page, user);
  await fillPassword(page, password);
  await clickLogin(page);
};

export const loginAsDefaultUser = async (page: Page): Promise<void> => {
  await openLoginPage(page);
  await login(page, env.uiUser, env.uiPassword);
};
