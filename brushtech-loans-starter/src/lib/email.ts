import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export async function sendAdminEmail(subject: string, html: string, text?: string) {
  const to = process.env.ADMIN_EMAIL!;
  const from = process.env.SMTP_FROM || to;
  await transporter.sendMail({ to, from, subject, html, text: text || html.replace(/<[^>]+>/g, "") });
}
