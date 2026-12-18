# OptiRoute

OptiRoute is a route discovery and booking application with a Spring Boot API and React frontend. It is being improved in controlled phases.

## Stack
- Java 17, Spring Boot 3, Spring Security, JWT
- MySQL 8, Spring Data JPA, Redis
- React, Vite, Axios
- Docker Compose

## Start the production-like local stack (Windows PowerShell)
1. Ensure Docker Desktop is running and `.env` is configured locally. Never commit `.env`.
2. Run `./scripts/start.ps1 -Build -Detached` from the project root.
3. Inspect services with `./scripts/status.ps1`; follow logs with `./scripts/logs.ps1 backend`.
4. Stop containers without removing database data using `./scripts/stop.ps1`.

Never run `docker compose down -v`; the Compose stack uses the persistent `mysql_data` volume.

## Development checks
- Frontend: from `frontend`, run `npm ci`, `npm run dev`, `npm run lint`, and `npm run build` as needed.
- Backend: from `backend`, run `mvn verify` (Java 17 required).
- CI workflow: `.github/workflows/ci.yml` runs frontend lint/build and backend Maven verify.

## Security and AI
Read [SECURITY.md](SECURITY.md) before deploying. Payment status is currently simulated and must not be treated as verified real payment. AI design and trust boundaries are in [AI_RECOMMENDATION_DESIGN.md](AI_RECOMMENDATION_DESIGN.md); current route recommendations remain deterministic.

## Project status
See [sam.md](sam.md) for the living specification and owner notes, and [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md) for phased work. No deployment or real payment processing is claimed.
