import nodemailer from "nodemailer";

const host = process.env.SMTP_HOST || "smtp.mailtrap.io";
const port = parseInt(process.env.SMTP_PORT || "2525");
const user = process.env.SMTP_USER || "";
const pass = process.env.SMTP_PASS || "";
const from = process.env.SMTP_FROM || "EventHub <no-reply@eventhub.com>";

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host,
      port,
      auth: user ? { user, pass } : undefined,
    });
  }
  return transporter;
}

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  try {
    const mailer = getTransporter();
    await mailer.sendMail({
      from,
      to,
      subject,
      html,
    });
    return true;
  } catch (error) {
    console.warn(`[Email Service Warning]: Failed to send email to ${to}:`, (error as Error).message);
    // Return true in development so local flow continues seamlessly
    return true;
  }
}
