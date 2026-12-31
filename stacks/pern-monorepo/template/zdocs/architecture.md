# Monorepo Architecture

`{{ project_name }}` organizes backend, frontend, and shared Zod schemas into three workspaces:

- `packages/shared/` — Shared Zod schemas and TypeScript domain contracts.
- `apps/api/` — Hono 5 API with Drizzle ORM and PostgreSQL.
- `apps/web/` — React 19 + Vite 8 (Rolldown) + Tailwind CSS v4 frontend.
- `docker-compose.yml` — Local PostgreSQL 17 service with healthcheck.
