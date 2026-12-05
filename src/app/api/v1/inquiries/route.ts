import { NextRequest, NextResponse } from "next/server";
import {
  createInquirySchema,
  INQUIRY_CONFIRMATION_BODY,
  INQUIRY_CONFIRMATION_TITLE,
} from "@/lib/inquiries";
import {
  authorizeInquiryAdmin,
  InquiryService,
} from "@/server/services/InquiryService";
import {
  checkRateLimit,
  extractClientIp,
  hashIpAddress,
} from "@/server/services/RateLimitService";

const MAX_PAYLOAD_BYTES = 24 * 1024; // 24 KB

export async function POST(req: NextRequest) {
  try {
    const contentLength = Number(req.headers.get("content-length") ?? "0");
    if (contentLength > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        {
          success: false,
          error: "Request payload exceeds the maximum allowed size.",
        },
        { status: 413 }
      );
    }

    const rawBody = await req.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        {
          success: false,
          error: "Request payload exceeds the maximum allowed size.",
        },
        { status: 413 }
      );
    }

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Malformed JSON request body.",
        },
        { status: 400 }
      );
    }

    const clientIp = extractClientIp(req.headers);
    const ipKey = `inquiry:${hashIpAddress(clientIp)}`;
    const rate = await checkRateLimit(ipKey, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many inquiry submissions. Please wait before trying again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const validation = createInquirySchema.safeParse(parsedJson);
    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of validation.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          success: false,
          error: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // Lightweight honeypot spam prevention
    if (validation.data.website && validation.data.website.trim().length > 0) {
      return NextResponse.json(
        {
          success: true,
          message: INQUIRY_CONFIRMATION_TITLE,
          detail: INQUIRY_CONFIRMATION_BODY,
        },
        { status: 202 }
      );
    }

    const result = await InquiryService.createPublicInquiry(
      validation.data,
      clientIp
    );

    if (result.duplicate) {
      return NextResponse.json(
        {
          success: false,
          error:
            "A matching inquiry was already received recently. Please avoid duplicate submissions.",
          referenceCode: result.referenceCode,
        },
        { status: 409 }
      );
    }

    console.info("[Inquiry] Persisted", {
      referenceCode: result.inquiry.referenceCode,
      inquiryType: validation.data.inquiryType,
      notificationStatus: result.inquiry.notificationStatus,
    });

    return NextResponse.json(
      {
        success: true,
        message: INQUIRY_CONFIRMATION_TITLE,
        detail: INQUIRY_CONFIRMATION_BODY,
        inquiry: {
          id: result.inquiry.id,
          referenceCode: result.inquiry.referenceCode,
          createdAt: result.inquiry.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[Inquiry] Unexpected submission error", {
      message: err instanceof Error ? err.message : "Unknown error",
    });
    return NextResponse.json(
      {
        success: false,
        error:
          "We could not record your inquiry right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const auth = await authorizeInquiryAdmin();
    if (!auth.authorized) {
      return NextResponse.json(
        { success: false, error: auth.error },
        { status: auth.status }
      );
    }

    const url = req.nextUrl;
    const data = await InquiryService.listInquiries({
      q: url.searchParams.get("q") ?? undefined,
      status: url.searchParams.get("status") ?? undefined,
      inquiryType: url.searchParams.get("inquiryType") ?? undefined,
      from: url.searchParams.get("from") ?? undefined,
      to: url.searchParams.get("to") ?? undefined,
    });

    return NextResponse.json({
      success: true,
      summary: data.summary,
      inquiries: data.inquiries,
    });
  } catch (err) {
    console.error("[Inquiry] Admin list error", {
      message: err instanceof Error ? err.message : "Unknown error",
    });
    return NextResponse.json(
      { success: false, error: "Failed to load inquiries." },
      { status: 500 }
    );
  }
}
