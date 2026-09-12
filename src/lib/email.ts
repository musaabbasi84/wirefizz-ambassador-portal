import { Resend } from "resend";
export async function sendEmail(to:string, subject:string, html:string) {
  if (!process.env.RESEND_API_KEY) { console.info(`[DEV EMAIL] ${to} | ${subject} | ${html.replace(/<[^>]+>/g,' ')}`); return; }
  const resend = new Resend(process.env.RESEND_API_KEY);
  await resend.emails.send({ from: process.env.EMAIL_FROM || 'WireFizz <noreply@example.com>', to, subject, html });
}
