# SDET portfolio: Playwright testing

Playwright and TypeScript tests for the Conduit application, covering API and
end-to-end testing with page objects.

## Structure

- `tests/api/`: API tests, run once in the `api` project.
- `tests/e2e/`: browser tests, run in Chromium, Firefox, and WebKit.
- `pages/`: page objects for UI interactions and locators.
- `fixtures/`, `data/`, and `utils/`: optional shared fixtures, synthetic data,
  and helpers as the suite grows.
- `.github/instructions/`: path-specific Copilot guidance for each area.

## Setup

Use Node.js 20.12 or later to load local `.env` files.

Install the locked dependencies and browser binaries:

```sh
npm ci
npx playwright install
```

Start the Conduit UI and API separately before running their tests. By default,
the UI is at `http://localhost:3000` and the API is at
`http://localhost:3001/api`. Override them with `UI_BASE_URL` and
`API_BASE_URL` environment variables when needed. This repository does not
start the application. The existing Playwright example tests also require
access to `https://playwright.dev/`.

## Login credentials

Put a dedicated test account's email and password in the local `.env` file
(create it from `.env.example` if needed). The `.env` file is ignored by Git;
never commit credentials or enter them in `.env.example`. Existing environment
variables take precedence over values in `.env`, including in CI.

Playwright loads `.env` from the repository root automatically. In a test, use:

```ts
import { getLoginCredentials } from '../../utils/env';

const { email, password } = getLoginCredentials();
await loginPage.login(email, password);
```

The helper throws an error naming the missing variable if either value is
empty. Use a test account and avoid exposing its credentials in logs, test
attachments, or traces. The login test requires these variables locally and in
CI. Its trace is disabled to avoid recording credentials.

## Registration test data

Generate a new synthetic account for each registration test:

```ts
import { createRegistrationData } from '../../data/register.data';

const account = createRegistrationData();
await registerPage.register(account.username, account.email, account.password);
```

The generated email uses the reserved `example.invalid` domain. Do not put
real account credentials in the test data file. Tests that create accounts
should clean them up when the application supports it. The registration test
creates a real synthetic account on the configured service for each browser
run; it does not delete the account. Its trace is disabled to avoid recording
credentials.

## Run tests

```sh
npx playwright test
npx playwright test --project=api
npx playwright test --project=chromium
npx playwright test --grep '@smoke'
npx playwright show-report
```

The list reporter shows progress and the HTML report contains results.
Traces are captured on the first retry; retries are enabled in CI. Avoid
including secrets or sensitive data in logs, test attachments, and traces.
The existing GitHub Actions workflow runs the full suite and therefore requires
the Conduit services to be reachable in CI as well.
