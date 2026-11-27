import { env } from '../../helpers/config/env';
import { LOCKED_OUT_USER, WRONG_PASSWORD } from '../../helpers/constants/users';
import { expect, test } from '../../helpers/fixtures/test';
import { login } from '../../helpers/ui/flows/login.flow';
import { openLoginPage } from '../../helpers/ui/flows/navigation.flow';
import { loginError } from '../../helpers/ui/pages/login.page';

test.describe('auth', () => {
  test('TC-UI-01 standard_user logs in and sees the catalog', async ({ page }) => {
    await openLoginPage(page);
    await login(page, env.uiUser, env.uiPassword);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC-UI-02 wrong password shows an error and stays on login', async ({ page }) => {
    await openLoginPage(page);
    await login(page, env.uiUser, WRONG_PASSWORD);
    await expect(loginError(page)).toContainText('Username and password do not match');
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('TC-UI-03 locked_out_user is rejected', async ({ page }) => {
    await openLoginPage(page);
    await login(page, LOCKED_OUT_USER, env.uiPassword);
    await expect(loginError(page)).toContainText('locked out');
  });
});
