# Instructions for AI coding sessions

## Project conventions
- Work within the existing Spring Boot 3 / Java 17 backend and React/Vite frontend. Preserve repository structure and Git history.
- Inspect actual implementation before proposing architectural changes. Keep changes focused and reviewable; avoid unrelated refactors and unnecessary dependencies.
- Use constructor injection for new or touched Spring components where practical. Use request/response DTOs at API boundaries and validate user input.
- Keep deterministic route calculation as the baseline. Any future AI feature must be optional, validated, explainable, and must not invent availability, fares, or confirmations.

## Security and data
- Never read, print, overwrite, or commit `.env`; never expose credentials, JWT signing material, or database secrets.
- Do not weaken authentication, authorization, validation, password hashing, or CORS controls. Review ownership checks for user-specific bookings and payments.
- Treat current payment endpoints as demo state transitions, not a real payment integration.
- Use `BigDecimal` for monetary values in new or changed money logic. Consider schema migration and data compatibility before changing persisted fields.
- Do not alter database data or schema behavior without explaining data impact first. Prefer versioned migrations for schema evolution.

## Docker safety
- Never run `docker compose down -v`, remove named volumes, or replace the existing database.
- Preserve `mysql_data` and existing container data. Do not run destructive SQL or recreate services with data loss risk.
- For ordinary frontend edits, use Vite rather than rebuilding Docker images when the development workflow is available.
- Keep development and production-like configurations separate.

## Verification and reporting
- Run only builds/tests explicitly requested or needed by the user; report exact commands and outcomes. Never claim unexecuted checks passed.
- Inspect Git status before edits when Git metadata is available and preserve pre-existing user changes.
- Report modified files and material risks. Distinguish code-verified findings from assumptions or environment blockers.
- Do not start a roadmap phase until the user approves it.
