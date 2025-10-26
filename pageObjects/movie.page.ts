import { Locator, type Page } from '@playwright/test';
import { HomePage } from './home.page';

export class MoviePage extends HomePage {
  public movieTitle: Locator;
  public movieDetails: Locator;
  public userRating: Locator;

  constructor(page: Page) {
    super(page);
    this.movieTitle = page.getByTestId('hero__primary-text');
    this.movieDetails = page
      .getByTestId('hero__pageTitle')
      .locator('..')
      .locator('ul li');

    this.userRating = page.getByRole('link', { name: 'View User Ratings' });
  }
}
