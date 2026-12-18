# Security notes

## Current baseline
- JWT signing material is read from `JWT_SECRET`; there is no committed fallback secret.
- Database credentials are read from environment variables. Docker Compose creates a dedicated application user rather than using MySQL root for the application.
- CORS is centralized and restricted to the comma-separated `CORS_ALLOWED_ORIGINS` allowlist.
- Public user-dump/debug route has been removed.
- The insecure `admin/admin123` fallback provisioning path has been removed. Admin accounts must be provisioned through a controlled process.
- User passwords and security answers are excluded from JSON serialization; authentication and profile debug logging no longer emits identifiers or stored user data.
- SQL initialization on every application startup and SQL statement logging are disabled.

## Local setup
1. Copy `.env.example` to `.env`.
2. Replace every `CHANGE_ME` value with unique secrets. Generate a JWT secret with `openssl rand -base64 64`.
3. Start with `docker compose up --build`.
4. Never commit `.env`, database dumps, credentials, or production secrets.

## Important limitations before production
- Password recovery still uses security questions. Replace this with expiring, single-use, email-delivered reset tokens before production.
- Payment confirmation currently represents an application-level/demo state transition, not a verified payment-provider webhook. Do not use it to collect real money until provider signature verification, idempotency, ownership checks, and reconciliation are implemented.
- Database schema evolution is not yet managed by Flyway/Liquibase. Add versioned migrations before switching Hibernate to `validate`.
- Rate limiting, audit events, secret rotation, dependency scanning, and integration tests remain in the hardening backlog.
