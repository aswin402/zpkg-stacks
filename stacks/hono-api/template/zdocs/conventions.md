# API Conventions

Keep handlers thin, typed, and fail-fast on bad input.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| Explicit `CORS_ORIGINS` allowlist with `credentials: true` | `cors({ origin: '*', credentials: true })` | Wildcard origin with credentials violates CORS and breaks browser auth |
| Throw `new HttpError(404, "...")` or validate with Zod | Ad-hoc `try/catch` returning raw `err.message` | Prevents internal stack/DB leaks and standardizes JSON errors |
| Test routes with `await app.request("/health")` | Binding live ports in unit tests | Keeps test runs fast and race-free |
