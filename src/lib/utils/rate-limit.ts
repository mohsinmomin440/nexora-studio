import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

let redisInstance: Redis | null = null;
let redisChecked = false;
const ratelimitInstances = new Map<string, Ratelimit>();

function getRedisClient(): Redis | null {
  if (redisInstance) return redisInstance;
  if (redisChecked) return null;
  redisChecked = true;

  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!url || !token) {
    console.warn(
      "[ratelimit] UPSTASH_REDIS_REST_URL/TOKEN not configured — falling back to in-memory (dev only)"
    );
    return null;
  }

  try {
    redisInstance = new Redis({ url, token });
    return redisInstance;
  } catch (err) {
    console.error("[ratelimit] Failed to initialize Upstash Redis:", err);
    return null;
  }
}

function getRatelimit(maxRequests: number, windowMs: number): Ratelimit | null {
  const redis = getRedisClient();
  if (!redis) return null;

  const safeMax = Math.max(1, Math.floor(maxRequests));
  const safeWindowMs = Math.max(1000, Math.floor(windowMs));
  const cacheKey = `${safeMax}:${safeWindowMs}`;

  const existing = ratelimitInstances.get(cacheKey);
  if (existing) return existing;

  const instance = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(safeMax, `${safeWindowMs} ms`),
    analytics: true,
    prefix: "nexora:ratelimit",
  });
  ratelimitInstances.set(cacheKey, instance);
  return instance;
}

// Bounded in-memory fallback for local dev without Upstash
const MAX_MEMORY_BUCKETS = 10_000;
const memoryBuckets = new Map<string, { count: number; resetAt: number }>();

function pruneMemoryBuckets(now: number) {
  if (memoryBuckets.size < 5_000) return;

  for (const [k, bucket] of memoryBuckets.entries()) {
    if (now >= bucket.resetAt) {
      memoryBuckets.delete(k);
    }
  }

  if (memoryBuckets.size >= MAX_MEMORY_BUCKETS) {
    const excess = memoryBuckets.size - MAX_MEMORY_BUCKETS + 1;
    let deleted = 0;
    for (const k of memoryBuckets.keys()) {
      memoryBuckets.delete(k);
      deleted += 1;
      if (deleted >= excess) break;
    }
  }
}

export function checkMemoryLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  pruneMemoryBuckets(now);
  const current = memoryBuckets.get(key);

  if (!current || now >= current.resetAt) {
    memoryBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      retryAfterSeconds: 0,
      remaining: Math.max(0, maxRequests - 1),
    };
  }

  if (current.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
      remaining: 0,
    };
  }

  current.count += 1;
  return {
    allowed: true,
    retryAfterSeconds: 0,
    remaining: Math.max(0, maxRequests - current.count),
  };
}

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
  remaining: number;
}

/**
 * Sliding-window rate limiter.
 * Uses Upstash Redis in production; bounded in-memory fallback for local dev.
 */
export async function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): Promise<RateLimitResult> {
  const ratelimit = getRatelimit(maxRequests, windowMs);

  if (ratelimit) {
    try {
      const result = await ratelimit.limit(key);
      return {
        allowed: result.success,
        retryAfterSeconds: result.success
          ? 0
          : Math.max(1, Math.ceil((result.reset - Date.now()) / 1000)),
        remaining: result.remaining,
      };
    } catch (err) {
      console.error("[ratelimit] Redis limit check failed, using fallback:", err);
    }
  }

  return checkMemoryLimit(key, maxRequests, windowMs);
}

// Per-key concurrency lock to prevent parallel TOCTOU bursts (e.g. concurrent AI calls)
const localLocks = new Map<string, number>();

export async function acquireConcurrencyLock(
  key: string,
  ttlSeconds = 30
): Promise<boolean> {
  const redis = getRedisClient();
  const lockKey = `nexora:lock:${key}`;

  if (redis) {
    try {
      const res = await redis.set(lockKey, "1", { nx: true, ex: ttlSeconds });
      return res === "OK";
    } catch (err) {
      console.error("[ratelimit] Redis lock acquire failed, using local lock:", err);
    }
  }

  const now = Date.now();
  const expiresAt = localLocks.get(key);
  if (expiresAt && now < expiresAt) {
    return false;
  }

  if (localLocks.size >= 5_000) {
    for (const [k, exp] of localLocks.entries()) {
      if (now >= exp) localLocks.delete(k);
    }
  }

  localLocks.set(key, now + ttlSeconds * 1000);
  return true;
}

export async function releaseConcurrencyLock(key: string): Promise<void> {
  localLocks.delete(key);
  const redis = getRedisClient();
  if (redis) {
    try {
      await redis.del(`nexora:lock:${key}`);
    } catch {
      // Lock has a short TTL fallback if delete fails
    }
  }
}
