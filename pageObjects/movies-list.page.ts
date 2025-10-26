import { Locator, type Page } from '@playwright/test';
import { HomePage } from './home.page';

export class MoviesList extends HomePage {
  public titlesList: Locator;
  public selectMovieByName: (filmName: string) => Promise<void>;

  constructor(page: Page) {
    super(page);

    this.titlesList = page.locator('.cli-title a');
    this.selectMovieByName = (filmName: string) =>
      this.page
        .getByRole('link', { name: filmName, exact: true })
        .first()
        .click();
  }
}
