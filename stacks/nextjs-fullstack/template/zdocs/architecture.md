# Next.js 16 App Router Architecture

`{{ project_name }}` uses Next.js 16 with Rust-backed Turbopack dev/build bundling and React Server Components by default.

## Directory Map

- `src/app/` — App Router pages, layouts, and `api/` Route Handlers.
- `src/lib/env.ts` — Zod-validated environment schema.
- `src/lib/logger.ts` — Structured Pino JSON logger (pretty in dev, JSON in prod).
- `src/db/` — Drizzle PostgreSQL client and schema (when `drizzle-postgres` layer is enabled).
