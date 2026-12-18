# OptiRoute Improvement Roadmap

This roadmap covers product quality, engineering workflow, security, AI, data integrity, operations, and delivery. Work is staged to protect existing user data. Database migrations and payment lifecycle changes require a reviewed compatibility plan before touching persistent data.

## Phase 1 — Product experience and cleanup
- Status: UI foundations in place; screenshot-driven sidebar correction completed. Remaining pages require responsive visual review.
- Scope: coherent interaction patterns across search, login/register, bookings, profile, payment, and admin; accessible errors/loading/empty states; remove only files proven unused.
- Acceptance: no layout overlap; keyboard/mobile behavior; no unrelated or user-data files removed.
- Verification: production frontend build, lint, visual review at desktop/tablet/mobile.

## Phase 2 — Development workflow and CI
- Status: PowerShell Docker start/status/log/stop helpers exist; CI workflow added.
- Scope: Vite/Spring DevTools development profile, reproducible Compose startup, backend/frontend checks, dependency/secret scanning, health checks, non-root runtime.
- Acceptance: development changes avoid rebuilding unrelated images; safe stop preserves MySQL volume; CI blocks broken builds; secrets remain external.
- Verification: clean CI run and documented local startup on Windows.

## Phase 3 — Security and account correctness (highest risk)
- Scope: ownership authorization for payments/bookings, eliminate client ability to claim simulated payment as settled, booking/payment state model, password recovery with expiring one-time tokens, rate limits, consistent safe authentication errors, admin response DTOs, audit-safe logging.
- Acceptance: cross-user access denied; no unauthenticated/providerless payment settlement; generic login failures avoid account enumeration but clearly instruct retry; reset tokens expire and are single use; no sensitive values in logs/responses.
- Data note: payment ownership requires a data-model migration or an equivalent persisted link. Design and back up/review migration before deployment; do not mutate the existing DB in-place without approval.
- Verification: security/service/controller tests, integration tests against disposable database, dependency and secret scanning.

## Phase 4 — Data and backend reliability
- Scope: Flyway migrations; BigDecimal conversion with compatibility; concurrent booking capacity enforcement; validation and centralized error responses; constructor injection; indexed/paginated route/admin queries; health/readiness and structured observability.
- Acceptance: repeatable fresh and upgrade migrations; currency precision preserved; no overbooking under concurrent requests; stable API errors; data exposure reviewed.
- Verification: migration tests with fixtures, concurrency tests, API contract tests, backend verify.

## Phase 5 — Explainable AI recommendations
- Status: design captured in `AI_RECOMMENDATION_DESIGN.md`; no provider or key added.
- Scope: optional preference-based ranking/explanations over deterministic route candidates only; validated outputs; deterministic fallback; evaluation fixtures.
- Acceptance: AI cannot invent routes, prices, availability, or booking confirmations; off/unavailable mode preserves standard route search; credentials external; minimal personal data.
- Verification: candidate validation, adversarial output cases, fallback/latency evaluation, ranking-quality comparison.

## Phase 6 — Delivery and operations
- Scope: deployment configuration, metrics/tracing, backups/restore procedure, vulnerability monitoring, CI release process.
- Acceptance: secrets managed outside images, persistent data recovery tested, environment-specific config, documented rollback.
- Verification: staging deployment, restore rehearsal, security review.

## Working rules
Preserve `.env`, database volumes, data, and user notes. Never run `docker compose down -v`. Keep `sam.md` current, timestamp changelog entries, and leave the owner's `My notes` section separate and unchanged. Report actual executed checks only.
