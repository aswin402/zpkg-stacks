# Frontend Conventions

Keep state boundaries strict and rely on the Rust toolchain for builds and linting.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| TanStack Query hooks for API data | Storing fetched server records in Zustand | Gives automatic caching, deduplication, and invalidation |
| `apiFetch(path, zodSchema)` | Unvalidated `res.json() as Foo` casts | Catches API contract drift at runtime |
| `@theme` tokens in `src/index.css` | Creating legacy `tailwind.config.js` | Matches Tailwind CSS v4 CSS-first architecture |
| `import.meta.env.VITE_API_URL` | Hardcoding `https://api.example.com` | Works identically across dev, staging, and production |
