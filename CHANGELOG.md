# Changelog

All notable changes to **zpkg-stacks** are documented in this file.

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
