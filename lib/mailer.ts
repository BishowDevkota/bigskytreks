import nodemailer, { type Transporter } from "nodemailer";

// All outbound email goes through one SMTP server, configured in .env:
//
//   SMTP_HOST   e.g. smtp.gmail.com
//   SMTP_PORT   587 (STARTTLS) or 465 (SSL)
//   SMTP_USER   the mailbox to log in as
//   SMTP_PASS   its password (for Gmail, an App Password)
//   SMTP_FROM   optional sender, e.g. "Big Sky Treks <info@example.com>";
//               defaults to "Big Sky Treks <SMTP_USER>"
//
// Gmail and most providers only let you send as the mailbox you log in with
// (or an alias set up on it), so SMTP_FROM should use that address.

let transporter: Transporter | null = null;
let transporterKey = "";

/**
 * The shared SMTP connection, created on first use. It is rebuilt whenever the
 * SMTP settings change (e.g. a new password in .env picked up by the dev
 * server), so a stale login is never reused.
 */
export function getTransporter(): Transporter {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) {
    throw new Error(
      "SMTP is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASS in your environment."
    );
  }
  const port = Number(process.env.SMTP_PORT) || 587;
  const key = [host, port, user, pass].join("\n");
  if (!transporter || key !== transporterKey) {
    transporter?.close();
    transporterKey = key;
    transporter = nodemailer.createTransport({
      host,
      port,
      // Port 465 is SSL from the start; 587 and 25 upgrade with STARTTLS.
      secure: port === 465,
      auth: { user, pass },
      // Fail fast rather than hanging a request when the server is unreachable.
      connectionTimeout: 15_000,
      greetingTimeout: 15_000,
      socketTimeout: 30_000,
    });
  }
  return transporter;
}

/** The "From" address used for all outbound email. */
export function getEmailFrom(): string {
  return process.env.SMTP_FROM || `"Big Sky Treks" <${process.env.SMTP_USER}>`;
}

type SendEmailArgs = {
  to: string | string[];
  subject: string;
  html: string;
  from?: string;
  replyTo?: string;
  headers?: Record<string, string>;
};

/**
 * Low-level send helper used by every email module. Throws on failure so
 * callers can log/retry. Returns the SMTP message id.
 */
export async function sendEmail({
  to,
  subject,
  html,
  from,
  replyTo,
  headers,
}: SendEmailArgs): Promise<{ id: string | null }> {
  const info = await getTransporter().sendMail({
    from: from || getEmailFrom(),
    to,
    subject,
    html,
    ...(replyTo ? { replyTo } : {}),
    ...(headers ? { headers } : {}),
  });

  if (info.rejected?.length) {
    throw new Error(`SMTP server rejected recipient(s): ${info.rejected.join(", ")}`);
  }

  return { id: info.messageId ?? null };
}
