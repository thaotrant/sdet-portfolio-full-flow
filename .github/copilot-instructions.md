# Copilot instructions

## Project context

- This repository contains a Playwright + TypeScript test suite for the Conduit app.
- The UI runs at `http://localhost:3000`; the API is available at `http://localhost:3001/api`.
- Keep API specs under `tests/api/` and end-to-end specs under `tests/e2e/`.

## Folder structure

Use the existing structure where present; organize test code by responsibility:

```text
tests/api/   API test specs
tests/e2e/   End-to-end test specs
pages/       Page objects and UI interaction helpers
fixtures/    Shared Playwright fixtures
data/        Synthetic test data
utils/       Reusable test utilities
```

## Commands

Run these from the repository root:

```sh
npm ci
npx playwright test
npx playwright test --project=api
npx playwright test --project=chromium
npx playwright test --grep '@smoke'
npx playwright show-report
```

- `npm ci` installs the locked dependencies.
- `npx playwright test` runs the full suite.
- `npx playwright test --project=api` runs API tests once without a browser.
- `npx playwright test --project=chromium` runs E2E tests in Chromium.
- `npx playwright test --grep '@smoke'` runs tests tagged with `@smoke`.
- `npx playwright show-report` opens the latest HTML report.
- Set `UI_BASE_URL` and `API_BASE_URL` to override the local service addresses.
- Use the built-in list and HTML reporters and Playwright traces instead of custom logging.

## General rules

- Use strict TypeScript and do not use `any`.
- Read secrets only from `.env` or `process.env`; never hardcode or commit secrets. Use synthetic data only.
- Do not add packages or dependencies without asking first.
- Never change an assertion or add `test.skip` just to make a test pass. Fix the underlying issue or report why the test cannot pass.
- Prefer accessible, user-facing locators such as `getByRole`, and Playwright web-first assertions.
- Keep tests independent and deterministic. Avoid fixed sleeps; rely on observable page state and Playwright auto-waiting.

## How to work with me

- Propose a plan before making changes.
- Keep changes small and focused on the request.
- Run the relevant tests after each change.
