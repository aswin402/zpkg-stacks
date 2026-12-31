# Blood Stdlib & Packages

- **`std.sys.Host`** — Real filesystem, stdio, env, and process handlers (swappable with `MemFs` / `Stdio.Capture` in tests).
- **`std.json`** — Built-in JSON `Writer`, `Value`, and `@derive(std.Json)`.
- **Official packages:** Add `pkg/cli`, `pkg/toml`, `pkg/http`, `pkg/bsqlite`, `pkg/tui`, or `pkg/mcp` in `package.blood` rather than reimplementing parsers or protocols.
