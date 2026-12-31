# FastAPI Service Architecture

`{{ project_name }}` runs FastAPI on **Granian** (Rust ASGI server) with `ORJSONResponse` (Rust JSON serialization) and async SQLAlchemy 2.

## Directory Map

- `app/main.py` — FastAPI app factory, CORS, and pure ASGI `RequestLoggingMiddleware`.
- `app/core/config.py` — `pydantic-settings` typed env loader.
- `app/core/logger.py` — `structlog` setup (console in dev, JSON in production).
- `app/db/session.py` — Lazy async SQLAlchemy 2 engine and `get_db` dependency.
- `app/routes/router.py` — Versioned `/api/v1` router.
- `tests/` — In-process async tests using `httpx.ASGITransport`.
