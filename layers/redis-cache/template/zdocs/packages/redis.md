# Redis Cache & Rate Limiter

Provides a lazy-connected `ioredis` singleton (`src/lib/redis.ts`) and an atomic rate limiter (`src/lib/rate-limiter.ts`).

## Key Design Decisions

- **Atomic INCR + EXPIRE via Lua:** Prevents permanent non-expiring keys if a process crashes between `INCR` and `EXPIRE`.
- **Bounded Fallback Map:** If Redis is unreachable, `rateLimit` falls back to an in-memory map capped at `10_000` keys with expired-bucket eviction so memory never grows unbounded.
