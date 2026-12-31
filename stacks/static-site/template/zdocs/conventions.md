# Web Conventions

Keep markup accessible and CSS native.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| Native `<main>`, `<header>`, `<nav>`, `<dialog>` | Nested `<div>` soup | Better accessibility and keyboard behavior |
| CSS custom properties + `prefers-color-scheme` | JS-only theme hacks | Zero FOUC on initial paint |
