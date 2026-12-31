# Tauri & IPC Conventions

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| Typed `src/lib/ipc.ts` wrappers calling `invoke<T>()` | Scattering raw `invoke("cmd")` strings across React components | Keeps Rust↔TS IPC contracts centralized |
| Explicit CSP in `tauri.conf.json` | `"csp": null` | Prevents XSS escalation inside desktop webviews |
| Return `Result<T, String>` from `#[tauri::command]` | `.unwrap()` on IPC inputs | Avoids terminating the desktop app on invalid arguments |
