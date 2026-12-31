# Hono API Architecture

`{{ project_name }}` separates the runtime-agnostic Hono app (`src/app.ts`) from server startup (`src/server.ts`) so routes run seamlessly on Bun or Node.js and can be tested in-process via `app.request(...)`.

## Directory Map

- `src/app.ts` — Hono router, middleware, and error handler registration.
- `src/server.ts` — Runtime bootstrap (Bun export + `@hono/node-server` fallback).
- `src/lib/env.ts` — Zod-validated environment config.
- `src/lib/logger.ts` — Pino structured logger.
- `src/middleware/error.ts` — Typed `HttpError` and `ZodError` handler.
