import { env } from "@/env";

type Email = { to: string; subject: string; text: string };

/**
 * No email service is connected yet. In development, emails are printed in the
 * dev server terminal. In production this throws, so the site can't launch
 * without real email. Connect a service (such as Resend) here before launch.
 */
export async function sendEmail({ to, subject, text }: Email) {
  if (process.env.NODE_ENV !== "production" || env.UNSAFE_LOG_EMAILS === "true") {
    console.info(`\n[email] To: ${to}\n[email] Subject: ${subject}\n${text}\n`);
    return;
  }
  throw new Error("No email service is connected. See src/lib/email.ts.");
}
