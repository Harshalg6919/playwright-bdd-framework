# Playwright + Cucumber BDD Framework

A production-style test automation framework built with **Playwright**, **Cucumber.js**, and **TypeScript**. Demonstrates the Page Object Model pattern, data-driven testing with Scenario Outlines, parallel execution, automated failure screenshots, and CI integration via GitHub Actions.

**Test target:** [SauceDemo](https://www.saucedemo.com/) — a public e-commerce demo site designed for automation practice.

[![CI](https://github.com/Harshalg6919/playwright-bdd-framework/actions/workflows/ci.yml/badge.svg)](https://github.com/Harshalg6919/playwright-bdd-framework/actions/workflows/ci.yml)

---

## Why This Stack

Most real QA teams need three things from an automation framework:

1. **Business-readable tests** that product managers and developers can understand — not just SDETs. Gherkin delivers this.
2. **A fast, reliable engine** that handles modern SPAs without Selenium's flakiness. Playwright delivers this.
3. **Clean architecture** that scales past 500+ scenarios without becoming a maintenance nightmare. POM + TypeScript delivers this.

This repo is a minimal, runnable example of all three working together.

---

## What's Demonstrated

- Page Object Model with TypeScript interfaces and strict typing
- Gherkin feature files with `Scenario Outline` for data-driven tests
- Parallel execution (configurable worker count)
- Automatic screenshot capture on test failures, attached to the HTML report
- HTML + JSON reporting
- GitHub Actions CI pipeline that runs on every push/PR
- Retry logic for transient failures
- Centralized test data management
- Custom Cucumber `World` for Playwright context isolation
- Tag-based test selection (`@smoke`, `@e2e`, `@negative`)

---

## Project Structure

```
playwright-bdd-framework/
├── .github/workflows/ci.yml     # GitHub Actions CI pipeline
├── features/                    # Gherkin feature files
│   ├── login.feature
│   ├── cart.feature
│   └── checkout.feature
├── src/
│   ├── pages/                   # Page Object classes
│   │   ├── LoginPage.ts
│   │   ├── InventoryPage.ts
│   │   ├── CartPage.ts
│   │   └── CheckoutPage.ts
│   ├── steps/                   # Step definitions
│   │   ├── login.steps.ts
│   │   ├── cart.steps.ts
│   │   └── checkout.steps.ts
│   ├── hooks/                   # Lifecycle hooks
│   │   └── hooks.ts
│   ├── support/                 # Cucumber World
│   │   └── world.ts
│   └── config/                  # Test data
│       └── test-data.ts
├── cucumber.js                  # Cucumber runner config
├── tsconfig.json
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```bash
git clone https://github.com/Harshalg6919/playwright-bdd-framework.git
cd playwright-bdd-framework
npm install
npx playwright install --with-deps chromium
```

### Run Tests

```bash
# All tests (headless, 2 parallel workers)
npm test

# Watch the browser run
npm run test:headed

# Only smoke tests
npx cucumber-js --tags "@smoke"

# Only negative-path tests
npx cucumber-js --tags "@negative"

# Only one feature
npm run test:login

# Max parallelism
npm run test:parallel
```

### View Reports

After a run, open `reports/cucumber-report.html`. Failure screenshots are saved to `reports/screenshots/` and embedded in the HTML report.

---

## Architecture Decisions

### Page Object Model
Each page has a class in `src/pages/` that exposes **actions** (`login`, `addItemToCart`) and **queries** (`getErrorMessage`, `isItemInCart`) — never raw locators. Step definitions become thin and UI changes touch one file.

### TypeScript strict mode
Strict typing on page objects, step definitions, and test data eliminates whole classes of bugs that would otherwise only surface at runtime. Catches issues before you even run the tests.

### Custom Cucumber World
The default `World` is extended to carry a fresh Playwright `Page` and `BrowserContext` per scenario. Prevents state bleed between tests — each scenario starts with an isolated browser context.

### Auto-screenshots on failure
The `After` hook checks for `Status.FAILED` and captures a full-page screenshot, attaching it to the scenario. Debugging CI failures becomes a matter of opening the report, not re-running locally.

### Data-driven tests
`login.feature` uses a `Scenario Outline` to cover four invalid-credential variants in one block. Cleaner than four copy-pasted scenarios.

---

## Roadmap

- [ ] API testing layer using Playwright's `request` fixture for setup/teardown via API (faster than driving UI for preconditions)
- [ ] Visual regression testing with `toHaveScreenshot`
- [ ] Multi-browser matrix in CI (Chromium, Firefox, WebKit)
- [ ] Allure reporting integration

---

## About

Built by [Harshal Gangurde](https://linkedin.com/in/harshal-gangurde-b17120185) — SDET at Gainsight, exploring Playwright + TypeScript as a modern alternative to Selenium + Java.

## License

MIT
