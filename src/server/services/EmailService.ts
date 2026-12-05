import { escapeHtml } from "@/lib/inquiries";
import { siteConfig } from "@/config/site";

export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export interface EmailDeliveryResult {
  accepted: boolean;
  provider: string;
  messageId?: string;
  error?: string;
}

export type EmailTransport = (msg: EmailMessage) => Promise<EmailDeliveryResult>;

let customTransport: EmailTransport | null = null;

/**
 * Allows automated tests to inject a deterministic email transport without touching production code paths.
 */
export function setEmailTransportForTest(transport: EmailTransport | null): void {
  customTransport = transport;
}

export function isValidSenderAddress(fromAddress: string): boolean {
  const trimmed = fromAddress.trim();
  const angleMatch = trimmed.match(/^[^<>]*<\s*([^<>\s@]+@[^<>\s@]+\.[^<>\s@]+)\s*>$/);
  if (angleMatch) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

async function sendViaConfiguredProvider(msg: EmailMessage): Promise<EmailDeliveryResult> {
  if (customTransport) {
    return customTransport(msg);
  }

  const fromAddress =
    process.env.EMAIL_FROM || `THEKOLLI Technologies <noreply@thekolli.com>`;

  if (!isValidSenderAddress(fromAddress)) {
    return {
      accepted: false,
      provider: "config",
      error: "INVALID_EMAIL_FROM: Configure EMAIL_FROM as 'Name <email@domain>' or 'email@domain'.",
    };
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [msg.to],
          subject: msg.subject,
          html: msg.html,
          text: msg.text,
          ...(msg.replyTo ? { reply_to: msg.replyTo } : {}),
        }),
      });

      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        return {
          accepted: false,
          provider: "resend",
          error: `Resend HTTP ${res.status}${errBody ? `: ${errBody.slice(0, 180)}` : ""}`,
        };
      }

      const data = (await res.json().catch(() => ({}))) as { id?: string };
      return {
        accepted: true,
        provider: "resend",
        messageId: data.id,
      };
    } catch (err) {
      return {
        accepted: false,
        provider: "resend",
        error: err instanceof Error ? err.message : "Network error contacting Resend",
      };
    }
  }

  const webhookUrl = process.env.EMAIL_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      const secret = process.env.EMAIL_WEBHOOK_SECRET?.trim();
      if (secret) {
        headers["x-webhook-secret"] = secret;
      }

      const res = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({ from: fromAddress, ...msg }),
      });

      if (!res.ok) {
        return {
          accepted: false,
          provider: "webhook",
          error: `Email webhook HTTP ${res.status}`,
        };
      }

      return { accepted: true, provider: "webhook" };
    } catch (err) {
      return {
        accepted: false,
        provider: "webhook",
        error: err instanceof Error ? err.message : "Network error contacting email webhook",
      };
    }
  }

  return {
    accepted: false,
    provider: "unconfigured",
    error: "EMAIL_PROVIDER_NOT_CONFIGURED: Set RESEND_API_KEY or EMAIL_WEBHOOK_URL.",
  };
}

export interface InquiryNotificationPayload {
  referenceCode: string;
  fullName: string;
  email: string;
  company?: string | null;
  inquiryType: string;
  subject: string;
  message: string;
  createdAt: Date;
}

export function buildInternalInquiryEmail(
  inquiry: InquiryNotificationPayload
): EmailMessage {
  const recipient =
    process.env.INQUIRY_NOTIFICATION_TO?.trim() || siteConfig.contact.inquiriesEmail;
  const submittedAt = inquiry.createdAt.toISOString();
  const safeName = escapeHtml(inquiry.fullName);
  const safeEmail = escapeHtml(inquiry.email);
  const safeCompany = escapeHtml(inquiry.company || "Not provided");
  const safeType = escapeHtml(inquiry.inquiryType);
  const safeSubject = escapeHtml(inquiry.subject);
  const safeMessage = escapeHtml(inquiry.message).replace(/\n/g, "<br />");

  const html = `
    <div style="background:#F8F4EC;padding:32px 16px;font-family:Arial,sans-serif;color:#342722;">
      <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #D9B99B;border-radius:16px;overflow:hidden;">
        <div style="background:#342722;padding:22px 28px;border-bottom:3px solid #C5963E;">
          <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C5963E;">
            THEKOLLI TECHNOLOGIES &middot; NEW BUSINESS INQUIRY
          </p>
          <h1 style="margin:8px 0 0;font-size:20px;color:#F8F4EC;">
            ${safeSubject}
          </h1>
        </div>
        <div style="padding:26px 28px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr><td style="padding:6px 0;color:#5C4B44;width:140px;">Inquiry ID</td><td style="padding:6px 0;font-weight:bold;color:#8E1B22;">${escapeHtml(inquiry.referenceCode)}</td></tr>
            <tr><td style="padding:6px 0;color:#5C4B44;">Full Name</td><td style="padding:6px 0;">${safeName}</td></tr>
            <tr><td style="padding:6px 0;color:#5C4B44;">Business Email</td><td style="padding:6px 0;">${safeEmail}</td></tr>
            <tr><td style="padding:6px 0;color:#5C4B44;">Company</td><td style="padding:6px 0;">${safeCompany}</td></tr>
            <tr><td style="padding:6px 0;color:#5C4B44;">Inquiry Type</td><td style="padding:6px 0;">${safeType}</td></tr>
            <tr><td style="padding:6px 0;color:#5C4B44;">Submission Date</td><td style="padding:6px 0;">${escapeHtml(submittedAt)}</td></tr>
          </table>
          <div style="margin-top:20px;padding:16px;background:#F8F4EC;border-left:3px solid #8E1B22;border-radius:6px;">
            <p style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:#8E1B22;">Message</p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#342722;">${safeMessage}</p>
          </div>
        </div>
      </div>
    </div>
  `.trim();

  const text = [
    `THEKOLLI Technologies — New Business Inquiry`,
    `Inquiry ID: ${inquiry.referenceCode}`,
    `Full Name: ${inquiry.fullName}`,
    `Business Email: ${inquiry.email}`,
    `Company: ${inquiry.company || "Not provided"}`,
    `Inquiry Type: ${inquiry.inquiryType}`,
    `Subject: ${inquiry.subject}`,
    `Submission Date: ${submittedAt}`,
    ``,
    `Message:`,
    inquiry.message,
  ].join("\n");

  return {
    to: recipient,
    replyTo: inquiry.email,
    subject: `[${inquiry.referenceCode}] ${inquiry.inquiryType}: ${inquiry.subject}`,
    html,
    text,
  };
}

export function buildVisitorAcknowledgmentEmail(
  inquiry: InquiryNotificationPayload
): EmailMessage {
  const safeName = escapeHtml(inquiry.fullName);
  const safeRef = escapeHtml(inquiry.referenceCode);

  const html = `
    <div style="background:#F8F4EC;padding:32px 16px;font-family:Arial,sans-serif;color:#342722;">
      <div style="max-width:580px;margin:0 auto;background:#FFFFFF;border:1px solid #D9B99B;border-radius:16px;overflow:hidden;">
        <div style="background:#342722;padding:22px 28px;border-bottom:3px solid #C5963E;">
          <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C5963E;">
            THEKOLLI TECHNOLOGIES
          </p>
          <h1 style="margin:8px 0 0;font-size:20px;color:#F8F4EC;">
            Your inquiry has been received.
          </h1>
        </div>
        <div style="padding:26px 28px;font-size:14px;line-height:1.6;color:#342722;">
          <p>Hello ${safeName},</p>
          <p>Thank you for contacting THEKOLLI Technologies. Our team will review your message and get in touch if further discussion is required.</p>
          <p style="margin-top:16px;font-size:13px;color:#5C4B44;">Reference ID: <strong style="color:#8E1B22;">${safeRef}</strong></p>
        </div>
      </div>
    </div>
  `.trim();

  const text = [
    `Hello ${inquiry.fullName},`,
    ``,
    `Your inquiry has been received.`,
    `Thank you for contacting THEKOLLI Technologies. Our team will review your message and get in touch if further discussion is required.`,
    ``,
    `Reference ID: ${inquiry.referenceCode}`,
  ].join("\n");

  return {
    to: inquiry.email,
    subject: `Inquiry Received (${inquiry.referenceCode}) — THEKOLLI Technologies`,
    html,
    text,
  };
}

export class EmailService {
  static async sendInternalInquiryNotification(
    inquiry: InquiryNotificationPayload
  ): Promise<EmailDeliveryResult> {
    return sendViaConfiguredProvider(buildInternalInquiryEmail(inquiry));
  }

  static async sendVisitorAcknowledgment(
    inquiry: InquiryNotificationPayload
  ): Promise<EmailDeliveryResult> {
    return sendViaConfiguredProvider(buildVisitorAcknowledgmentEmail(inquiry));
  }
}
