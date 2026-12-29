---
applyTo: "playwright.config.ts"
---

# Playwright configuration rules

- Keep API tests in the API project and E2E tests in the browser projects.
- Configure service addresses through environment variables with local defaults.
- Use built-in reporters and traces; do not capture secrets in diagnostics.
- Keep CI and local execution deterministic and document configuration changes.
