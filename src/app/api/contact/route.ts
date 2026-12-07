import { NextRequest, NextResponse } from "next/server";
import {
  CONTACT_CONFIRMATION_BODY,
  CONTACT_CONFIRMATION_TITLE,
  contactSubmissionSchema,
} from "@/lib/contact";
import { EmailService } from "@/server/services/EmailService";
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
    const ipKey = `contact:${hashIpAddress(clientIp)}`;
    const rate = checkRateLimit(ipKey, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many enquiries submitted. Please wait before trying again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const validation = contactSubmissionSchema.safeParse(parsedJson);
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
          message: CONTACT_CONFIRMATION_TITLE,
          detail: CONTACT_CONFIRMATION_BODY,
        },
        { status: 202 }
      );
    }

    const delivery = await EmailService.sendContactEnquiry(validation.data);
    if (!delivery.accepted) {
      console.error("[Contact] Email delivery failed", {
        provider: delivery.provider,
      });
      return NextResponse.json(
        {
          success: false,
          error:
            "We could not deliver your enquiry right now. Please email us directly or try again shortly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: CONTACT_CONFIRMATION_TITLE,
        detail: CONTACT_CONFIRMATION_BODY,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error:
          "We could not process your enquiry right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
