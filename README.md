# BAM coding challenge – Playwright E2E tests

End-to-end UI tests for [bamfunds.com](https://www.bamfunds.com), written in TypeScript with Playwright and run on Chromium, Firefox and WebKit.

## Tech stack

- **Playwright Test** with page objects exposed through fixtures
- **TypeScript**, **pnpm**
- **ESLint** (eslint-plugin-playwright) and **Prettier**
- **Husky + lint-staged** git hooks
- **GitHub Actions** CI on pull requests

## Project structure

```
tests/
  fixtures/   fixtures that create page objects and open the right page
  pages/      page objects (locators and actions)
  specs/      test files
playwright.config.ts
```

## Getting started

Requirements: Node 26 LTS and pnpm (the version is pinned in `package.json`).

```bash
pnpm install
pnpm exec playwright install      # download browser binaries
```

Tests run against `https://www.bamfunds.com` by default. To target another environment, set `BASE_URL` in a `.env` file (see `.env.example`) or as an environment variable.

## Running tests

```bash
pnpm test                                    # all tests, all browsers
pnpm test --project=chromium                 # one browser
pnpm test tests/specs/contactForm.spec.ts    # one file
pnpm test --headed                           # watch the browser
pnpm test --debug                            # step through with the inspector
pnpm test:ui                                 # Playwright UI mode
```

## Code quality

```bash
pnpm check      # type check + lint + format check (also runs in CI)
pnpm format     # auto-format
```

Git hooks run automatically: **pre-commit** lints and formats the staged files, and **pre-push** runs the type check.

## Reporting

- **Local:** every run writes an HTML report to `reports/<UTC timestamp>/`. Open `index.html` in a browser. To use the trace viewer, serve the report with `pnpm exec playwright show-report reports/<folder>`.
- **CI:** the workflow runs when a pull request is opened and on every push to it. If tests fail, the HTML report is uploaded as the artifact `playwright-report-pr<PR>-run<run>-<attempt>` and kept for 14 days. Download it from the run's page and open it with `show-report`.
- Failed tests include a screenshot and a video. In CI, failing tests are retried twice, and a trace is recorded on the first retry.

## Test cases

| Spec                     | What it covers                                                                                                                                                                                                                                                                |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `founders.spec.ts`       | Hover **About Us** in the header, open **Leadership**, and check that all three founders are listed.                                                                                                                                                                          |
| `contactForm.spec.ts`    | Open **Contact Us** from the footer. Submitting the empty form shows "This field is required" on the required fields only. An invalid e-mail is rejected by the browser's own validation (message checked per browser). An invalid phone number shows "Invalid phone number". |
| `newsPagination.spec.ts` | Page 1 of **News & Insights** shows 12 articles. Page 2 changes the URL to `?page=2` and shows a different set of articles.                                                                                                                                                   |
| `careers.spec.ts`        | Each team tab on **Careers** (Investment, Risk, Technology, Business Infrastructure) shows its own heading and a "Learn more" link to the matching team page.                                                                                                                 |

By Krzysztof Bursztynowicz
