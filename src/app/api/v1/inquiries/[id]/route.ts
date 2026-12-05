import { NextRequest, NextResponse } from "next/server";
import { updateInquirySchema } from "@/lib/inquiries";
import {
  authorizeInquiryAdmin,
  InquiryService,
} from "@/server/services/InquiryService";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await authorizeInquiryAdmin();
    if (!auth.authorized) {
      return NextResponse.json(
        { success: false, error: auth.error },
        { status: auth.status }
      );
    }

    const { id } = await context.params;
    const inquiry = await InquiryService.getInquiryById(id);
    if (!inquiry) {
      return NextResponse.json(
        { success: false, error: "Inquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, inquiry });
  } catch (err) {
    console.error("[Inquiry] Admin detail error", {
      message: err instanceof Error ? err.message : "Unknown error",
    });
    return NextResponse.json(
      { success: false, error: "Failed to load inquiry details." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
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

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Malformed JSON request body." },
        { status: 400 }
      );
    }

    const validation = updateInquirySchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: validation.error.issues[0]?.message ?? "Invalid update payload.",
        },
        { status: 400 }
      );
    }

    const { id } = await context.params;
    const updated = await InquiryService.updateInquiry(
      id,
      validation.data,
      auth.actor
    );
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Inquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, inquiry: updated });
  } catch (err) {
    console.error("[Inquiry] Admin update error", {
      message: err instanceof Error ? err.message : "Unknown error",
    });
    return NextResponse.json(
      { success: false, error: "Failed to update inquiry." },
      { status: 500 }
    );
  }
}
