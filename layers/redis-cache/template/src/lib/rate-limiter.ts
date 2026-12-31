import { redis } from "./redis";

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetUnix: number;
}

const ATOMIC_INCR_EXPIRE_LUA = `
local current = redis.call("INCR", KEYS[1])
if current == 1 then
  redis.call("EXPIRE", KEYS[1], ARGV[1])
end
local ttl = redis.call("TTL", KEYS[1])
return {current, ttl}
`;

interface FallbackBucket {
  count: number;
  resetAt: number;
}

const MAX_FALLBACK_KEYS = 10_000;
const fallbackBuckets = new Map<string, FallbackBucket>();

function fallbackLimit(key: string, limit: number, windowSeconds: number, nowSec: number): RateLimitResult {
  if (fallbackBuckets.size >= MAX_FALLBACK_KEYS) {
    for (const [k, b] of fallbackBuckets) {
      if (b.resetAt <= nowSec) {
        fallbackBuckets.delete(k);
      }
    }
    if (fallbackBuckets.size >= MAX_FALLBACK_KEYS) {
      const oldest = fallbackBuckets.keys().next().value;
      if (oldest !== undefined) {
        fallbackBuckets.delete(oldest);
      }
    }
  }

  const existing = fallbackBuckets.get(key);
  if (!existing || existing.resetAt <= nowSec) {
    const resetAt = nowSec + windowSeconds;
    fallbackBuckets.set(key, { count: 1, resetAt });
    return { allowed: true, limit, remaining: Math.max(0, limit - 1), resetUnix: resetAt };
  }

  existing.count += 1;
  return {
    allowed: existing.count <= limit,
    limit,
    remaining: Math.max(0, limit - existing.count),
    resetUnix: existing.resetAt,
  };
}

export async function rateLimit(key: string, limit = 60, windowSeconds = 60): Promise<RateLimitResult> {
  const nowSec = Math.floor(Date.now() / 1000);
  const redisKey = `ratelimit:${key}`;

  try {
    const res = (await redis.eval(ATOMIC_INCR_EXPIRE_LUA, 1, redisKey, String(windowSeconds))) as [number, number];
    const count = Number(res[0]);
    const ttl = Number(res[1]) > 0 ? Number(res[1]) : windowSeconds;
    return {
      allowed: count <= limit,
      limit,
      remaining: Math.max(0, limit - count),
      resetUnix: nowSec + ttl,
    };
  } catch {
    return fallbackLimit(key, limit, windowSeconds, nowSec);
  }
}
