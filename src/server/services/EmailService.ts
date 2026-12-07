import { escapeHtml, type ContactSubmissionInput } from "@/lib/contact";

export const DEFAULT_CONTACT_RECIPIENT = "thekolli.tech@gmail.com";

export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo: string;
}

export interface EmailDeliveryResult {
  accepted: boolean;
  provider: string;
  messageId?: string;
  error?: string;
}

export type EmailTransport = (msg: EmailMessage) => Promise<EmailDeliveryResult>;

let customTransport: EmailTransport | null = null;

export function setEmailTransportForTest(transport: EmailTransport | null): void {
  customTransport = transport;
}

export function isValidSenderAddress(fromAddress: string): boolean {
  const trimmed = fromAddress.trim();
  const angleMatch = trimmed.match(
    /^[^<>]*<\s*([^<>\s@]+@[^<>\s@]+\.[^<>\s@]+)\s*>$/
  );
  if (angleMatch) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

async function sendViaConfiguredProvider(
  msg: EmailMessage
): Promise<EmailDeliveryResult> {
  if (customTransport) {
    return customTransport(msg);
  }

  const fromAddress =
    process.env.EMAIL_FROM || "THEKOLLI Technologies <noreply@thekolli.com>";

  if (!isValidSenderAddress(fromAddress)) {
    return {
      accepted: false,
      provider: "config",
      error: "INVALID_EMAIL_FROM",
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
          reply_to: msg.replyTo,
        }),
      });

      if (!res.ok) {
        return {
          accepted: false,
          provider: "resend",
          error: `Resend HTTP ${res.status}`,
        };
      }

      const data = (await res.json().catch(() => ({}))) as { id?: string };
      return {
        accepted: true,
        provider: "resend",
        messageId: data.id,
      };
    } catch {
      return {
        accepted: false,
        provider: "resend",
        error: "Network error contacting Resend",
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
    } catch {
      return {
        accepted: false,
        provider: "webhook",
        error: "Network error contacting email webhook",
      };
    }
  }

  return {
    accepted: false,
    provider: "unconfigured",
    error: "EMAIL_PROVIDER_NOT_CONFIGURED",
  };
}

export function buildContactEnquiryEmail(
  input: ContactSubmissionInput,
  submittedAt: Date = new Date()
): EmailMessage {
  const recipient =
    process.env.CONTACT_NOTIFICATION_TO?.trim() || DEFAULT_CONTACT_RECIPIENT;
  const timestamp = submittedAt.toISOString();

  const safeName = escapeHtml(input.fullName);
  const safeEmail = escapeHtml(input.email);
  const safeCompany = escapeHtml(input.company || "Not provided");
  const safePhone = escapeHtml(input.phone || "Not provided");
  const safeCountry = escapeHtml(input.country || "Not provided");
  const safeType = escapeHtml(input.inquiryType);
  const safeSubject = escapeHtml(input.subject);
  const safeMessage = escapeHtml(input.message).replace(/\n/g, "<br />");

  const html = `
    <div style="background:#F8F4EC;padding:32px 16px;font-family:Arial,sans-serif;color:#342722;">
      <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #D9B99B;border-radius:16px;overflow:hidden;">
        <div style="background:#342722;padding:22px 28px;border-bottom:3px solid #C5963E;">
          <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C5963E;">
            THEKOLLI TECHNOLOGIES &middot; WEBSITE ENQUIRY
          </p>
          <h1 style="margin:8px 0 0;font-size:20px;color:#F8F4EC;">
            ${safeSubject}
          </h1>
        </div>
        <div style="padding:26px 28px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr><td style="padding:6px 0;color:#5C4B44;width:150px;">Full Name</td><td style="padding:6px 0;font-weight:bold;">${safeName}</td></tr>
            <tr><td style="padding:6px 0;color:#5C4B44;">Email (Reply-To)</td><td style="padding:6px 0;">${safeEmail}</td></tr>
            <tr><td style="padding:6px 0;color:#5C4B44;">Company</td><td style="padding:6px 0;">${safeCompany}</td></tr>
            <tr><td style="padding:6px 0;color:#5C4B44;">Phone</td><td style="padding:6px 0;">${safePhone}</td></tr>
            <tr><td style="padding:6px 0;color:#5C4B44;">Country</td><td style="padding:6px 0;">${safeCountry}</td></tr>
            <tr><td style="padding:6px 0;color:#5C4B44;">Inquiry Type</td><td style="padding:6px 0;">${safeType}</td></tr>
            <tr><td style="padding:6px 0;color:#5C4B44;">Submitted At</td><td style="padding:6px 0;">${escapeHtml(timestamp)}</td></tr>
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
    "THEKOLLI Technologies — Website Enquiry",
    `Full Name: ${input.fullName}`,
    `Email (Reply-To): ${input.email}`,
    `Company: ${input.company || "Not provided"}`,
    `Phone: ${input.phone || "Not provided"}`,
    `Country: ${input.country || "Not provided"}`,
    `Inquiry Type: ${input.inquiryType}`,
    `Subject: ${input.subject}`,
    `Submitted At: ${timestamp}`,
    "",
    "Message:",
    input.message,
  ].join("\n");

  return {
    to: recipient,
    replyTo: input.email,
    subject: `[${input.inquiryType}] ${input.subject}`,
    html,
    text,
  };
}

export class EmailService {
  static async sendContactEnquiry(
    input: ContactSubmissionInput,
    submittedAt: Date = new Date()
  ): Promise<EmailDeliveryResult> {
    return sendViaConfiguredProvider(
      buildContactEnquiryEmail(input, submittedAt)
    );
  }
}
