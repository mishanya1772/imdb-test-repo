import { Locator, type Page } from '@playwright/test';

export class HomePage {
  public page: Page;
  public url: string = '';
  public menuIcon: Locator;
  public top250Link: Locator;
  public searchField: Locator;
  public submitSearchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menuIcon = page.getByText('Menu');
    this.top250Link = page.getByLabel('Go to Top 250 movies');
    this.searchField = page.getByTestId('suggestion-search');
    this.submitSearchButton = page.getByRole('button', {
      name: 'Submit search'
    });
  }

  /**
   * Navigates to the selected endpoint
   * @param url - Endpoint as a string
   */
  async goto(url?: string): Promise<void> {
    const targetUrl = url ?? this.url;
    if (!targetUrl) {
      throw new Error('URL must be provided to navigate.');
    }
    await this.page.goto(targetUrl, { timeout: 60000 });
  }
}
