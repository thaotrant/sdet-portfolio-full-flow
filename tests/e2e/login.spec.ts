import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/home.page';
import { LoginPage } from '../../pages/login.page';
import { getLoginCredentials } from '../../utils/env';

test.use({ trace: 'off' });

test('should show Log out when logging in with valid credentials', async ({ page }) => {
  const { email, password } = getLoginCredentials();
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);

  await loginPage.open();
  await loginPage.login(email, password);
  await homePage.openAccountMenu();

  await expect(homePage.logOutLink).toBeVisible();
});
