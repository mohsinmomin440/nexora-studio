import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  acquireConcurrencyLock,
  checkMemoryLimit,
  checkRateLimit,
  releaseConcurrencyLock,
} from "@/lib/utils/rate-limit";

describe("Rate Limiter", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("checkMemoryLimit (in-memory fallback)", () => {
    it("allows first request", () => {
      const result = checkMemoryLimit("test-key", 5, 60_000);
      expect(result.allowed).toBe(true);
      expect(result.remaining).toBe(4);
    });

    it("tracks request count", () => {
      checkMemoryLimit("test-key-2", 5, 60_000);
      checkMemoryLimit("test-key-2", 5, 60_000);
      const result = checkMemoryLimit("test-key-2", 5, 60_000);
      expect(result.remaining).toBe(2);
    });

    it("blocks when limit exceeded", () => {
      for (let i = 0; i < 5; i++) {
        checkMemoryLimit("test-key-3", 5, 60_000);
      }
      const result = checkMemoryLimit("test-key-3", 5, 60_000);
      expect(result.allowed).toBe(false);
      expect(result.retryAfterSeconds).toBeGreaterThan(0);
    });

    it("resets after window expires", () => {
      for (let i = 0; i < 5; i++) {
        checkMemoryLimit("test-key-4", 5, 60_000);
      }
      vi.advanceTimersByTime(61_000);
      const result = checkMemoryLimit("test-key-4", 5, 60_000);
      expect(result.allowed).toBe(true);
      expect(result.remaining).toBe(4);
    });

    it("separates keys independently", () => {
      checkMemoryLimit("key-a", 2, 60_000);
      checkMemoryLimit("key-a", 2, 60_000);
      const resultA = checkMemoryLimit("key-a", 2, 60_000);
      const resultB = checkMemoryLimit("key-b", 2, 60_000);
      expect(resultA.allowed).toBe(false);
      expect(resultB.allowed).toBe(true);
    });
  });

  describe("checkRateLimit (public API)", () => {
    it("returns promise that resolves to rate limit result", async () => {
      const result = await checkRateLimit("async-test-key", 3, 60_000);
      expect(result).toHaveProperty("allowed");
      expect(result).toHaveProperty("retryAfterSeconds");
      expect(result).toHaveProperty("remaining");
      expect(typeof result.allowed).toBe("boolean");
    });
  });

  describe("concurrency lock", () => {
    it("serializes concurrent acquisitions until released or expired", async () => {
      const lockKey = "ai:user-123";
      expect(await acquireConcurrencyLock(lockKey, 10)).toBe(true);
      expect(await acquireConcurrencyLock(lockKey, 10)).toBe(false);

      await releaseConcurrencyLock(lockKey);
      expect(await acquireConcurrencyLock(lockKey, 10)).toBe(true);

      vi.advanceTimersByTime(11_000);
      expect(await acquireConcurrencyLock(lockKey, 10)).toBe(true);
      await releaseConcurrencyLock(lockKey);
    });
  });
});