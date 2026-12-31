# Rust CLI Architecture

`{{ project_name }}` separates argument parsing (`src/cli.rs`), testable command execution (`src/lib.rs`), and process wiring (`src/main.rs`).

## Layout

- `src/main.rs` — Initializes `tracing_subscriber` on stderr, parses args, and prints command output to stdout.
- `src/cli.rs` — Clap `#[derive(Parser)]` CLI schema.
- `src/lib.rs` — Pure command dispatch returning `anyhow::Result<String>` for fast in-process tests.
