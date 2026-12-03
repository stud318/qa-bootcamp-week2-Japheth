# QA Bootcamp Week 2: Toolshop UI and API Tests

Playwright test suite (UI, Page Object and API tests) for the
[Practice Software Testing](https://practicesoftwaretesting.com) Toolshop.

## Prerequisites

- Node.js 18 or later
- Git

## Setup

1. Install dependencies and the browser:
   ```bash
   npm install
   npx playwright install chromium
   ```
2. Create your environment file:
   ```bash
   cp .env.example .env
   ```
   On Windows cmd or PowerShell, use `copy .env.example .env`.
3. Run the suite:
   ```bash
   npm test
   ```

## Notes

- `npm test` runs Playwright with `--workers=1`. The Toolshop server
  rate-limits parallel requests, so running tests one at a time keeps
  the suite reliable.
- To open the HTML report after a run: `npx playwright show-report`
- To open a trace from a failed test:
  `npx playwright show-trace test-results/<test-folder>/trace.zip`

## Project structure

- `tests/` holds the UI and API specs (including `api-carts.spec.ts`)
- `pages/` holds the Page Objects
- `.env.example` is a template for your local `.env`
