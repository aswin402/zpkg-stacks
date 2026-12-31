# Next.js & Backend Conventions

Keep server/client boundaries explicit and validate all external inputs.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| Server Components by default; `"use client"` at leaf widgets | Top-level `"use client"` on layouts/pages | Keeps bundle size small and data fetching server-side |
| `const { id } = await params` | Synchronous `params.id` | Next.js 16 dynamic APIs are async |
| Zod-validated `src/lib/env.ts` | Unchecked `process.env.FOO!` | Fails fast with clear diagnostics on misconfiguration |
| Pino structured logging (`logger.info({ userId }, "msg")`) | `console.log` in API routes | Produces machine-parseable production logs |
