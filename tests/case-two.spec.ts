import { expect } from '@playwright/test';
import { test } from '../fixtures/base';

test('Check top 250 list of films', async ({
  homePage,
  moviesList,
  moviePage
}) => {
  await homePage.menuIcon.click();
  await homePage.top250Link.click();
  await moviesList.titlesList.first().click();

  const yearText = await moviePage.movieDetails.first().textContent();

  expect(yearText, `"${yearText}" year format - 4-digits`).toMatch(/^\d{4}$/);
  await expect(
    moviePage.movieTitle,
    'The movie title should be visible'
  ).toBeVisible();
  await expect(
    moviePage.userRating,
    'The user rating should be visible'
  ).toBeVisible();
});
