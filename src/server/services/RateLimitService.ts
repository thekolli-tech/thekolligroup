import crypto from "crypto";
import { db } from "@/lib/db";

export function hashIpAddress(ip: string): string {
  return crypto.createHash("sha256").update(ip).digest("hex").slice(0, 24);
}

export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface RateLimitStoreAdapter {
  incrementBucket(
    key: string,
    now: Date,
    windowMs: number
  ): Promise<{ count: number; expiresAt: Date }>;
  cleanupExpired(now: Date): Promise<number>;
}

const prismaRateLimitAdapter: RateLimitStoreAdapter = {
  async incrementBucket(key: string, now: Date, windowMs: number) {
    const nextExpiresAt = new Date(now.getTime() + windowMs);
    const rows = await db.$queryRaw<Array<{ count: number; expiresAt: Date }>>`
      INSERT INTO "RateLimitBucket" ("key", "count", "windowStart", "expiresAt", "updatedAt")
      VALUES (${key}, 1, ${now}, ${nextExpiresAt}, ${now})
      ON CONFLICT ("key") DO UPDATE SET
        "count" = CASE
          WHEN "RateLimitBucket"."expiresAt" <= ${now} THEN 1
          ELSE "RateLimitBucket"."count" + 1
        END,
        "windowStart" = CASE
          WHEN "RateLimitBucket"."expiresAt" <= ${now} THEN ${now}
          ELSE "RateLimitBucket"."windowStart"
        END,
        "expiresAt" = CASE
          WHEN "RateLimitBucket"."expiresAt" <= ${now} THEN ${nextExpiresAt}
          ELSE "RateLimitBucket"."expiresAt"
        END,
        "updatedAt" = ${now}
      RETURNING "count", "expiresAt";
    `;

    const row = rows[0];
    return {
      count: Number(row?.count ?? 1),
      expiresAt: row?.expiresAt ? new Date(row.expiresAt) : nextExpiresAt,
    };
  },

  async cleanupExpired(now: Date) {
    const result = await db.rateLimitBucket.deleteMany({
      where: { expiresAt: { lte: now } },
    });
    return result.count;
  },
};

let activeAdapter: RateLimitStoreAdapter = prismaRateLimitAdapter;

export function setRateLimitAdapterForTest(
  adapter: RateLimitStoreAdapter | null
): void {
  activeAdapter = adapter ?? prismaRateLimitAdapter;
}

export async function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 15 * 60 * 1000,
  now = new Date()
): Promise<RateLimitResult> {
  // Opportunistic expired-bucket cleanup (~5% of requests) to keep table compact without extra cron
  if (Math.random() < 0.05) {
    void activeAdapter.cleanupExpired(now).catch(() => {});
  }

  const { count, expiresAt } = await activeAdapter.incrementBucket(
    key,
    now,
    windowMs
  );

  if (count > maxRequests) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((expiresAt.getTime() - now.getTime()) / 1000)
    );
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - count),
    retryAfterSeconds: 0,
  };
}

export async function cleanupExpiredRateLimits(
  now = new Date()
): Promise<number> {
  return activeAdapter.cleanupExpired(now);
}
