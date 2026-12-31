# Ratatui TEA Architecture

`{{ project_name }}` follows The Elm Architecture (Model / Message / Update / Render):

- `src/app.rs` — Pure state (`App`) and events (`Message`) with unit tests.
- `src/ui.rs` — Stateless `render(&App, &mut Frame)` layout function.
- `src/main.rs` — Crossterm event loop and guaranteed `ratatui::restore()` teardown.
