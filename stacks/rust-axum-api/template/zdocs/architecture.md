# Axum API Architecture

`{{ project_name }}` separates router construction (`src/lib.rs`) from TCP binding and signal handling (`src/main.rs`).

## Layout

- `src/lib.rs` — `AppState`, `build_router`, `TraceLayer`, `TimeoutLayer`, and in-process `tower::ServiceExt::oneshot` tests.
- `src/error.rs` — Typed `AppError` implementing `IntoResponse` (logs internal failures without leaking details).
- `src/main.rs` — Env-driven `HOST`/`PORT` bind and graceful Ctrl-C shutdown.
