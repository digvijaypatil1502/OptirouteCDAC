# OptiRoute Versioning and Rollback

## Version 1 baseline
- Snapshot path: `C:\Projects\OptiRoute\OptiRoute-v1`
- Captured: 2026-12-18 12:08 local time.
- Snapshot includes project source, docs, CI, Docker scripts, and current UI changes.
- Snapshot deliberately excludes `.env`, `.git`, `node_modules`, Maven `target`, and frontend `dist`.
- The active development folder remains `C:\Projects\OptiRoute\OptiRoute-main`.
- No Git repository exists in either project or parent folder, so this is a filesystem checkpoint rather than a Git tag/branch.

## Version 2 workstream
The active project folder is the V2 worktree. Changes after the V1 snapshot belong to V2. Keep V1 untouched. The existing MySQL volume is outside source snapshots and is not changed by version rollback.

### V2 objectives
1. Product: complete responsive UI polish across all core pages and fix screenshot-verified layout defects.
2. Security: payment ownership/state integrity, non-deceptive demo payment UX, reset-token design, safe errors, rate limiting, admin DTOs, and security tests.
3. AI: optional explainable recommendations over validated route candidates with deterministic fallback, evaluation fixtures, and no fabricated prices/availability/booking confirmations.
4. Development: reliable Windows startup, Vite/Spring dev workflow, CI, health checks, dependency/secret scanning, and clear runbooks.
5. Data/reliability: migration-managed schema and currency/capacity correctness only after compatibility review.

## Rollback procedure
1. Stop V2 containers safely with `scripts/stop.ps1` if desired. This does not delete volumes.
2. Restore source files from `C:\Projects\OptiRoute\OptiRoute-v1` into `C:\Projects\OptiRoute\OptiRoute-main`, excluding `.env` and generated directories. Never copy the V1 snapshot's absent `.env` over the active environment.
3. Rebuild/restart using `scripts/start.ps1 -Build -Detached`.
4. Do not restore/delete/recreate MySQL volumes as part of code rollback. Database schema/data changes require a separate reviewed rollback plan.

## Checkpoint rule
Before any V2 change that alters persisted schema, authentication, payment or booking lifecycle, record the data impact and preserve a new checkpoint. Keep `sam.md` owner notes intact and separate from timestamped logs.
