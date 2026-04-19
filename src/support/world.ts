import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { BrowserContext, Page } from '@playwright/test';

/**
 * Custom Cucumber World carrying the Playwright browser context and page
 * for each scenario. Extending World gives every scenario an isolated
 * browser context -- no state bleed between tests.
 */
export interface CustomWorld extends World {
  context: BrowserContext;
  page: Page;
}

class PlaywrightWorld extends World implements CustomWorld {
  context!: BrowserContext;
  page!: Page;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(PlaywrightWorld);
