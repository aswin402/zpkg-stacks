# Biome (Rust Linter & Formatter)

This project uses `@biomejs/biome` — a single Rust binary replacing ESLint and Prettier for TypeScript, JSX, JSON, and CSS.

## Commands

- `biome check --write .` — Run lint, format, and import organization in one pass.
- `biome lint .` — Check lint rules without modifying files (CI gate).
- `biome format --write .` — Format files in place.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| `biome.json` rules | Adding `eslint.config.*` or `.prettierrc` | Avoids duplicate formatters and slow Node lint runs |
| `// biome-ignore lint/...: <reason>` | Bare `@ts-ignore` or blanket disables | Keeps suppressions scoped and documented |
