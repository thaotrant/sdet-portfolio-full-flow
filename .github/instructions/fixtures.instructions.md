---
applyTo: "fixtures/**/*.ts"
---

# Fixture rules

- Use Playwright fixtures for shared setup and teardown that tests actually need.
- Keep fixtures isolated, typed, and safe for parallel execution.
- Release resources created by a fixture and do not expose secrets in logs.
