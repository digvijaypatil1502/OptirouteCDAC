# OptiRoute Project Context

## Repository state
Assessment date: 2026-12-18. This checkout contains backend/, frontend/, Docker Compose configuration, SQL seed files, SECURITY.md, and UPGRADE_PLAN.md. The expected project path is nested under the workspace. No Git metadata was present in the inspected checkout, so branch, commit, and working-tree state could not be verified. The `.env` file exists and was not read.

## Architecture
- Backend: Java 17, Spring Boot 3.2.3, Maven; layered controller/service/repository/model structure, Spring MVC, Spring Security, Spring Data JPA, Redis, MySQL 8, JWT via JJWT, springdoc OpenAPI.
- Frontend: React 19, JavaScript, Vite 7, React Router 7, Axios, lucide-react. Nginx serves production build.
- Infrastructure: Compose provisions MySQL (named `mysql_data` volume), Redis, backend and frontend. MySQL is bound to localhost port 3307; Redis to localhost 6379; API 8080 and frontend 3001.
- Local config references Vite dev server port only by documentation; `vite.config.js` contains no explicit port, proxy, or HMR configuration.

## Main flows
- Authentication: register/login and admin login return JWTs; request filter establishes authentication; stateless Spring Security protects all routes except registration/login, Swagger, and OPTIONS. BCrypt is configured.
- Route planning: authenticated `/api/routes/suggest` searches route stop sequences and ranks matching segments using weighted normalized duration and cost. Results are cacheable in Redis.
- Booking: authenticated users can create bookings and list their own bookings. Creation checks route capacity per segment against confirmed bookings.
- Payment: initiation, confirm, fail, and retry endpoints create/update application payment records. Current flow is simulated and does not call a provider.
- Profile/admin: profile CRUD for users; ADMIN routes list/manage users and routes, operator assignment, stops, and admin profile.

## Data model
Entities include User, Admin, Location, DirectRoute, RouteStop, Booking, and Payment. Relationships use JPA. Route prices and booking/payment amounts currently use Double. Hibernate is configured with `ddl-auto: update`. Seed SQL exists, but Spring SQL initialization is disabled.

## Notes
No backend test source tree was found. Frontend has lint/build scripts, but no test script. `SECURITY.md` and `UPGRADE_PLAN.md` describe prior security improvements and outstanding work; those statements were not independently treated as proof beyond inspected code.
