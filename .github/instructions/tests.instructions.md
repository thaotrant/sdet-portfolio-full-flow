---
applyTo: "tests/e2e/**/*.spec.ts"
---

# End-to-end test rules

## Locators and waiting

- Prefer locators in this order: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`, then `getByTestId`.
- Do not use XPath selectors or styling classes as locators.
- Never use `waitForTimeout`. Rely on Playwright auto-waiting and web-first assertions, such as `await expect(locator).toBeVisible()`.

## Test structure and naming

- Name spec files `<feature>.spec.ts`.
- Title tests using the pattern `should <result> when <condition>`.
- Give each test its own synthetic data; do not rely on state created by another test.
- Tests must be independent and safe to run in parallel.
- Keep each test's flow linear: do not use `if` statements or loops in tests.
- Every test must include a visible, user-facing `expect` assertion.
- Use `@smoke` and `@regression` tags to categorize tests where appropriate.
