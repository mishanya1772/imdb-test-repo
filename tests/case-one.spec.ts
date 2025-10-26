import { expect } from '@playwright/test';
import { test } from '../fixtures/base';

test('Check search user flow', async ({ homePage, moviesList, moviePage }) => {
  const filmName = 'Inception';

  await homePage.searchField.fill(filmName);
  await homePage.submitSearchButton.click();
  await moviesList.selectMovieByName(filmName);

  await expect(moviePage.movieTitle).toHaveText(filmName);
});
