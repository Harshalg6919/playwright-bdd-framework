import { Before, After, BeforeAll, AfterAll, Status, ITestCaseHookParameter } from '@cucumber/cucumber';
import { chromium, Browser } from '@playwright/test';
import { CustomWorld } from '../support/world';
import * as fs from 'fs';
import * as path from 'path';

let browser: Browser;

BeforeAll(async function () {
  browser = await chromium.launch({
    headless: process.env.HEADLESS !== 'false',
    slowMo: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO, 10) : 0,
  });
});

Before(async function (this: CustomWorld) {
  this.context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: process.env.RECORD_VIDEO === 'true'
      ? { dir: 'reports/videos' }
      : undefined,
  });
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld, scenario: ITestCaseHookParameter) {
  if (scenario.result?.status === Status.FAILED) {
    // Capture full-page screenshot on failure and attach to report.
    const screenshotsDir = path.join('reports', 'screenshots');
    if (!fs.existsSync(screenshotsDir)) {
      fs.mkdirSync(screenshotsDir, { recursive: true });
    }
    const safeName = scenario.pickle.name.replace(/[^a-zA-Z0-9-_]/g, '-');
    const screenshotPath = path.join(
      screenshotsDir,
      `${safeName}-${Date.now()}.png`
    );
    const screenshotBuffer = await this.page.screenshot({ fullPage: true });
    fs.writeFileSync(screenshotPath, screenshotBuffer);
    this.attach(screenshotBuffer, 'image/png');
  }
  await this.page?.close();
  await this.context?.close();
});

AfterAll(async function () {
  await browser.close();
});
