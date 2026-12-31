# Flutter Feature-First Architecture

`{{ project_name }}` organizes code by feature while keeping shared infrastructure in `lib/core/`:

- `lib/main.dart` — `ProviderScope` root and `MaterialApp.router`.
- `lib/core/router/` — `GoRouter` route table exposed via `routerProvider`.
- `lib/core/theme/` — Material 3 light/dark themes and `themeProvider`.
- `lib/core/networks/` — Configured `Dio` client with timeouts and structured logger interceptor.
- `lib/features/<feature>/` — Self-contained feature presentation, domain, and data layers.
