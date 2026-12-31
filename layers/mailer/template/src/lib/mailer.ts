import nodemailer, { type Transporter } from "nodemailer";

export interface EmailMessage {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}

export interface EmailResult {
  messageId: string;
}

function readRequiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

let cachedTransporter: Transporter | null = null;
let cachedFrom: string | null = null;

export function getMailer(): { transporter: Transporter; from: string } {
  if (!cachedTransporter || !cachedFrom) {
    const host = readRequiredEnv("SMTP_HOST");
    const from = readRequiredEnv("MAIL_FROM");
    const port = Number(process.env.SMTP_PORT ?? "587");
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error(`Invalid SMTP_PORT value: ${process.env.SMTP_PORT}`);
    }
    const secure = process.env.SMTP_SECURE === "true";
    const user = process.env.SMTP_USER?.trim();
    const pass = process.env.SMTP_PASS?.trim();

    cachedTransporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: user && pass ? { user, pass } : undefined,
    });
    cachedFrom = from;
  }
  return { transporter: cachedTransporter, from: cachedFrom };
}

export async function sendEmail(message: EmailMessage): Promise<EmailResult> {
  const { transporter, from } = getMailer();
  const info = await transporter.sendMail({
    from,
    to: message.to,
    subject: message.subject,
    text: message.text,
    html: message.html,
    replyTo: message.replyTo,
  });
  return { messageId: info.messageId };
}
