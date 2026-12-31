# Blood CLI Architecture

`{{ project_name }}` separates process wiring (`src/main.blood`) from capability-scoped CLI dispatch (`src/cli.blood`) so every command is testable offline with `std.sys.Stdio.Capture` and `std.sys.MemFs`.

## Layout

- `package.blood` — Package manifest (`{{ project_name | snake }}`).
- `src/main.blood` — Provides `std.sys.Host` and forwards `std.os.args()` (note: `args[0]` is the first user argument, not argv0).
- `src/cli.blood` — Command dispatcher declaring exact `needs { std.sys.Stdio }` effects.
- `src/cli_tests.blood` — Offline unit tests exercising stdout/stderr capture.
