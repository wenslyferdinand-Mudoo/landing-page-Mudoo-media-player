// Vercel serverless function — Newsletter subscription
// Sends a notification email to the admin on each new subscription.
// Note: Vercel serverless does not have persistent DB by default — for now we just notify
// the admin. The Emergent backend keeps the MongoDB record when running in dev/preview.

import { Resend } from "resend";

const SENDER_EMAIL = process.env.SENDER_EMAIL || "onboarding@resend.dev";
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || "mudooplayer.feedback@gmail.com";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const setCors = (res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
};

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "method_not_allowed" });
  }

  const { email = "", locale = "fr" } =
    typeof req.body === "object" && req.body !== null ? req.body : {};
  const emailT = String(email).trim().toLowerCase();

  if (!EMAIL_RE.test(emailT)) {
    return res.status(400).json({ success: false, error: "invalid_email" });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("[newsletter] RESEND_API_KEY missing");
    return res.status(500).json({ success: false, error: "email_service_unavailable" });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: SENDER_EMAIL,
      to: [NOTIFY_EMAIL],
      subject: `[Mudoo Newsletter] Nouveau subscriber — ${emailT}`,
      html: `
        <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:auto;padding:24px;background:#0a0a0e;color:#e2e8f0;border-radius:16px">
          <h2 style="margin:0 0 12px;color:#5EEAD4">Nouveau subscriber Mudoo</h2>
          <table style="width:100%;border-collapse:collapse;margin-top:12px">
            <tr><td style="padding:8px 0;color:#94a3b8">Email</td><td style="color:#fff">${esc(emailT)}</td></tr>
            <tr><td style="padding:8px 0;color:#94a3b8">Locale</td><td style="color:#fff">${esc(locale)}</td></tr>
            <tr><td style="padding:8px 0;color:#94a3b8">Date</td><td style="color:#fff">${new Date().toISOString().replace("T", " ").slice(0, 16)} UTC</td></tr>
          </table>
        </div>
      `,
    });

    return res.status(200).json({ success: true, message: "subscribed", email: emailT });
  } catch (err) {
    console.error("[newsletter] unexpected:", err);
    return res.status(500).json({ success: false, error: "internal_error" });
  }
}
