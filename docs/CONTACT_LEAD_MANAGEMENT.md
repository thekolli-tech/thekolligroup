# THEKOLLI Technologies — Contact & Lead Management System

## Overview
The Contact & Lead Management System replaces the public `mailto:` contact flow with a database-backed inquiry pipeline integrated into THEKOLLI's existing Next.js 16 App Router, PostgreSQL/Prisma ORM, and session-based RBAC portal (`/app/inquiries`).

---

## Database Schema & Deployment Strategy
This project uses **Prisma `db push`** (`pnpm run prisma:push`) for schema synchronization.

- **Schema file:** `prisma/schema.prisma`
- **Additive SQL reference:** `prisma/migrations/20261205_add_inquiry_lead_management/migration.sql` (kept in sync with `schema.prisma`)
- **Models added:**
  - `Inquiry` (`status`: `NEW`, `REVIEWING`, `CONTACTED`, `QUALIFIED`, `CONVERTED`, `CLOSED`, `SPAM`; `notificationStatus` / `visitorAckStatus`: `PENDING`, `SENT`, `FAILED`, `SKIPPED`)
  - `InquiryActivity` (audit trail of inquiry creation, status transitions, internal note edits, and email notification attempts/retries)
  - `RateLimitBucket` (`key`, `count`, `windowStart`, `expiresAt`, `updatedAt` — stores hashed IP keys only; zero raw IP addresses)
- **Indexes:** `status`, `createdAt`, `email`, `inquiryType`, `referenceCode` (unique), `inquiryId`, and `RateLimitBucket.expiresAt`.

### Safe Database Update Command
```bash
npx prisma validate
npx prisma generate
npx prisma db push
```

### Rollback Considerations
All changes are strictly additive (no existing tables or columns are modified or dropped). If rollback is required before inquiries are collected, drop only the new objects:
```sql
DROP TABLE IF EXISTS "InquiryActivity";
DROP TABLE IF EXISTS "Inquiry";
DROP TABLE IF EXISTS "RateLimitBucket";
DROP TYPE IF EXISTS "NotificationDeliveryStatus";
DROP TYPE IF EXISTS "InquiryStatus";
```

---

## PostgreSQL-Backed Distributed Rate Limiting
- **Implementation:** `src/server/services/RateLimitService.ts`
- **Mechanism:** Uses an atomic single-statement PostgreSQL `INSERT ... ON CONFLICT ("key") DO UPDATE ... RETURNING "count", "expiresAt"` query via Prisma `$queryRaw`.
- **Limit:** `5` submissions per hashed IP (`SHA-256` prefix) per `15` minutes.
- **Concurrency:** Row-level locking on `"RateLimitBucket"."key"` serializes concurrent serverless requests so bursts cannot bypass the limit.
- **Expiry & Cleanup:** Expired windows (`expiresAt <= now`) atomically reset to `count = 1`; expired rows are opportunistically pruned (`deleteMany({ where: { expiresAt: { lte: now } } })`) and can also be cleaned via `cleanupExpiredRateLimits()`.

---

## API Endpoints

### `POST /api/v1/inquiries` (Public)
Validates, rate-limits via PostgreSQL, checks honeypot (`website`), prevents 10-minute duplicate submissions (`409`), persists the `Inquiry` in PostgreSQL, and triggers internal + visitor emails without blocking persistence.

- **Required fields:** `fullName`, `email`, `inquiryType`, `subject`, `message`
- **Optional fields:** `company`, `phone`, `country`
- **Max payload size:** `24 KB` (`413` if exceeded)
- **Responses:**
  - `201 Created`: `{ success: true, message, detail, inquiry: { id, referenceCode, createdAt } }`
  - `400 Bad Request`: `{ success: false, error, fieldErrors }`
  - `409 Conflict`: Duplicate submission detected
  - `429 Too Many Requests`: Rate limit exceeded (`Retry-After` header included)

### `GET /api/v1/inquiries` (Admin Only)
Requires authenticated session with role `SUPER_ADMIN`, `OWNER`, or `ADMIN` (`401` if unauthenticated, `403` if unauthorized).
- **Query params:** `q`, `status`, `inquiryType`, `from`, `to`
- **Response:** `{ success: true, summary, inquiries }`

### `GET /api/v1/inquiries/[id]` & `PATCH /api/v1/inquiries/[id]` (Admin Only)
- `GET`: Returns full inquiry details + `activities` timeline.
- `PATCH`: Updates `status` and/or `internalNotes` and appends `InquiryActivity`.

### `POST /api/v1/inquiries/[id]/retry-notification` (Admin Only)
Safely retries failed internal email notifications. Refuses to resend if `notificationStatus === "SENT"`.

---

## Environment Variables & Email Provider
Configured in `.env.example` (use real secrets only in `.env` / deployment secrets):
- `INQUIRY_NOTIFICATION_TO`: Designated company recipient (defaults to `thekolli.in@gmail.com`).
- `EMAIL_FROM`: Verified sender identity (`Name <email@domain>` or `email@domain`, validated before dispatch).
- `RESEND_API_KEY`: Resend REST API key (`https://api.resend.com/emails`), OR
- `EMAIL_WEBHOOK_URL` & `EMAIL_WEBHOOK_SECRET`: Optional HTTP email relay webhook.

If no provider is configured or delivery fails, inquiries are still saved in PostgreSQL with `notificationStatus = "FAILED"` and can be safely retried from `/app/inquiries`. Public API responses never expose provider keys or internal delivery errors.

---

## Admin Route & Authorization
- **Route:** `/app/inquiries` (linked in `AppShell` sidebar under **Governance & Settings → Inquiries & Leads**)
- **Authorization:** Enforced server-side via `authorizeInquiryAdmin()` (`getSessionContext()` + role key in `SUPER_ADMIN | OWNER | ADMIN`).

---

## Local Development & Verification
```bash
pnpm install
npx prisma validate
npx prisma generate
npx prisma db push
npx tsx scripts/test-inquiries.ts
pnpm run build
```
