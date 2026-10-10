import type { ContactMessage } from "@/lib/types";
import { escapeHtml } from "./escapeHtml";
import { BRAND, renderEmailShell } from "./layout";

type Built = { subject: string; html: string; text: string };

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function detailRow(label: string, value: string): string {
  return `<tr>
    <td style="padding:8px 0;font-size:13px;color:${BRAND.textMuted};white-space:nowrap;vertical-align:top;">${label}</td>
    <td style="padding:8px 0 8px 16px;font-size:14px;color:${BRAND.text};font-weight:600;">${value || "—"}</td>
  </tr>`;
}

/** Internal email to the Samay Care team for every contact-form submission. */
export function buildContactNotificationEmail(contact: ContactMessage): Built {
  const name = escapeHtml(contact.name.trim());
  const email = escapeHtml(contact.email.trim());
  const phone = escapeHtml(contact.phone.trim());
  const message = escapeHtml(contact.message.trim()).replace(/\n/g, "<br />");
  const submittedAt = new Date(contact.submittedAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  const subject = `New contact message from ${oneLine(contact.name)}`;

  const bodyHtml = `
    <h1 style="margin:0 0 4px;font-size:20px;font-weight:800;color:${BRAND.navy};">New contact message</h1>
    <p style="margin:0 0 20px;font-size:13px;color:${BRAND.textMuted};">${submittedAt} IST &middot; reply directly to respond</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${BRAND.border};">
      ${detailRow("Name", name)}
      ${detailRow("Email", email)}
      ${detailRow("Phone", phone)}
    </table>
    <p style="margin:20px 0 6px;font-size:13px;color:${BRAND.textMuted};">Message</p>
    <p style="margin:0;font-size:15px;line-height:1.6;color:${BRAND.text};">${message}</p>
  `;

  const html = renderEmailShell({
    previewText: `${oneLine(contact.name)} (${contact.phone.trim()}): ${oneLine(contact.message).slice(0, 80)}`,
    bodyHtml,
  });

  const text = [
    `New contact message (${submittedAt} IST)`,
    ``,
    `Name: ${oneLine(contact.name)}`,
    `Email: ${oneLine(contact.email)}`,
    `Phone: ${oneLine(contact.phone)}`,
    ``,
    contact.message.trim(),
  ].join("\n");

  return { subject, html, text };
}

/** Acknowledgement sent to the person who submitted the form. */
export function buildContactAcknowledgementEmail(contact: ContactMessage): Built {
  const firstName = escapeHtml(contact.name.trim().split(/\s+/)[0] || contact.name.trim());
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://samaycare.com";

  const subject = "We've received your message — Samay Care";

  const bodyHtml = `
    <h1 style="margin:0 0 12px;font-size:22px;font-weight:800;color:${BRAND.navy};">Thank you, ${firstName}.</h1>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:${BRAND.text};">
      We've received your message and our team will get back to you soon on this email or your phone number.
    </p>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:${BRAND.text};">
      If it's urgent, call us on <strong>+91-7065000703</strong>. For a medical emergency, please contact
      emergency medical services or your hospital immediately &mdash; CareBuddy is a non-clinical assistance service.
    </p>
    <p style="margin:24px 0 0;font-size:12px;line-height:1.6;color:${BRAND.textMuted};text-align:center;">
      <a href="${siteUrl}" style="color:${BRAND.teal};text-decoration:none;">samaycare.com</a>
    </p>
  `;

  const html = renderEmailShell({
    previewText: `We've received your message, ${firstName} — we'll be in touch soon.`,
    bodyHtml,
  });

  const text = [
    `Thank you, ${contact.name.trim()}.`,
    ``,
    `We've received your message and our team will get back to you soon on this email or your phone number.`,
    ``,
    `If it's urgent, call us on +91-7065000703. For a medical emergency, contact emergency medical services or your hospital immediately - CareBuddy is a non-clinical assistance service.`,
    ``,
    siteUrl,
    `Samay Care -- Time. Care. Always.`,
  ].join("\n");

  return { subject, html, text };
}
