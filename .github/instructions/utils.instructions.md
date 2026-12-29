---
applyTo: "utils/**/*.ts"
---

# Utility rules

- Add reusable, typed helpers only when they serve multiple test flows.
- Surface failures rather than swallowing errors or returning success-shaped defaults.
- Do not log secrets or sensitive data; prefer Playwright's built-in reporting and traces.
