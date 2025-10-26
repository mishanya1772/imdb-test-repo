import { test as baseTest } from '@playwright/test';
import { HomePage } from '../pageObjects/home.page';
import { MoviePage } from '../pageObjects/movie.page';
import { MoviesList } from '../pageObjects/movies-list.page';

interface TestFixtures {
  homePage: HomePage;
  moviePage: MoviePage;
  moviesList: MoviesList;
}

export interface baseFixtures extends TestFixtures {}

/** @internal */
export const test = baseTest.extend<TestFixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.goto('/');
    await use(homePage);
  },
  moviePage: async ({ page }, use) => {
    const moviePage = new MoviePage(page);
    await use(moviePage);
  },
  moviesList: async ({ page }, use) => {
    const moviesList = new MoviesList(page);
    await use(moviesList);
  }
});

export { expect } from '@playwright/test';
