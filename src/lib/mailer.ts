import nodemailer from "nodemailer";

const PORT = Number(process.env.SMTP_PORT || 465);
const SECURE = PORT === 465; // 465 = TLS, 587 = STARTTLS

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: PORT,
  secure: SECURE,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

export async function sendMail(opts: {
  subject: string;
  html: string;
  attachments?: { filename: string; content: Buffer; contentType?: string }[];
}) {
  const from = process.env.CONTACT_FROM || process.env.SMTP_USER!;
  const to = process.env.CONTACT_TO!;
  return transporter.sendMail({ from, to, ...opts });
}
