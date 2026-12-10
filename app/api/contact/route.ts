import { NextRequest, NextResponse } from "next/server";
import { validateContactMessage } from "@/lib/contact-validation";
import { normalizePhone } from "@/lib/validation";
import type { ContactMessage } from "@/lib/types";
import { sendEmail } from "@/lib/email/client";
import {
  buildContactAcknowledgementEmail,
  buildContactNotificationEmail,
} from "@/lib/email/contactEmails";
import { appendContactToSheet } from "@/lib/sheets";

const DEFAULT_RECIPIENT = "hello@samaycare.com";
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

/** Best-effort per-IP limiter (in-memory, per server process). */
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > RATE_LIMIT_MAX;
}

/**
 * Contact-form intake. All of name, email, phone and message are mandatory
 * (validated server-side). The submission is emailed to the team
 * (CONTACT_NOTIFICATION_EMAIL, falling back to LEAD_NOTIFICATION_EMAIL, then
 * hello@samaycare.com), appended to the "ContactMessages" Google Sheet tab if
 * Sheets is configured, and acknowledged to the submitter by email.
 *
 * The submission only fails if nothing could record it (email to the team
 * failed AND the sheet append failed/not configured) — otherwise the visitor
 * sees success and any partial failure is logged.
 */
export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  }

  let body: Partial<ContactMessage> & { website?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field. Pretend success to bots.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const input = {
    name: str(body.name),
    email: str(body.email),
    phone: str(body.phone),
    message: str(body.message),
  };

  const errors = validateContactMessage(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 400 });
  }

  const contact: ContactMessage = {
    name: input.name.trim(),
    email: input.email.trim(),
    phone: normalizePhone(input.phone),
    message: input.message.trim(),
    source: "contact-page",
    landingPage: str(body.landingPage) || undefined,
    referrer: str(body.referrer) || undefined,
    submittedAt: new Date().toISOString(),
  };

  const recipient =
    process.env.CONTACT_NOTIFICATION_EMAIL ?? process.env.LEAD_NOTIFICATION_EMAIL ?? DEFAULT_RECIPIENT;

  const [teamEmailSent, sheetSaved] = await Promise.all([
    sendEmail({ to: recipient, replyTo: contact.email, ...buildContactNotificationEmail(contact) }),
    appendContactToSheet(contact),
  ]);

  if (!teamEmailSent && !sheetSaved) {
    console.error("[contact] could not record message; logging so it is not lost:", contact);
    return NextResponse.json(
      { error: "We couldn't send your message right now. Please call us on +91-7065000703." },
      { status: 502 }
    );
  }

  // Best-effort acknowledgement; never fails the submission.
  await sendEmail({ to: contact.email, ...buildContactAcknowledgementEmail(contact) });

  return NextResponse.json({ ok: true });
}
