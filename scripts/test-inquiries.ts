import assert from "node:assert/strict";
import {
  createInquirySchema,
  escapeHtml,
  updateInquirySchema,
} from "../src/lib/inquiries";
import {
  checkRateLimit,
  cleanupExpiredRateLimits,
  hashIpAddress,
  setRateLimitAdapterForTest,
  type RateLimitStoreAdapter,
} from "../src/server/services/RateLimitService";
import {
  buildInternalInquiryEmail,
  isValidSenderAddress,
  setEmailTransportForTest,
} from "../src/server/services/EmailService";
import {
  ADMIN_INQUIRY_ROLES,
  InquiryService,
} from "../src/server/services/InquiryService";
import type { db } from "../src/lib/db";

interface StoredInquiry {
  id: string;
  referenceCode: string;
  fullName: string;
  email: string;
  company: string | null;
  phone: string | null;
  country: string | null;
  inquiryType: string;
  subject: string;
  message: string;
  status: string;
  internalNotes: string | null;
  source: string;
  ipHash: string | null;
  notificationStatus: string;
  notificationAttempts: number;
  notificationLastError: string | null;
  notificationSentAt: Date | null;
  visitorAckStatus: string;
  createdAt: Date;
  updatedAt: Date;
}

interface StoredActivity {
  id: string;
  inquiryId: string;
  actorUserId: string | null;
  actorEmail: string | null;
  action: string;
  details: string | null;
  createdAt: Date;
}

function createInMemoryDb() {
  const inquiries: StoredInquiry[] = [];
  const activities: StoredActivity[] = [];
  let seq = 1;

  const mockDb = {
    inquiry: {
      async findFirst({ where }: { where: Record<string, unknown> }) {
        return (
          inquiries.find((row) => {
            if (where.email && row.email !== where.email) return false;
            if (where.subject && row.subject !== where.subject) return false;
            if (where.message && row.message !== where.message) return false;
            const createdFilter = where.createdAt as { gte?: Date } | undefined;
            if (createdFilter?.gte && row.createdAt < createdFilter.gte) {
              return false;
            }
            return true;
          }) ?? null
        );
      },
      async findUnique({
        where,
        include,
      }: {
        where: { id: string };
        include?: { activities?: unknown };
      }) {
        const found = inquiries.find((r) => r.id === where.id) ?? null;
        if (!found) return null;
        if (include?.activities) {
          return {
            ...found,
            activities: activities
              .filter((a) => a.inquiryId === found.id)
              .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
          };
        }
        return found;
      },
      async create({
        data,
      }: {
        data: Record<string, unknown> & {
          activities?: { create?: Record<string, unknown> };
        };
      }) {
        const now = new Date();
        const record: StoredInquiry = {
          id: `inq-${seq++}`,
          referenceCode: String(data.referenceCode),
          fullName: String(data.fullName),
          email: String(data.email),
          company: (data.company as string | null) ?? null,
          phone: (data.phone as string | null) ?? null,
          country: (data.country as string | null) ?? null,
          inquiryType: String(data.inquiryType),
          subject: String(data.subject),
          message: String(data.message),
          status: String(data.status ?? "NEW"),
          internalNotes: null,
          source: String(data.source ?? "WEBSITE_CONTACT_FORM"),
          ipHash: (data.ipHash as string | null) ?? null,
          notificationStatus: String(data.notificationStatus ?? "PENDING"),
          notificationAttempts: Number(data.notificationAttempts ?? 0),
          notificationLastError: null,
          notificationSentAt: null,
          visitorAckStatus: String(data.visitorAckStatus ?? "PENDING"),
          createdAt: now,
          updatedAt: now,
        };
        inquiries.push(record);
        if (data.activities?.create) {
          activities.push({
            id: `act-${seq++}`,
            inquiryId: record.id,
            actorUserId: null,
            actorEmail: null,
            action: String(data.activities.create.action),
            details: (data.activities.create.details as string | null) ?? null,
            createdAt: now,
          });
        }
        return record;
      },
      async update({
        where,
        data,
        include,
      }: {
        where: { id: string };
        data: Record<string, unknown> & {
          activities?: { create?: Record<string, unknown> | Array<Record<string, unknown>> };
        };
        include?: { activities?: unknown };
      }) {
        const idx = inquiries.findIndex((r) => r.id === where.id);
        assert.notEqual(idx, -1, "Inquiry should exist for update");
        const current = inquiries[idx];
        const next: StoredInquiry = {
          ...current,
          ...(data.status !== undefined ? { status: String(data.status) } : {}),
          ...(data.internalNotes !== undefined
            ? { internalNotes: data.internalNotes as string | null }
            : {}),
          ...(data.notificationAttempts !== undefined
            ? { notificationAttempts: Number(data.notificationAttempts) }
            : {}),
          ...(data.notificationStatus !== undefined
            ? { notificationStatus: String(data.notificationStatus) }
            : {}),
          ...(data.notificationSentAt !== undefined
            ? { notificationSentAt: data.notificationSentAt as Date | null }
            : {}),
          ...(data.notificationLastError !== undefined
            ? {
                notificationLastError:
                  data.notificationLastError as string | null,
              }
            : {}),
          ...(data.visitorAckStatus !== undefined
            ? { visitorAckStatus: String(data.visitorAckStatus) }
            : {}),
          updatedAt: new Date(),
        };
        inquiries[idx] = next;

        const actCreate = data.activities?.create;
        if (actCreate) {
          const list = Array.isArray(actCreate) ? actCreate : [actCreate];
          for (const item of list) {
            activities.push({
              id: `act-${seq++}`,
              inquiryId: next.id,
              actorUserId: (item.actorUserId as string | null) ?? null,
              actorEmail: (item.actorEmail as string | null) ?? null,
              action: String(item.action),
              details: (item.details as string | null) ?? null,
              createdAt: new Date(),
            });
          }
        }

        if (include?.activities) {
          return {
            ...next,
            activities: activities
              .filter((a) => a.inquiryId === next.id)
              .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
          };
        }
        return next;
      },
      async findMany() {
        return [...inquiries].sort(
          (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
        );
      },
      async groupBy() {
        const counts = new Map<string, number>();
        for (const r of inquiries) {
          counts.set(r.status, (counts.get(r.status) ?? 0) + 1);
        }
        return Array.from(counts.entries()).map(([status, count]) => ({
          status,
          _count: { _all: count },
        }));
      },
    },
  };

  return { mockDb: mockDb as unknown as typeof db, inquiries, activities };
}

async function runTests() {
  console.log("Running Day 3 Contact & Lead Management tests...");

  // 1. Validation tests
  const valid = createInquirySchema.safeParse({
    fullName: "  Ada Lovelace  ",
    email: "  ADA@EXAMPLE.COM ",
    company: "Analytical Engines Ltd",
    phone: "+44 20 7946 0958",
    country: "United Kingdom",
    inquiryType: "Enterprise Software",
    subject: "Platform Modernization",
    message: "We would like to discuss modernizing our core operational system.",
  });
  assert.equal(valid.success, true);
  if (valid.success) {
    assert.equal(valid.data.fullName, "Ada Lovelace");
    assert.equal(valid.data.email, "ada@example.com");
  }

  const missing = createInquirySchema.safeParse({
    fullName: "",
    email: "bad-email",
    inquiryType: "NotARealType",
    subject: "Hi",
    message: "Too short",
  });
  assert.equal(missing.success, false);
  if (!missing.success) {
    const keys = new Set(missing.error.issues.map((i) => i.path[0]));
    assert.ok(keys.has("fullName"));
    assert.ok(keys.has("email"));
    assert.ok(keys.has("inquiryType"));
    assert.ok(keys.has("subject"));
    assert.ok(keys.has("message"));
  }

  const oversized = createInquirySchema.safeParse({
    fullName: "Ada Lovelace",
    email: "ada@example.com",
    inquiryType: "Cybersecurity",
    subject: "Security Audit",
    message: "x".repeat(4001),
  });
  assert.equal(oversized.success, false);

  // 2. HTML escaping / XSS & Sender validation
  const emailHtml = buildInternalInquiryEmail({
    referenceCode: "INQ-20261205-TEST",
    fullName: '<script>alert("xss")</script>',
    email: "ada@example.com",
    company: "Acme",
    inquiryType: "Cybersecurity",
    subject: "<b>Test</b>",
    message: 'Line 1\n<img src=x onerror=alert(1)>',
    createdAt: new Date("2026-12-05T10:00:00Z"),
  }).html;
  assert.ok(!emailHtml.includes("<script>"));
  assert.ok(emailHtml.includes(escapeHtml('<script>alert("xss")</script>')));
  assert.equal(isValidSenderAddress("THEKOLLI Technologies <noreply@thekolli.com>"), true);
  assert.equal(isValidSenderAddress("noreply@thekolli.com"), true);
  assert.equal(isValidSenderAddress("invalid-sender"), false);

  // 3. Atomic Rate limiter enforcement: concurrent burst, blocking, expiry, cleanup, and hashed IP
  const rawIp = "203.0.113.10";
  const hashedKey = `inquiry:${hashIpAddress(rawIp)}`;
  assert.ok(!hashedKey.includes(rawIp), "Raw IP must never be stored in bucket key");

  const bucketMap = new Map<string, { count: number; expiresAt: Date }>();
  const testRateAdapter: RateLimitStoreAdapter = {
    async incrementBucket(key, now, windowMs) {
      const existing = bucketMap.get(key);
      if (!existing || existing.expiresAt <= now) {
        const next = { count: 1, expiresAt: new Date(now.getTime() + windowMs) };
        bucketMap.set(key, next);
        return next;
      }
      const next = { count: existing.count + 1, expiresAt: existing.expiresAt };
      bucketMap.set(key, next);
      return next;
    },
    async cleanupExpired(now) {
      let removed = 0;
      for (const [k, v] of bucketMap.entries()) {
        if (v.expiresAt <= now) {
          bucketMap.delete(k);
          removed++;
        }
      }
      return removed;
    },
  };
  setRateLimitAdapterForTest(testRateAdapter);

  const t0 = new Date("2026-12-05T12:00:00Z");
  const windowMs = 15 * 60 * 1000;
  // Concurrent burst of 8 requests: exactly 5 allowed, 3 blocked
  const burstResults = await Promise.all(
    Array.from({ length: 8 }, () => checkRateLimit(hashedKey, 5, windowMs, t0))
  );
  const allowedCount = burstResults.filter((r) => r.allowed).length;
  const blockedResults = burstResults.filter((r) => !r.allowed);
  assert.equal(allowedCount, 5);
  assert.equal(blockedResults.length, 3);
  assert.ok(blockedResults.every((r) => r.retryAfterSeconds >= 1));

  // Expiry resets the bucket cleanly
  const afterExpiry = new Date(t0.getTime() + windowMs + 1000);
  const postExpiry = await checkRateLimit(hashedKey, 5, windowMs, afterExpiry);
  assert.equal(postExpiry.allowed, true);
  assert.equal(postExpiry.remaining, 4);

  // Cleanup removes expired buckets
  const cleaned = await cleanupExpiredRateLimits(
    new Date(afterExpiry.getTime() + windowMs + 1000)
  );
  assert.equal(cleaned, 1);
  assert.equal(bucketMap.size, 0);
  setRateLimitAdapterForTest(null);

  // 4. Persistence + Email failure resilience + Safe retry + Duplicate protection
  const { mockDb, inquiries } = createInMemoryDb();
  let emailCalls = 0;
  setEmailTransportForTest(async () => {
    emailCalls++;
    return {
      accepted: false,
      provider: "mock",
      error: "Simulated SMTP outage",
    };
  });

  const parsed = valid.success ? valid.data : null;
  assert.ok(parsed);
  const createdRes = await InquiryService.createPublicInquiry(
    parsed,
    "203.0.113.10",
    mockDb
  );
  assert.equal(createdRes.duplicate, false);
  if (!createdRes.duplicate) {
    assert.equal(inquiries.length, 1);
    assert.equal(inquiries[0].status, "NEW");
    assert.equal(inquiries[0].notificationStatus, "FAILED");
    assert.equal(
      inquiries[0].notificationLastError,
      "Simulated SMTP outage"
    );
    assert.ok(inquiries[0].createdAt instanceof Date);
  }

  // Duplicate check
  const dupRes = await InquiryService.createPublicInquiry(
    parsed,
    "203.0.113.10",
    mockDb
  );
  assert.equal(dupRes.duplicate, true);
  assert.equal(inquiries.length, 1);

  // Retry succeeds and prevents duplicate send on second retry
  let retryCalls = 0;
  setEmailTransportForTest(async () => {
    retryCalls++;
    return { accepted: true, provider: "mock", messageId: "msg-1" };
  });

  const adminActor = {
    userId: "admin-1",
    email: "admin@thekolli.com",
    roleKey: "ADMIN",
  };
  const retry1 = await InquiryService.retryInternalNotification(
    inquiries[0].id,
    adminActor,
    mockDb
  );
  assert.equal(retry1.found, true);
  if (retry1.found && !retry1.alreadySent) {
    assert.equal(retry1.accepted, true);
    assert.equal(retry1.inquiry.notificationStatus, "SENT");
  }
  assert.equal(retryCalls, 1);

  const retry2 = await InquiryService.retryInternalNotification(
    inquiries[0].id,
    adminActor,
    mockDb
  );
  assert.equal(retry2.found, true);
  if (retry2.found) {
    assert.equal(retry2.alreadySent, true);
  }
  assert.equal(retryCalls, 1, "Retry must not resend already-SENT email");

  // 5. Status & internal notes update + Authorization role checks
  const updated = await InquiryService.updateInquiry(
    inquiries[0].id,
    { status: "QUALIFIED", internalNotes: "Scheduled architecture discovery." },
    adminActor,
    mockDb
  );
  assert.ok(updated);
  assert.equal(updated.status, "QUALIFIED");
  assert.equal(updated.internalNotes, "Scheduled architecture discovery.");

  assert.equal(updateInquirySchema.safeParse({}).success, false);
  assert.equal(ADMIN_INQUIRY_ROLES.has("OWNER"), true);
  assert.equal(ADMIN_INQUIRY_ROLES.has("ADMIN"), true);
  assert.equal(ADMIN_INQUIRY_ROLES.has("SUPER_ADMIN"), true);
  assert.equal(ADMIN_INQUIRY_ROLES.has("USER"), false);
  assert.equal(ADMIN_INQUIRY_ROLES.has("STAFF"), false);

  setEmailTransportForTest(null);
  assert.ok(emailCalls >= 2);
  console.log("All Day 3 Contact & Lead Management tests passed.");
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
