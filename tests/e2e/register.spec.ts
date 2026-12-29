import { test, expect } from '@playwright/test';
import { createRegistrationData } from '../../data/register.data';
import { HomePage } from '../../pages/home.page';
import { LoginPage } from '../../pages/login.page';
import { RegisterPage } from '../../pages/register.page';

test.use({ trace: 'off' });

test('should register and log in when using a new account', async ({ page }) => {
  const account = createRegistrationData();
  const registerPage = new RegisterPage(page);
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  await registerPage.open();
  await registerPage.register(account.username, account.email, account.password);

  await expect(homePage.accountMenu).toHaveAttribute('alt', account.username);
  await homePage.openAccountMenu();
  await expect(homePage.logOutLink).toBeVisible();
  await homePage.logOutLink.click();
  await expect(page.getByRole('link', { name: 'Login', exact: true })).toBeVisible();

  await loginPage.open();
  await loginPage.login(account.email, account.password);

  await expect(homePage.accountMenu).toHaveAttribute('alt', account.username);
  await homePage.openAccountMenu();
  await expect(homePage.logOutLink).toBeVisible();
});
