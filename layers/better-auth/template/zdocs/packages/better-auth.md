# Better Auth

Authentication server (`src/lib/auth.ts`) and browser client (`src/lib/auth-client.ts`).

## Integration Steps

1. Generate a 32+ byte secret (`openssl rand -base64 32`) and set `BETTER_AUTH_SECRET` in `.env`.
2. Attach your database adapter (e.g., `drizzleAdapter(db, { provider: "pg" })` from `better-auth/adapters/drizzle`) inside `src/lib/auth.ts`.
3. Mount `auth.handler` on `/api/auth/*` in your Hono or Next.js router.

## Pitfalls

- Never fall back to a literal string like `"dev-secret"` when `BETTER_AUTH_SECRET` is unset.
- Always configure explicit `trustedOrigins` in production when frontend and API share different origins.
