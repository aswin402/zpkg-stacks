# React + Vite Architecture

`{{ project_name }}` uses a clean SPA structure powered by Vite 8 (Rolldown Rust bundler) and Tailwind CSS v4 (Oxide Rust engine).

## Directory Map

- `src/main.tsx` — Root mount wrapping `QueryProvider` and `ThemeProvider`.
- `src/App.tsx` — Route tree using `react-router`.
- `src/lib/api.ts` — Typed `fetch` wrapper validating responses with Zod schemas.
- `src/store/` — Persisted UI-only Zustand stores (`useThemeStore.ts`).
- `src/providers/` — Cross-cutting React context providers.
- `src/pages/` — Top-level route views.
