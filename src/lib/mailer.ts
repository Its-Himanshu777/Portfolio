import nodemailer, { type Transporter } from "nodemailer";
import { escapeHtml } from "@/lib/validation";

interface MailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface MailDeliveryResult {
  mode: "smtp" | "preview";
  messageId: string;
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      !process.env.SMTP_USER.includes("your-email@example.com")
  );
}

let cachedTransporter: Transporter | null = null;

function getTransporter(): Transporter {
  if (cachedTransporter) {
    return cachedTransporter;
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;

  cachedTransporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  return cachedTransporter;
}

export async function sendPortfolioEmail(payload: MailPayload): Promise<MailDeliveryResult> {
  if (!isSmtpConfigured()) {
    return {
      mode: "preview",
      messageId: `preview-${Date.now()}`,
    };
  }

  const transporter = getTransporter();
  const fromAddress =
    process.env.CONTACT_FROM_EMAIL || `"Portfolio Contact" <${process.env.SMTP_USER}>`;
  const toAddress = process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER || "";

  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessage = escapeHtml(payload.message).replace(/\n/g, "<br />");

  const info = await transporter.sendMail({
    from: fromAddress,
    to: toAddress,
    replyTo: `${payload.name} <${payload.email}>`,
    subject: `[Portfolio] ${payload.subject}`,
    text: [
      `New portfolio inquiry`,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Subject: ${payload.subject}`,
      "",
      payload.message,
    ].join("\n"),
    html: `
      <div style="font-family: Inter, Segoe UI, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #e2e8f0; border-radius: 12px; padding: 24px; border: 1px solid #1e293b;">
        <h2 style="margin: 0 0 16px; color: #22d3ee; font-size: 20px;">New Portfolio Message</h2>
        <p style="margin: 6px 0;"><strong>From:</strong> ${safeName} (${safeEmail})</p>
        <p style="margin: 6px 0;"><strong>Subject:</strong> ${safeSubject}</p>
        <hr style="border: none; border-top: 1px solid #1e293b; margin: 16px 0;" />
        <div style="line-height: 1.6; color: #cbd5e1;">${safeMessage}</div>
      </div>
    `,
  });

  return {
    mode: "smtp",
    messageId: info.messageId,
  };
}
