import { z } from "zod";

export const INQUIRY_TYPES = [
  "Enterprise Software",
  "Artificial Intelligence",
  "Cybersecurity",
  "Technology Services",
  "Product Inquiry",
  "Partnership",
  "General Inquiry",
  "Other",
] as const;

export type InquiryTypeOption = (typeof INQUIRY_TYPES)[number];

export function sanitizeSingleLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
}

export function sanitizeMultiline(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const optionalTrimmed = (max: number) =>
  z
    .string()
    .transform((v) => sanitizeSingleLine(v))
    .pipe(z.string().max(max, `Must be ${max} characters or fewer.`))
    .optional()
    .or(z.literal("").transform(() => undefined));

export const contactSubmissionSchema = z.object({
  fullName: z
    .string({ required_error: "Full name is required." })
    .transform((v) => sanitizeSingleLine(v))
    .pipe(
      z
        .string()
        .min(2, "Full name must be at least 2 characters.")
        .max(120, "Full name must be 120 characters or fewer.")
    ),
  email: z
    .string({ required_error: "Business email is required." })
    .transform((v) => sanitizeSingleLine(v).toLowerCase())
    .pipe(
      z
        .string()
        .email("Please enter a valid business email address.")
        .max(180, "Email address must be 180 characters or fewer.")
    ),
  company: optionalTrimmed(160),
  phone: z
    .string()
    .transform((v) => sanitizeSingleLine(v))
    .pipe(
      z
        .string()
        .max(40, "Phone number must be 40 characters or fewer.")
        .regex(/^[+\d\s().-]*$/, "Phone number contains invalid characters.")
    )
    .optional()
    .or(z.literal("").transform(() => undefined)),
  country: optionalTrimmed(100),
  inquiryType: z.enum(INQUIRY_TYPES, {
    errorMap: () => ({ message: "Please select a valid inquiry type." }),
  }),
  subject: z
    .string({ required_error: "Subject is required." })
    .transform((v) => sanitizeSingleLine(v))
    .pipe(
      z
        .string()
        .min(3, "Subject must be at least 3 characters.")
        .max(180, "Subject must be 180 characters or fewer.")
    ),
  message: z
    .string({ required_error: "Message is required." })
    .transform((v) => sanitizeMultiline(v))
    .pipe(
      z
        .string()
        .min(10, "Message must be at least 10 characters.")
        .max(4000, "Message must be 4000 characters or fewer.")
    ),
  website: z.string().max(200).optional(), // Honeypot field
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;

export const CONTACT_CONFIRMATION_TITLE = "Your inquiry has been received.";
export const CONTACT_CONFIRMATION_BODY =
  "Thank you for contacting THEKOLLI Technologies. Our team will review your message and get in touch if further discussion is required.";
