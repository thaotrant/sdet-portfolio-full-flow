import { type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly globalFeedButton: Locator;
  readonly accountMenu: Locator;
  readonly logOutLink: Locator;

  constructor(private readonly page: Page) {
    this.globalFeedButton = page.getByRole('button', { name: 'Global Feed' });
    this.accountMenu = page.getByRole('navigation').getByRole('img');
    this.logOutLink = page.getByRole('link', { name: /log\s*out/i });
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async openAccountMenu(): Promise<void> {
    await this.accountMenu.click();
  }
}
