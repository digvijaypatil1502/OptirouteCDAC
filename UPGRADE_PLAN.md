# OptiRoute upgrade plan

## Phase 1 — Security baseline
- [x] Remove public debug endpoint that exposed user records.
- [x] Remove hardcoded default admin credentials.
- [x] Remove wildcard controller CORS declarations; centralize explicit origin allowlist.
- [x] Require environment-provided database and JWT secrets.
- [x] Stop logging authentication identifiers and user-table contents.
- [x] Exclude password and security-answer fields from JSON output.
- [x] Disable startup SQL seeding and SQL statement logging.
- [ ] Verify complete backend and frontend builds and local Docker startup.

## Phase 2 — Correctness and data integrity
- [ ] Add automated tests for auth, route ranking, booking, and payment state transitions.
- [ ] Replace floating-point monetary values with `BigDecimal` and add database constraints.
- [ ] Verify payment ownership and implement provider-signed webhook flow or clearly isolate demo payments.
- [ ] Replace security-question password reset with expiring, one-time reset tokens.
- [ ] Introduce Flyway migrations and production schema validation.
- [ ] Add pagination and DTOs to admin endpoints.

## Phase 3 — Architecture and performance
- [ ] Replace field injection with constructor injection.
- [ ] Optimize route candidate retrieval and eliminate unnecessary full-table scans.
- [ ] Add structured logging, health/readiness checks, metrics, and trace correlation.
- [ ] Add rate limits and abuse protection to authentication and public search endpoints.

## Phase 4 — AI-assisted route recommendations
- [ ] Keep deterministic route scoring as a predictable baseline.
- [ ] Add an explainable recommendation layer using travel time, cost, transfers, reliability, and user preferences.
- [ ] Add evaluation fixtures and compare recommendations against the deterministic baseline.
- [ ] Make AI optional with deterministic fallback; never allow AI output to bypass validation or pricing rules.

## Phase 5 — Delivery
- [ ] Docker Compose developer profile with non-root application user.
- [ ] GitHub Actions: backend tests, frontend lint/build, dependency and secret scanning.
- [ ] Deploy to Cloud Run with managed secrets and managed database/cache services.
