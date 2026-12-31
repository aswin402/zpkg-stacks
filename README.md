<a id="readme-top"></a>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.jpg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.jpg">
  <img alt="zpkg-stacks — Rust-Powered Composable Stacks & Layers" src="./assets/hero-dark.jpg" width="100%">
</picture>

<br /><br />

[![Release][release-shield]][release-url]
[![CI][ci-shield]][ci-url]
[![Stacks][stacks-shield]][quickstart-url]
[![Stars][stars-shield]][stars-url]
[![License][license-shield]][license-url]

</div>

---

### Modern, Rust-Powered Project Stacks & Composable Layers for `zpkg`

> *Stop repeating boilerplate setup or hardcoding templates inside your scaffolder — register this tap (or build your own alongside it) and ship production structure, Rust tooling, and `zdocs/` AI knowledge packs in seconds.*

**zpkg-stacks** is the curated public tap repository for [`zpkg`](https://github.com/aswin402/zpkg), providing **12 project stacks** and **12 composable layers** across TypeScript, Python, Rust, Tauri, Blood, and Flutter. Every stack is 100% parameterized (zero hardcoded names, credentials, or package managers), standardized on Rust-written developer tooling (Vite 8 Rolldown, Tailwind CSS v4 Oxide, Biome, Oxlint/Oxfmt, Next.js 16 Turbopack, `uv`, Ruff, `ty`, Granian, Pydantic v2 `pydantic-core`), real-world build-verified across all toolchains, and ships Blood-style `zdocs/` knowledge packs for Turn-1 AI agent grounding.

---

## Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Rust-Written Tooling Everywhere</h3>
      <p>JS/TS stacks run Vite 8 (Rolldown), Tailwind CSS v4 (Oxide), Turbopack, and selectable Biome or Oxlint+Oxfmt. Python stacks run <code>uv</code>, Granian (Rust ASGI), Ruff, <code>ty</code>, and Pydantic v2 (<code>pydantic-core</code>) — alongside native Rust Axum, Clap, Ratatui, Tauri 2, and Blood stacks.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Composable Bricks, Zero Duplication</h3>
      <p>Mix any stack with 12 standalone layers via <code>zpkg apply</code>: <code>biome</code>, <code>oxc-tooling</code>, <code>shadcn-ui</code>, <code>gsap-motion</code>, <code>drizzle-postgres</code>, <code>better-auth</code>, <code>redis-cache</code>, <code>s3-storage</code>, <code>mailer</code>, <code>docker</code>, <code>github-actions</code>, and <code>git-hygiene</code>.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Blood-Style <code>zdocs/</code> &amp; <code>[context]</code></h3>
      <p>Every stack and layer ships progressive-disclosure markdown guides (<code>architecture.md</code>, <code>conventions.md</code>, <code>packages.md</code>) and declarative <code>[context]</code> metadata so humans and AI coding agents stay aligned from Turn 1.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Zero Hardcoding &amp; Decentralized Taps</h3>
      <p>Nothing in this tap is hardcoded into <code>zpkg</code>. Users can register <code>aswin402/zpkg-stacks</code>, fork and customize it, or mix private company taps side by side while preserving 3-way Copier-style <code>zpkg update</code> upgrades.</p>
    </td>
  </tr>
</table>

---

## Quick Start

### Human Quick Start (30 Seconds)

```sh
# 1. Register this tap in zpkg (or pass gh:aswin402/zpkg-stacks//stacks/<name> directly)
zpkg tap add official gh:aswin402/zpkg-stacks

# 2. Browse all 12 stacks and 12 composable layers
zpkg list

# 3. Scaffold a project and apply any composable layer on top
zpkg new official/react-vite my-app
zpkg apply official/shadcn-ui --dir my-app
zpkg apply official/gsap-motion --dir my-app
```

Register your own private or custom tap right alongside this one:

```sh
zpkg tap add mine gh:your-org/your-stacks
zpkg list --tap mine
```

> [!TIP]
> Switch between Rust JS/TS linters at scaffold time (`-v linter=oxc` or `-v linter=biome`), or preview every file and command safely with `--dry-run`.

### For AI Coding Agents & LLMs

> [!NOTE]
> **Agent Entrypoint:** After scaffolding any stack from this tap, read `zpkg context --json` (paths, commands, approved packages, notes) and look up `zdocs/` topics on demand via `zpkg docs list`, `zpkg docs show <topic>`, or the `zpkg serve` MCP tools.

**One-Line Setup Prompt** *(paste into Claude Code, Antigravity, or Cursor)*:

```text
Register the zpkg tap gh:aswin402/zpkg-stacks as "official", scaffold official/hono-api into ./api with --yes, apply official/drizzle-postgres and official/redis-cache, then read `zpkg context` and `zdocs/INDEX.md` before writing any feature code.
```

**Connect via `zpkg serve` MCP Server**:

```json
{
  "mcpServers": {
    "zpkg": {
      "command": "zpkg",
      "args": ["serve", "--root", "."]
    }
  }
}
```

---

## Architecture & Composition Pipeline

```mermaid
flowchart LR
    A["catalog.toml<br/>24 Stacks &amp; Layers"] --> B["zpkg new / apply<br/>Post-Order Layer DFS"]
    B --> C["Deterministic Overlays<br/>json_merge / append / replace"]
    C --> D["Project Output<br/>Code + zpkg.json + zdocs/INDEX.md"]
```

| Stage | Scope | Strategy |
| :--- | :---: | :--- |
| Catalog Discovery | `catalog.toml` | Indexes 12 `kind = "project"` stacks and 12 `kind = "layer"` bricks with category and fuzzy search metadata |
| Layer Composition | `[[layers]]` | Resolves shared `git-hygiene`, `biome`/`oxc-tooling`, and optional feature layers before applying stack files |
| Knowledge Generation | `[docs]` + `[context]` | Merges paths, commands, approved packages, and topic links into `zdocs/INDEX.md` without overwriting `<!-- zpkg:local -->` notes |

---

## Catalog Overview

### Project Stacks (12)

| Stack | Rust-Powered Tooling / Core | Key Stack Components |
| :--- | :--- | :--- |
| **`react-vite`** | Vite 8 (Rolldown), Tailwind v4 (Oxide), Biome / Oxc | React 19, TanStack Query, React Router, Zustand, Zod, ThemeProvider |
| **`nextjs-fullstack`** | Next.js 16 (Turbopack), Tailwind v4, Biome / Oxc | React 19 App Router, Drizzle ORM, Zod, Pino, Health API |
| **`hono-api`** | Biome / Oxc | Hono 5 (Bun + Node), Zod 4, Pino, safe env-driven CORS, typed `HttpError` |
| **`pern-monorepo`** | Vite 8 (Rolldown), Tailwind v4, Biome | Monorepo (`apps/api`, `apps/web`, `packages/shared`), Hono, Drizzle PostgreSQL, Docker Compose |
| **`fastapi`** | `uv`, Granian (ASGI), Ruff, `ty`, Pydantic v2 (`pydantic-core`) | FastAPI, Async SQLAlchemy 2, Alembic, structlog, pure ASGI logging middleware |
| **`rust-cli`** | Rust 2024 | Clap 4 (derive), Anyhow, Tracing (stderr), Clippy `unwrap_used = "deny"` |
| **`rust-axum-api`** | Rust 2024 | Axum 0.8, Tokio, Tower-HTTP (`TraceLayer`, `TimeoutLayer`), Serde, graceful shutdown |
| **`rust-ratatui-tui`** | Rust 2024 | Ratatui 0.30, Crossterm, Color-Eyre, pure TEA Model/Message/Update loop |
| **`tauri-react`** | Tauri 2 (Rust), Vite 8 (Rolldown), Tailwind v4, Biome | Native Rust IPC backend + React 19 desktop webview + explicit CSP |
| **`blood-cli`** | Native Blood `v0.0.24` | `package.blood`, `std.sys.Host` capabilities, offline `Stdio.Capture` tests |
| **`flutter-riverpod`** | — | Flutter, Riverpod 3 (`NotifierProvider`), GoRouter 18, Dio 5, Material 3 themes, Logger |
| **`static-site`** | Vite 8 (Rolldown), Biome | Semantic HTML5, adaptive CSS custom properties, ES modules |

### Composable Layers / Bricks (12)

| Layer | Merge Strategy | What It Adds |
| :--- | :--- | :--- |
| **`git-hygiene`** | `append` / `skip_if_exists` | `.gitignore`, `.editorconfig`, SPDX `LICENSE` (MIT / Apache-2.0) |
| **`biome`** | `json_merge` | `@biomejs/biome` + `biome.json` (Tailwind v4 + `preset: "recommended"`) + `lint` / `format` / `check` scripts |
| **`oxc-tooling`** | `json_merge` | `oxlint` + `oxfmt` + `.oxlintrc.json` + `lint` / `format` scripts |
| **`shadcn-ui`** | `json_merge` / `skip_if_exists` | `components.json`, `cn()` utility (`clsx` + `tailwind-merge`), CVA, Radix Slot, accessible React 19 `Button` |
| **`gsap-motion`** | `json_merge` | `gsap`, `motion`, `lenis`, `SmoothScrollProvider`, reduced-motion-safe presets |
| **`drizzle-postgres`** | `json_merge` + `append` | `drizzle-orm`, `postgres`, `drizzle-kit`, `src/db/client.ts`, `schema.ts`, `.env.example` |
| **`better-auth`** | `json_merge` + `append` | `better-auth`, typed server & client helpers, fail-fast secret checks, `.env.example` |
| **`redis-cache`** | `json_merge` + `append` | `ioredis` singleton + atomic Lua rate limiter with bounded in-memory fallback |
| **`s3-storage`** | `json_merge` + `append` | `@aws-sdk/client-s3` + presigner (`src/lib/s3.ts`) supporting AWS S3, Cloudflare R2, MinIO, RustFS |
| **`mailer`** | `json_merge` + `append` | `nodemailer` lazy SMTP client (`src/lib/mailer.ts`) with env validation and typed `sendEmail()` |
| **`docker`** | `replace` / `skip_if_exists` | Non-root multi-stage `Dockerfile` (`bun`/`node`/`python`/`rust`), `.dockerignore`, `docker-compose.yml` |
| **`github-actions`** | `skip_if_exists` | Least-privilege `.github/workflows/ci.yml` parameterized for `ts`, `python`, `rust`, or `blood` |

---

## Configuration & Secrets Contract

> [!CAUTION]
> No template in this tap commits a `.env` file or hardcoded credentials. Every stack ships `.env.example` with placeholders only, and runtime configs fail fast when required secrets are missing.

| Environment Variable | Stacks / Layers | Default | Sensitive | Validation / Notes |
| :--- | :--- | :--- | :---: | :--- |
| `DATABASE_URL` | `drizzle-postgres`, `fastapi`, `pern-monorepo` | — | Yes | Required before opening DB connections; never commit real credentials |
| `BETTER_AUTH_SECRET` | `better-auth` | — | Yes | Must be at least 32 random bytes; throws at startup if shorter |
| `BETTER_AUTH_URL` | `better-auth` | `http://localhost:3000` | No | Canonical public auth origin URL |
| `REDIS_URL` | `redis-cache` | `redis://localhost:6379` | Yes | Redis connection URI (include password/TLS in production) |
| `S3_BUCKET` / `S3_ACCESS_KEY_ID` / `S3_SECRET_ACCESS_KEY` | `s3-storage` | — | Yes | Required for S3/R2/MinIO/RustFS object storage; set `S3_ENDPOINT` for non-AWS providers |
| `SMTP_HOST` / `SMTP_USER` / `SMTP_PASS` / `MAIL_FROM` | `mailer` | — | Yes | Required SMTP transport credentials; use Mailpit (`127.0.0.1:1025`) in local dev |
| `CORS_ORIGINS` | `hono-api`, `fastapi`, `pern-monorepo` | `http://localhost:5173` | No | Comma-separated explicit origin allowlist (never `*` with credentials) |
| `VITE_API_URL` | `react-vite`, `pern-monorepo` | `/api` | No | Public browser-safe API base URL |

---

## Deep-Dive Accordion

<details>
<summary><strong>Authoring &amp; Validating Your Own Stacks</strong></summary>
<br />

```sh
# Create a new stack inside this tap or your own tap repo
zpkg init-stack my-stack --dir ./stacks/my-stack

# Validate an entire catalog offline (manifests, templates, JSON/TOML, and zdocs/ links)
zpkg validate --catalog --offline .
```

Every stack in `catalog.toml` must pass `zpkg validate --catalog --offline .` with zero errors and zero warnings before merging.

</details>

<details>
<summary><strong>Using Stacks Without Registering a Tap</strong></summary>
<br />

You can scaffold any stack or apply any layer directly from GitHub without running `zpkg tap add`:

```sh
zpkg new gh:aswin402/zpkg-stacks//stacks/rust-axum-api my-api
zpkg apply gh:aswin402/zpkg-stacks//layers/docker --dir my-api -v runtime=rust -v port=8080
```

Pin to a specific tag or commit with `#v0.2.0`:

```sh
zpkg new gh:aswin402/zpkg-stacks//stacks/fastapi#v0.2.0 my-service
```

</details>

<details>
<summary><strong>Roadmap, Contributing &amp; FAQ</strong></summary>
<br />

- [x] Initial curated catalog (`v0.1.0`): 12 project stacks + 8 composable layers, 249 rendered files, 63 `zdocs/` guides
- [x] Real-world toolchain build verification + 4 new composable layers (`v0.2.0`): `shadcn-ui`, `s3-storage`, `mailer`, `github-actions` (24 total, 272 rendered files, 67 `zdocs/` guides)
- [ ] Additional composable layers (`otel-tracing`, `sentry-observability`, `playwright-e2e`)
- [ ] Additional project stacks (`astro-static`, `sveltekit-vite`, `go-chi-api`)

**Contributing:** Fork the repo, add or update a stack under `stacks/` or `layers/`, register it in `catalog.toml`, run `zpkg validate --catalog --offline .`, and open a pull request.

</details>

---

<div align="center">

![zpkg](https://img.shields.io/badge/zpkg-Tap%20Catalog-0d090a?style=for-the-badge&labelColor=0d090a&color=ff2414)
![Rust](https://img.shields.io/badge/Rust-Tooling%20%26%20Stacks-0d090a?style=for-the-badge&logo=rust&logoColor=ff8c42&color=0d090a)
![TypeScript](https://img.shields.io/badge/TypeScript-Vite%208%20%2F%20Next%2016-0d090a?style=for-the-badge&logo=typescript&logoColor=78dcff&color=0d090a)
![Python](https://img.shields.io/badge/Python-uv%20%2F%20Ruff%20%2F%20Granian-0d090a?style=for-the-badge&logo=python&logoColor=ffd07b&color=0d090a)
![Flutter](https://img.shields.io/badge/Flutter-Riverpod%203-0d090a?style=for-the-badge&logo=flutter&logoColor=5ee6b0&color=0d090a)

<br />

<sub>Built with Kurohi craftsmanship for <a href="https://github.com/aswin402/zpkg">zpkg</a> &middot; Distributed under the <strong>MIT License</strong> &middot; <a href="#readme-top">Back to top ↑</a></sub>

<br /><br />
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/footer-kurohi-sumie-waves-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/footer-kurohi-sumie-waves-light.png">
  <img alt="Kurohi Sumi-e Ink & Watercolor Waves Footer" src="./assets/footer-kurohi-sumie-waves-dark.png" width="100%">
</picture>

</div>

<!-- MARKDOWN LINKS & IMAGES -->
[release-shield]: https://img.shields.io/github/v/release/aswin402/zpkg-stacks?style=for-the-badge&labelColor=0d090a&color=ff2414&include_prereleases
[release-url]: https://github.com/aswin402/zpkg-stacks/releases
[ci-shield]: https://img.shields.io/github/actions/workflow/status/aswin402/zpkg-stacks/ci.yml?style=for-the-badge&labelColor=0d090a&color=5ee6b0&label=CI
[ci-url]: https://github.com/aswin402/zpkg-stacks/actions
[stacks-shield]: https://img.shields.io/badge/CATALOG-12%20Stacks%20%2B%2012%20Layers-ff8c42?style=for-the-badge&labelColor=0d090a
[quickstart-url]: #quick-start
[stars-shield]: https://img.shields.io/github/stars/aswin402/zpkg-stacks?style=for-the-badge&labelColor=0d090a&color=ffd07b
[stars-url]: https://github.com/aswin402/zpkg-stacks/stargazers
[license-shield]: https://img.shields.io/github/license/aswin402/zpkg-stacks?style=for-the-badge&labelColor=0d090a&color=78dcff
[license-url]: ./LICENSE
