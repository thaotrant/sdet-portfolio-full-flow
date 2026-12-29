---
applyTo: "tests/api/**/*.spec.ts"
---

# API test rules

- Use Playwright's `request` fixture and the API project's configured base URL.
- Verify response status and relevant response data, including error cases where applicable.
- Use synthetic data, isolate tests, and clean up records created by a test.
- Never log credentials, tokens, or sensitive response bodies.
- Name specs `<feature>.spec.ts` and tests `should <result> when <condition>`.
- Use `@smoke` and `@regression` tags where appropriate.
