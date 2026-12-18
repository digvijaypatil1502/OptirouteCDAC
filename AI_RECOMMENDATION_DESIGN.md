# OptiRoute AI Recommendation Design

## Product goal
Offer explainable route recommendations that help travelers compare time, price, transfers, and personal preferences. Recommendations must be grounded in the application's route data.

## Trust boundaries
- Deterministic route search remains the source of route candidates, fare, duration, capacity, and booking confirmation.
- Optional AI may rank or explain only the candidate set supplied by the backend. It cannot add routes, change fares, invent availability, or confirm bookings.
- AI output is treated as untrusted input: validate candidate IDs against the candidate set, validate score bounds and explanation length, and discard malformed output.
- If the provider is unavailable, disabled, times out, or returns invalid output, return deterministic ranking without blocking search.
- Provider credentials belong only in environment/secret storage; never in frontend bundles or source control.

## Proposed architecture
1. `RouteService` obtains and validates candidate routes using conventional business logic.
2. A recommendation interface accepts route candidates and normalized user preferences.
3. Deterministic implementation remains default and provides a stable baseline.
4. Optional provider adapter returns ordering/explanations for existing candidate IDs only.
5. Response DTO carries route facts from backend data plus an explanation and recommendation mode (`deterministic` or `assisted`).
6. Cache keys include every preference/provider mode that affects ranking; do not cache private user preferences in shared cache without a privacy review.

## Evaluation and rollout
- Keep fixed route fixtures for cost/time tradeoffs, ties, missing values, provider failure, and malicious/invalid outputs.
- Compare assisted ranking against deterministic baseline; measure validity, preference fit, latency, and fallback behavior.
- Start disabled by default behind configuration. Enable only after evaluation and privacy review.
- Do not send personal identifiers or unnecessary profile data to an AI provider.

## Status
Design only. No provider, key, dependency, or AI code has been added. The app's current deterministic route scoring remains active.
