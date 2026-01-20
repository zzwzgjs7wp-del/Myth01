import nodemailer from "nodemailer";
import { logInfo, logWarn } from "@/lib/logger";

export type EmailPayload = {
  to: string;
  subject: string;
  html: string;
  text?: string;
};

const hasSmtp =
  process.env.SMTP_HOST &&
  process.env.SMTP_PORT &&
  process.env.SMTP_USER &&
  process.env.SMTP_PASS;

let transporter: nodemailer.Transporter | null = null;

if (hasSmtp) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

export async function sendEmail(payload: EmailPayload) {
  if (!transporter) {
    logWarn("SMTP not configured. Email will be logged only.", payload);
    return { ok: false, logged: true };
  }

  const from = process.env.SMTP_FROM ?? "RecruitCo <no-reply@example.com>";
  await transporter.sendMail({ from, ...payload });
  logInfo("Email sent", { to: payload.to, subject: payload.subject });
  return { ok: true };
}

export function renderTemplate(
  template: "application" | "alert" | "interview",
  data: Record<string, string>
) {
  if (template === "application") {
    return {
      subject: `Application received: ${data.jobTitle}`,
      html: `
        <div style="font-family:Arial,sans-serif">
          <h2>Thanks for applying, ${data.name}</h2>
          <p>We received your application for ${data.jobTitle}. We'll keep you updated.</p>
        </div>
      `
    };
  }

  if (template === "interview") {
    return {
      subject: `Interview invite: ${data.jobTitle}`,
      html: `
        <div style="font-family:Arial,sans-serif">
          <h2>Interview invite</h2>
          <p>Hello ${data.name},</p>
          <p>
            You are invited to interview for ${data.jobTitle}. Please reply with your
            availability, and we will send a calendar invite.
          </p>
        </div>
      `
    };
  }

  return {
    subject: `New jobs match your alert`,
    html: `
      <div style="font-family:Arial,sans-serif">
        <h2>New roles are available</h2>
        <p>We found ${data.count} new roles that match your alert.</p>
      </div>
    `
  };
}
