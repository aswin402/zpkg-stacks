# Rust CLI Conventions

Enforce clean error propagation and zero panics on user input.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| `Result<T>` with `.context("...")` | `.unwrap()` on I/O or parsing | `unwrap_used = "deny"` prevents user-facing panics |
| `tracing::info!(...)` to stderr | Mixing logs into stdout | Keeps piped/JSON stdout machine-parseable |
| `cargo clippy --all-targets -- -D warnings` | Ignoring compiler warnings | Catches dead code and idiom issues early |
