# Tauri 2 Desktop Architecture

`{{ project_name }}` pairs a native Rust core (`src-tauri/`) with a React 19 + Vite 8 (Rolldown) UI (`src/`).

## Layout

- `src-tauri/src/lib.rs` — Registered `#[tauri::command]` IPC handlers and unit tests.
- `src-tauri/tauri.conf.json` — Window geometry, strict Content Security Policy, and bundle identifier (`{{ bundle_identifier }}`).
- `src/lib/ipc.ts` — Typed wrappers around `@tauri-apps/api/core` `invoke`.
