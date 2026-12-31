# Changelog

All notable changes to **zpkg-stacks** are documented in this file.

## [0.2.0] - 2026-12-31

### Added
- **4 New Composable Layers (`kind = "layer"`):**
  - `shadcn-ui` — Tailwind CSS v4 + React 19 foundation (`components.json`, `cn()` utility via `clsx` + `tailwind-merge`, `class-variance-authority`, `@radix-ui/react-slot`, and accessible `Button` primitive)
  - `s3-storage` — Vendor-neutral S3-compatible object storage (`@aws-sdk/client-s3` + presigner) supporting AWS S3, Cloudflare R2, MinIO, and RustFS with fail-fast env validation
  - `mailer` — Transactional SMTP client (`nodemailer` + `@types/nodemailer`) with env-validated lazy transporter and typed `sendEmail()`
  - `github-actions` — Least-privilege `.github/workflows/ci.yml` parameterized for `ts`, `python`, `rust`, or `blood` profiles using Node-24-ready actions
- **Full Real-World Toolchain Verification:** Every project stack and layer was scaffolded, dependency-installed, linted, typechecked, built, and unit-tested against live Bun, `uv`, Cargo, Blood, and Flutter toolchains.

### Fixed
- **`biome` layer (`biome.json`):** Updated schema to `2.6.12`, migrated deprecated `rules.recommended` to `rules.preset = "recommended"`, enabled `css.parser.tailwindDirectives = true` for Tailwind v4 `@theme` directives, and excluded build output directories (`dist`, `.next`, `build`, `coverage`, `target`) so `biome lint .` works cleanly even before `git init`.
- **`react-vite`:** Added `src/vite-env.d.ts` so `import.meta.env` passes strict `tsc --noEmit`; switched `build` script to `tsc --noEmit && vite build`.
- **`nextjs-fullstack`:** Updated `tsconfig.json` (`jsx: "react-jsx"` and `.next/dev/types/**/*.ts`) for Next.js 16 Turbopack compatibility.
- **`hono-api`:** Upgraded `@hono/node-server` to `^2.2.0` to match `hono@^5.0.7` with zero peer-dependency warnings.
- **`pern-monorepo`:** Added `tsconfig.base.json`, per-workspace `tsconfig.json` files (`packages/shared`, `apps/api`, `apps/web`), root `typescript` devDependency, and `apps/web/src/vite-env.d.ts` so root `typecheck` passes cleanly across all workspaces.
- **`tauri-react`:** Added `tsconfig.json` and `src/vite-env.d.ts` so `tsc --noEmit && vite build` succeeds out of the box.
- **`fastapi`:** Fixed Ruff import order and line length (`app/core/logger.py`, `app/db/session.py`), removed deprecated `ORJSONResponse` in favor of FastAPI/Pydantic v2's native Rust `pydantic-core` JSON serialization (`ty check` passes with 0 diagnostics), and configured `pythonpath = ["."]` + `asyncio_default_fixture_loop_scope = "function"` so `uv run pytest` passes with 0 warnings.
- **`rust-axum-api`:** Replaced deprecated `TimeoutLayer::new` with `TimeoutLayer::with_status_code(StatusCode::REQUEST_TIMEOUT, ...)` so `cargo clippy --all-targets -- -D warnings` passes cleanly.
- **`rust-ratatui-tui`:** Updated `crossterm` to `0.29` to match `ratatui 0.30` and eliminate duplicate crate compilation.
- **CI Workflow:** Upgraded `actions/checkout` to `v7` with minimal `contents: read` permissions.

## [0.1.0] - 2026-12-31

### Added
- **12 Zero-Hardcoded Project Stacks** (migrated, cleaned, and modernized from `onpkg` plus new native Rust, Tauri, and Blood stacks):
  - `react-vite` — React 19 + Vite 8 (Rolldown) + Tailwind CSS v4 (Oxide) + selectable Biome / Oxlint+Oxfmt + TanStack Query + React Router + Zustand + Zod
  - `nextjs-fullstack` — Next.js 16 (Turbopack) + React 19 + Tailwind CSS v4 + Biome/Oxc + Drizzle ORM + Zod + Pino
  - `hono-api` — Hono 5 (Bun + Node) + Zod 4 + Pino + safe env-driven CORS + Biome/Oxc
  - `pern-monorepo` — Full-stack TypeScript monorepo (Hono API + React 19 + Vite 8 + Tailwind v4 + Drizzle PostgreSQL + shared Zod contracts)
  - `fastapi` — FastAPI + `uv` + Granian (Rust ASGI) + Ruff + `ty` + Pydantic v2 + `orjson` + Async SQLAlchemy 2 + Alembic + structlog + pure ASGI logging middleware
  - `rust-cli` — Rust 2024 + Clap 4 (derive) + Anyhow + Tracing
  - `rust-axum-api` — Rust 2024 + Axum 0.8 + Tokio + Tower-HTTP + Serde + graceful shutdown
  - `rust-ratatui-tui` — Rust 2024 + Ratatui 0.30 + Crossterm + Color-Eyre TEA architecture
  - `tauri-react` — Tauri 2 (Rust core) + React 19 + Vite 8 + Tailwind v4 + Biome + typed IPC
  - `blood-cli` — Native Blood (`v0.0.24`) CLI starter with `Host` capabilities and offline tests
  - `flutter-riverpod` — Flutter + Riverpod 3 + GoRouter 18 + Dio 5 + Material 3 themes (fully parameterized, zero legacy hardcoding)
  - `static-site` — Semantic HTML5 + modern CSS + ES modules + Vite 8 + Biome
- **8 Composable Layers / Bricks** (`kind = "layer"`):
  - `git-hygiene`, `biome`, `oxc-tooling`, `gsap-motion`, `drizzle-postgres`, `better-auth`, `redis-cache`, `docker`
- **Blood-Style `zdocs/` & `[context]`** across all 20 stacks and layers (63 curated markdown guides).
- **CI Hygiene Workflow** validating `catalog.toml`, every `stack.toml`, and rejecting committed `.env` secrets.
