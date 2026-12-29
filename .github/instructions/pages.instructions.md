---
applyTo: "pages/**/*.page.ts"
---

# Page object rules

## Locators and waiting

- Prefer locators in this order: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`, then `getByTestId`.
- Some elements don't have role, label or placeholder, or violent to another element, need to have a fallback to element id
- Do not use XPath selectors or styling classes as locators.
- Never use `waitForTimeout`. Rely on Playwright auto-waiting and web-first behavior.

## Page object structure and naming

- Name page object files `<feature>.page.ts` and their classes `<Feature>Page` (for example, `LoginPage` in `login.page.ts`).
- Declare locator properties as `readonly`.
- Name methods for business actions, such as `login()`.
- Keep assertions (`expect`) in tests, not in page objects.
