import "server-only";
import nodemailer from "nodemailer";

function transporter() {
  const host = process.env.SMTP_HOST;
  if (!host) return null;
  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT ?? 587) === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      : undefined,
  });
}

export async function sendEmail(input: { to: string; subject: string; text: string; html?: string }) {
  const mailer = transporter();
  const from = process.env.SMTP_FROM ?? "Tech Delice <no-reply@techdelice.com>";
  if (!mailer) {
    console.log("SMTP is not configured. Email not sent.", { to: input.to, subject: input.subject });
    return false;
  }
  try {
    await mailer.sendMail({ from, to: input.to, subject: input.subject, text: input.text, html: input.html });
    return true;
  } catch (error) {
    console.error("Failed to send email", error);
    return false;
  }
}

export async function sendEnquiryNotification(enquiry: {
  name: string;
  email: string;
  phone: string;
  companyName?: string | null;
  serviceName?: string | null;
  packageName?: string | null;
  offerName?: string | null;
  requirements?: string | null;
  pageUrl?: string | null;
}) {
  const to = process.env.COMPANY_EMAIL ?? process.env.ADMIN_EMAIL;
  if (!to) return false;
  const lines = [
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    enquiry.companyName ? `Company: ${enquiry.companyName}` : "",
    enquiry.serviceName ? `Service: ${enquiry.serviceName}` : "",
    enquiry.packageName ? `Package: ${enquiry.packageName}` : "",
    enquiry.offerName ? `Offer: ${enquiry.offerName}` : "",
    enquiry.pageUrl ? `Page: ${enquiry.pageUrl}` : "",
    "",
    enquiry.requirements ?? "",
  ].filter(Boolean);
  return sendEmail({
    to,
    subject: `New Tech Delice enquiry from ${enquiry.name}`,
    text: lines.join("\n"),
  });
}
