# GitHub Actions CI Workflow

`.github/workflows/ci.yml` enforces formatting, linting, static type checking, and tests on every push and pull request to `{{ branch }}`.

## Conventions

- **Least privilege:** Keep top-level `permissions: { contents: read }` and only elevate permissions on dedicated release jobs.
- **Cancel superseded runs:** Use a `concurrency` group keyed on workflow + ref so stale PR runs stop immediately.
- **Lockfile integrity:** Run `--frozen-lockfile` / `--frozen` in CI once a lockfile is committed so builds never silently drift.
