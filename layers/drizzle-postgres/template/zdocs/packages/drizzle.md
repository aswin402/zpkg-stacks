# Drizzle ORM & PostgreSQL

Typed PostgreSQL layer configured in `src/db/client.ts`, `src/db/schema.ts`, and `drizzle.config.ts`.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| `db.select().from(users).where(eq(users.id, id))` | Raw SQL string interpolation | Guarantees parameterized queries and full type safety |
| `sql` tagged template from `drizzle-orm` | Template literals with `sql.raw()` | Prevents SQL injection |
| `DATABASE_URL` in `.env` (untracked) | Hardcoding credentials in source files | Keeps secrets out of version control |
| `db:generate` + `db:migrate` | Hand-editing production schema | Keeps migrations reproducible across environments |
