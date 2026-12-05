import { NextRequest, NextResponse } from "next/server";
import {
  authorizeInquiryAdmin,
  InquiryService,
} from "@/server/services/InquiryService";

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await authorizeInquiryAdmin();
    if (!auth.authorized || !auth.actor) {
      return NextResponse.json(
        { success: false, error: auth.error },
        { status: auth.status }
      );
    }

    const { id } = await context.params;
    const result = await InquiryService.retryInternalNotification(id, auth.actor);

    if (!result.found) {
      return NextResponse.json(
        { success: false, error: "Inquiry not found." },
        { status: 404 }
      );
    }

    if (result.alreadySent) {
      return NextResponse.json(
        {
          success: true,
          alreadySent: true,
          message: "Internal notification was already delivered.",
          inquiry: result.inquiry,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: result.accepted,
        alreadySent: false,
        message: result.accepted
          ? "Internal notification delivered."
          : "Notification retry failed; check provider configuration.",
        inquiry: result.inquiry,
      },
      { status: result.accepted ? 200 : 502 }
    );
  } catch (err) {
    console.error("[Inquiry] Notification retry error", {
      message: err instanceof Error ? err.message : "Unknown error",
    });
    return NextResponse.json(
      { success: false, error: "Failed to retry notification." },
      { status: 500 }
    );
  }
}
