---
applyTo: "data/**/*.ts"
---

# Test data rules

- Use synthetic data only; never commit credentials, tokens, or personal data.
- Generate independent data for tests that create or modify records.
- Keep shared data typed and avoid coupling tests through mutable state.
