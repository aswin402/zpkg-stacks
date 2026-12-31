# TUI Conventions

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| Filter `key.kind == KeyEventKind::Press` | Handling every `Event::Key` unconditionally | Prevents duplicate keystrokes on Windows/Kitty terminals |
| Pure `App::update(&mut self, msg)` | Mutating state inside `ui::render` | Keeps rendering deterministic and testable |
| Guaranteed `ratatui::restore()` after event loop | Early `?` return before restoring terminal | Avoids leaving the user's shell stuck in raw mode |
