import { db } from "@/lib/db";
import {
  generateInquiryReference,
  type CreateInquiryInput,
  type InquiryStatusValue,
  type UpdateInquiryInput,
} from "@/lib/inquiries";
import { EmailService } from "@/server/services/EmailService";
import { getSessionContext } from "@/server/auth/session";
import { hashIpAddress } from "@/server/services/RateLimitService";

export const ADMIN_INQUIRY_ROLES = new Set(["SUPER_ADMIN", "OWNER", "ADMIN"]);

export interface AdminActor {
  userId: string;
  email: string;
  roleKey: string;
}

export interface AuthCheckResult {
  authorized: boolean;
  status: 200 | 401 | 403;
  error?: string;
  actor?: AdminActor;
}

export async function authorizeInquiryAdmin(): Promise<AuthCheckResult> {
  const context = await getSessionContext();
  if (!context) {
    return { authorized: false, status: 401, error: "Authentication required." };
  }

  const roleKey = context.activeOrganisation?.role?.key ?? "";
  if (!ADMIN_INQUIRY_ROLES.has(roleKey)) {
    return {
      authorized: false,
      status: 403,
      error: "Administrator privileges are required to access inquiries.",
    };
  }

  return {
    authorized: true,
    status: 200,
    actor: {
      userId: context.user.id,
      email: context.user.email,
      roleKey,
    },
  };
}

export interface ListInquiriesFilters {
  q?: string;
  status?: string;
  inquiryType?: string;
  from?: string;
  to?: string;
}

export class InquiryService {
  static async createPublicInquiry(
    input: CreateInquiryInput,
    clientIp: string,
    prismaClient: typeof db = db
  ) {
    const ipHash = hashIpAddress(clientIp);
    const duplicateCutoff = new Date(Date.now() - 10 * 60 * 1000);

    const recentDuplicate = await prismaClient.inquiry.findFirst({
      where: {
        email: input.email,
        subject: input.subject,
        message: input.message,
        createdAt: { gte: duplicateCutoff },
      },
      select: { id: true, referenceCode: true },
    });

    if (recentDuplicate) {
      return {
        duplicate: true as const,
        referenceCode: recentDuplicate.referenceCode,
      };
    }

    const referenceCode = generateInquiryReference();

    const created = await prismaClient.inquiry.create({
      data: {
        referenceCode,
        fullName: input.fullName,
        email: input.email,
        company: input.company ?? null,
        phone: input.phone ?? null,
        country: input.country ?? null,
        inquiryType: input.inquiryType,
        subject: input.subject,
        message: input.message,
        status: "NEW",
        source: "WEBSITE_CONTACT_FORM",
        ipHash,
        notificationStatus: "PENDING",
        notificationAttempts: 0,
        visitorAckStatus: "PENDING",
        activities: {
          create: {
            action: "INQUIRY_CREATED",
            details: `Submitted via website (${input.inquiryType})`,
          },
        },
      },
    });

    // Deliver internal notification & visitor acknowledgment without blocking persistence
    const internalResult = await EmailService.sendInternalInquiryNotification({
      referenceCode: created.referenceCode,
      fullName: created.fullName,
      email: created.email,
      company: created.company,
      inquiryType: created.inquiryType,
      subject: created.subject,
      message: created.message,
      createdAt: created.createdAt,
    });

    const visitorResult = await EmailService.sendVisitorAcknowledgment({
      referenceCode: created.referenceCode,
      fullName: created.fullName,
      email: created.email,
      company: created.company,
      inquiryType: created.inquiryType,
      subject: created.subject,
      message: created.message,
      createdAt: created.createdAt,
    });

    const updated = await prismaClient.inquiry.update({
      where: { id: created.id },
      data: {
        notificationAttempts: 1,
        notificationStatus: internalResult.accepted ? "SENT" : "FAILED",
        notificationSentAt: internalResult.accepted ? new Date() : null,
        notificationLastError: internalResult.accepted
          ? null
          : internalResult.error ?? "Delivery rejected by provider.",
        visitorAckStatus: visitorResult.accepted ? "SENT" : "FAILED",
        activities: {
          create: {
            action: internalResult.accepted
              ? "NOTIFICATION_SENT"
              : "NOTIFICATION_FAILED",
            details: internalResult.accepted
              ? `Internal email accepted via ${internalResult.provider}`
              : `Internal email failed (${internalResult.provider}): ${internalResult.error ?? "unknown"}`,
          },
        },
      },
    });

    return {
      duplicate: false as const,
      inquiry: {
        id: updated.id,
        referenceCode: updated.referenceCode,
        createdAt: updated.createdAt,
        notificationStatus: updated.notificationStatus,
      },
    };
  }

  static async listInquiries(
    filters: ListInquiriesFilters = {},
    prismaClient: typeof db = db
  ) {
    const where: Record<string, unknown> = {};

    if (filters.status && filters.status !== "ALL") {
      where.status = filters.status as InquiryStatusValue;
    }

    if (filters.inquiryType && filters.inquiryType !== "ALL") {
      where.inquiryType = filters.inquiryType;
    }

    if (filters.from || filters.to) {
      const createdAt: Record<string, Date> = {};
      if (filters.from) {
        const d = new Date(filters.from);
        if (!Number.isNaN(d.getTime())) createdAt.gte = d;
      }
      if (filters.to) {
        const d = new Date(filters.to);
        if (!Number.isNaN(d.getTime())) {
          d.setUTCHours(23, 59, 59, 999);
          createdAt.lte = d;
        }
      }
      if (Object.keys(createdAt).length > 0) {
        where.createdAt = createdAt;
      }
    }

    if (filters.q && filters.q.trim()) {
      const q = filters.q.trim();
      where.OR = [
        { referenceCode: { contains: q, mode: "insensitive" } },
        { fullName: { contains: q, mode: "insensitive" } },
        { email: { contains: q, mode: "insensitive" } },
        { company: { contains: q, mode: "insensitive" } },
        { subject: { contains: q, mode: "insensitive" } },
      ];
    }

    const [inquiries, groupedCounts] = await Promise.all([
      prismaClient.inquiry.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: 100,
      }),
      prismaClient.inquiry.groupBy({
        by: ["status"],
        _count: { _all: true },
      }),
    ]);

    const countMap = new Map<string, number>();
    let total = 0;
    for (const row of groupedCounts) {
      countMap.set(row.status, row._count._all);
      total += row._count._all;
    }

    return {
      summary: {
        total,
        new: countMap.get("NEW") ?? 0,
        reviewing: countMap.get("REVIEWING") ?? 0,
        contacted: countMap.get("CONTACTED") ?? 0,
        qualified: countMap.get("QUALIFIED") ?? 0,
        converted: countMap.get("CONVERTED") ?? 0,
        closed: countMap.get("CLOSED") ?? 0,
        spam: countMap.get("SPAM") ?? 0,
      },
      inquiries,
    };
  }

  static async getInquiryById(id: string, prismaClient: typeof db = db) {
    return prismaClient.inquiry.findUnique({
      where: { id },
      include: {
        activities: {
          orderBy: { createdAt: "desc" },
        },
      },
    });
  }

  static async updateInquiry(
    id: string,
    patch: UpdateInquiryInput,
    actor: AdminActor,
    prismaClient: typeof db = db
  ) {
    const existing = await prismaClient.inquiry.findUnique({ where: { id } });
    if (!existing) return null;

    const activityEntries: Array<{
      actorUserId: string;
      actorEmail: string;
      action: string;
      details: string;
    }> = [];

    if (patch.status && patch.status !== existing.status) {
      activityEntries.push({
        actorUserId: actor.userId,
        actorEmail: actor.email,
        action: "STATUS_UPDATED",
        details: `Status changed from ${existing.status} to ${patch.status}`,
      });
    }

    if (
      patch.internalNotes !== undefined &&
      patch.internalNotes !== existing.internalNotes
    ) {
      activityEntries.push({
        actorUserId: actor.userId,
        actorEmail: actor.email,
        action: "NOTES_UPDATED",
        details: "Internal notes updated",
      });
    }

    return prismaClient.inquiry.update({
      where: { id },
      data: {
        ...(patch.status ? { status: patch.status } : {}),
        ...(patch.internalNotes !== undefined
          ? { internalNotes: patch.internalNotes }
          : {}),
        ...(activityEntries.length > 0
          ? { activities: { create: activityEntries } }
          : {}),
      },
      include: {
        activities: {
          orderBy: { createdAt: "desc" },
        },
      },
    });
  }

  static async retryInternalNotification(
    id: string,
    actor: AdminActor,
    prismaClient: typeof db = db
  ) {
    const existing = await prismaClient.inquiry.findUnique({ where: { id } });
    if (!existing) {
      return { found: false as const };
    }

    if (existing.notificationStatus === "SENT") {
      return {
        found: true as const,
        alreadySent: true as const,
        inquiry: existing,
      };
    }

    const result = await EmailService.sendInternalInquiryNotification({
      referenceCode: existing.referenceCode,
      fullName: existing.fullName,
      email: existing.email,
      company: existing.company,
      inquiryType: existing.inquiryType,
      subject: existing.subject,
      message: existing.message,
      createdAt: existing.createdAt,
    });

    const updated = await prismaClient.inquiry.update({
      where: { id },
      data: {
        notificationAttempts: existing.notificationAttempts + 1,
        notificationStatus: result.accepted ? "SENT" : "FAILED",
        notificationSentAt: result.accepted ? new Date() : existing.notificationSentAt,
        notificationLastError: result.accepted
          ? null
          : result.error ?? "Delivery rejected by provider.",
        activities: {
          create: {
            actorUserId: actor.userId,
            actorEmail: actor.email,
            action: result.accepted ? "NOTIFICATION_RETRIED" : "NOTIFICATION_FAILED",
            details: result.accepted
              ? `Notification retry succeeded via ${result.provider}`
              : `Notification retry failed (${result.provider}): ${result.error ?? "unknown"}`,
          },
        },
      },
      include: {
        activities: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    return {
      found: true as const,
      alreadySent: false as const,
      accepted: result.accepted,
      inquiry: updated,
    };
  }
}
