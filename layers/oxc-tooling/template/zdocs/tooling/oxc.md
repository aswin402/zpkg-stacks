# Oxlint & Oxfmt (Rust Oxc Toolchain)

This layer configures `oxlint` and `oxfmt` from the Oxidation Compiler (written in Rust) for sub-second linting and formatting.

## Commands

- `oxlint --deny-warnings .` — Run correctness, suspicious, and perf checks across TS/JS.
- `oxfmt --write .` — Format files in place.

## Configuration

- Rules live in `.oxlintrc.json`. Enable framework plugins (such as `"react"` or `"nextjs"`) directly in `"plugins"` as needed.
