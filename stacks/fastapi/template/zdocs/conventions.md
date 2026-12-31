# Python & FastAPI Conventions

Rely on the Rust Python toolchain (`uv`, `ruff`, `ty`, `granian`) for every check and runtime step.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| `uv run granian --interface asgi app.main:app` | Legacy `uvicorn` / `pip` | Rust-backed HTTP/ASGI server and reproducible lockfiles |
| Pure ASGI middleware (`RequestLoggingMiddleware`) | `BaseHTTPMiddleware` with `print()` | Avoids response buffering overhead and structured log corruption |
| Explicit `CORS_ORIGINS` list from env | `allow_origins=["*"]` with `allow_credentials=True` | Compliant with browser CORS spec |
| Lazy `get_engine()` failing fast when `DATABASE_URL` is unset | Hardcoding `postgres:postgres@...` defaults | Prevents accidental credential leaks and keeps unit tests DB-free |
