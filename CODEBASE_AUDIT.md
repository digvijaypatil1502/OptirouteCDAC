# Codebase Audit

Assessment date: 2026-12-18. Findings are based on source/config inspection. No application build, tests, Docker startup, or live endpoint checks were run. `.env` contents were not inspected.

## Current functionality
Verified: registration/login, JWT request authentication, admin login, route suggestions with weighted cost/time ranking, route caching, booking create/list, simulated payment lifecycle, user profile operations, admin user/route management, Vite React UI pages for login/register/search/profile/bookings/payment/admin, and Compose services for MySQL/Redis/backend/frontend.

## Verified architecture and strengths
- Layered Spring MVC application with JPA repositories and separate services.
- BCrypt password encoder; JWT secret and DB credentials come from environment placeholders.
- Explicit CORS allowlist; stateless session policy; ADMIN URL role restriction.
- Compose persists MySQL in a named volume and binds MySQL/Redis ports to loopback.
- API responses include DTOs for booking responses and user profile responses.
- SECURITY.md accurately flags demo payment and security-question recovery limitations.

## Verified concerns
### Critical security / correctness
- `PaymentController` exposes initiate/confirm/fail/retry below `/api/payment`; SecurityConfig only explicitly permits auth/docs/OPTIONS and then requires authentication, but it has no ownership or role rule for payments. Any authenticated user can address payment IDs, and confirm/fail accept IDs without checking the caller or provider signature. This is a high-impact authorization flaw in the demo flow.
- `BookingService.createBooking` immediately creates status `CONFIRMED`, independent of payment state. This can represent an unpaid booking as confirmed.
- Password recovery uses security-question endpoints; questions are retrievable by email and reset behavior is based on an answer, enabling account discovery/weak recovery.
- User and Admin endpoints serialize JPA entities for admin lists/routes; password fields are ignored, but entity exposure risks leaking or coupling data fields.
- `spring.jpa.hibernate.ddl-auto: update` permits runtime schema mutation rather than controlled migrations.
- `Booking`, `DirectRoute`, and `Payment` store currency amounts in `Double`.
- Booking segment capacity check reads confirmed rows then inserts without visible locking/atomic capacity enforcement; concurrent bookings can overbook.

### Architecture and quality
- Field injection remains widespread across controllers/services.
- Controllers frequently catch broad exceptions and return inconsistent raw strings / status codes, obscuring error semantics.
- Route search loads all direct routes and scans their stops in memory; scalability depends on route data volume.
- Route matching is prefix-based and route pricing/duration is prorated by stop-count ratio, an approximation not grounded in stored per-stop distance/time fields.
- No backend test source tree found; frontend package scripts have lint/build only, no test script.
- Compose Dockerfiles use `mvn clean package -DskipTests` and `npm install`; runtime images/users and dependency reproducibility deserve review.
- No Compose development override, healthcheck for backend/frontend, or explicit Vite proxy/port config was present in inspected files. `vite.config.js` is minimal.

## UI/UX
Verified structural concern: `App.jsx` renders a global header above route content while `DashboardLayout` adds a sidebar; CSS positions sidebar at fixed header offsets and uses separate responsive offsets. This coupling is brittle and aligns with reported overlap risk. `App.css` is a dense collection of broad overrides, making page-specific layout and form alignment harder to maintain. Search page and auth/admin page details need focused visual/runtime review. Mobile rules exist but have not been exercised in a browser.

## Unknowns / assumptions
- Actual container status, local ports, current Vite workflow, database contents, and runtime behavior were not checked.
- Git status is unavailable because this checkout contains no `.git` directory.
- No claim is made about deployment configuration beyond the included Compose/Dockerfiles.
