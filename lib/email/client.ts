import nodemailer, { type Transporter } from "nodemailer";

type Provider = "zeptomail" | "zoho";

let cachedTransporter: Transporter | null = null;
let cachedProvider: Provider | null = null;

/**
 * ZeptoMail (preferred) is used when ZEPTOMAIL_TOKEN is set; otherwise falls
 * back to Zoho SMTP when ZOHO_SMTP_HOST/USER/PASS are set; otherwise null.
 */
function getProvider(): Provider | null {
  if (process.env.ZEPTOMAIL_TOKEN) return "zeptomail";
  if (process.env.ZOHO_SMTP_HOST && process.env.ZOHO_SMTP_USER && process.env.ZOHO_SMTP_PASS) {
    return "zoho";
  }
  return null;
}

function getTransporter(provider: Provider): Transporter {
  if (cachedTransporter && cachedProvider === provider) return cachedTransporter;

  if (provider === "zeptomail") {
    const port = Number(process.env.ZEPTOMAIL_PORT ?? "587");
    cachedTransporter = nodemailer.createTransport({
      host: process.env.ZEPTOMAIL_HOST ?? "smtp.zeptomail.in",
      port,
      secure: port === 465,
      auth: {
        user: process.env.ZEPTOMAIL_USER ?? "emailapikey",
        pass: process.env.ZEPTOMAIL_TOKEN,
      },
    });
  } else {
    const port = Number(process.env.ZOHO_SMTP_PORT ?? "465");
    cachedTransporter = nodemailer.createTransport({
      host: process.env.ZOHO_SMTP_HOST,
      port,
      secure: port === 465,
      auth: {
        user: process.env.ZOHO_SMTP_USER,
        pass: process.env.ZOHO_SMTP_PASS,
      },
    });
  }
  cachedProvider = provider;
  return cachedTransporter;
}

/** Address emails are sent from. ZeptoMail requires a verified-domain address. */
export function getFromAddress(): string | undefined {
  return process.env.EMAIL_FROM_ADDRESS ?? process.env.ZOHO_SMTP_USER;
}

type SendEmailInput = {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
};

/**
 * Sends via ZeptoMail SMTP (ZEPTOMAIL_TOKEN) or Zoho Mail SMTP (see
 * .env.example); otherwise logs and no-ops, matching the fallback pattern
 * used for the other optional integrations in this project (see
 * docs/PENDING_INTEGRATIONS.md).
 */
export async function sendEmail(input: SendEmailInput): Promise<boolean> {
  const provider = getProvider();
  const fromAddress = getFromAddress();
  if (!provider || !fromAddress) {
    console.info("[email] email not configured; skipping send to", input.to, "-", input.subject);
    return false;
  }

  const fromName = process.env.EMAIL_FROM_NAME ?? "Samay Care";

  try {
    await getTransporter(provider).sendMail({
      from: `"${fromName}" <${fromAddress}>`,
      to: input.to,
      replyTo: input.replyTo,
      subject: input.subject,
      html: input.html,
      text: input.text,
    });
    return true;
  } catch (err) {
    console.error("[email] failed to send:", input.subject, "to", input.to, err);
    return false;
  }
}
