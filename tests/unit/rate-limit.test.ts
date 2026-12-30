import { beforeEach, describe, expect, it } from "vitest";
import { checkRateLimit, resetRateLimitsForTests } from "@/lib/rate-limit";

describe("lib/rate-limit — pembatasan frekuensi permintaan server-side", () => {
  beforeEach(() => {
    resetRateLimitsForTests();
  });

  it("mengizinkan permintaan sampai batas maksimum lalu memblokir dengan retryAfterSeconds", () => {
    expect(checkRateLimit("test", "127.0.0.1", 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit("test", "127.0.0.1", 2, 60_000).allowed).toBe(true);

    const blocked = checkRateLimit("test", "127.0.0.1", 2, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("memisahkan hitungan berdasarkan namespace dan identifier", () => {
    expect(checkRateLimit("submit", "ip-a", 1, 60_000).allowed).toBe(true);
    expect(checkRateLimit("submit", "ip-a", 1, 60_000).allowed).toBe(false);
    expect(checkRateLimit("track", "ip-a", 1, 60_000).allowed).toBe(true);
    expect(checkRateLimit("submit", "ip-b", 1, 60_000).allowed).toBe(true);
  });
});
