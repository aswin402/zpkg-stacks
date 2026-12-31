# Monorepo Conventions

Enforce strict workspace boundaries and shared contract validation.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| Put shared DTO schemas in `packages/shared` | Duplicating interfaces in `apps/api` and `apps/web` | Single source of truth for runtime + static types |
| Use `docker compose up -d postgres` + `.env` from `.env.example` | Hardcoding DB passwords in source | Keeps credentials out of version control |
| Run root `biome check --write .` | Separate ESLint configs per workspace | Unified Rust-speed formatting across all packages |
