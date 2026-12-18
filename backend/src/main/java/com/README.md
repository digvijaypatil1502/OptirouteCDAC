# OptiRoute

OptiRoute is a route discovery and booking application with a Spring Boot API and React frontend. This repository snapshot is being upgraded in controlled phases.

## Stack
- Java 17, Spring Boot 3.2, Spring Security, JWT
- MySQL, Spring Data JPA, Redis
- React 19, Vite, Axios
- Docker Compose

## Local setup
1. Install Java 17+, Node.js 20+, npm, and Docker Compose.
2. Copy `.env.example` to `.env`. Replace all `CHANGE_ME` values. Generate a JWT secret using `openssl rand -base64 64`.
3. Run `docker compose up --build`.
4. Frontend: http://localhost:3001. Backend: http://localhost:8080.
5. Do not use demo seed credentials or sample SQL data in a production environment. The app no longer creates an administrator using a hardcoded fallback.

## Upgrade status
See [UPGRADE_PLAN.md](UPGRADE_PLAN.md) and [SECURITY.md](SECURITY.md). Phase 1 applies a first security baseline. Build and runtime verification is still pending because Maven, Docker, and the Vite CLI dependencies were unavailable in the execution environment.

## Important
This is an educational/demo booking application, not a production payment processor. Payment-provider verification, secure password-reset tokens, database migrations, rate limiting, monitoring, and full automated tests are still required before production use.
