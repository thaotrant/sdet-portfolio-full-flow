import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/home.page';

test('should show Global Feed when opening the home page @smoke', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.open();

  await expect(homePage.globalFeedButton).toBeVisible();
});
