// Vercel serverless function — Contact form
// Runs on Node.js runtime, deployed to /api/contact at production URL.
// Reads RESEND_API_KEY from Vercel env vars.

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

  // ---- Validation ----
  const { name = "", email = "", message = "", locale = "fr" } =
    typeof req.body === "object" && req.body !== null ? req.body : {};

  const errors = [];
  const nameT = String(name).trim();
  const emailT = String(email).trim();
  const messageT = String(message).trim();

  if (nameT.length < 2 || nameT.length > 120) errors.push("name");
  if (!EMAIL_RE.test(emailT)) errors.push("email");
  if (messageT.length < 5 || messageT.length > 4000) errors.push("message");

  if (errors.length) {
    return res.status(400).json({ success: false, error: "invalid_fields", fields: errors });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("[contact] RESEND_API_KEY is not set in Vercel env vars");
    return res.status(500).json({ success: false, error: "email_service_unavailable" });
  }

  // ---- Send ----
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const html = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:auto;padding:28px;background:#0a0a0e;color:#e2e8f0;border-radius:16px;border:1px solid rgba(255,255,255,0.08)">
        <h2 style="margin:0 0 18px;background:linear-gradient(90deg,#5EEAD4,#A78BFA);-webkit-background-clip:text;background-clip:text;color:transparent;font-size:22px">Nouveau message Mudoo</h2>
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:8px 0;color:#94a3b8;width:90px">De</td><td style="color:#fff;font-weight:600">${esc(nameT)}</td></tr>
          <tr><td style="padding:8px 0;color:#94a3b8">Email</td><td><a href="mailto:${esc(emailT)}" style="color:#5EEAD4;text-decoration:none">${esc(emailT)}</a></td></tr>
          <tr><td style="padding:8px 0;color:#94a3b8">Locale</td><td style="color:#fff">${esc(locale)}</td></tr>
          <tr><td style="padding:8px 0;color:#94a3b8">Date</td><td style="color:#fff">${new Date().toISOString().replace("T", " ").slice(0, 16)} UTC</td></tr>
        </table>
        <div style="margin-top:20px;padding:18px;background:rgba(255,255,255,0.03);border-left:3px solid #5EEAD4;border-radius:8px">
          <div style="color:#94a3b8;font-size:11px;text-transform:uppercase;letter-spacing:0.2em;margin-bottom:10px">Message</div>
          <div style="color:#f1f5f9;white-space:pre-wrap;line-height:1.6">${esc(messageT)}</div>
        </div>
        <p style="margin-top:24px;color:#64748b;font-size:12px;text-align:center">
          Répondez directement à cet email — le visiteur recevra votre réponse à <strong style="color:#94a3b8">${esc(emailT)}</strong>
        </p>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from: SENDER_EMAIL,
      to: [NOTIFY_EMAIL],
      reply_to: [emailT],
      subject: `[Mudoo Contact] ${nameT} — ${String(locale).toUpperCase()}`,
      html,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return res.status(502).json({ success: false, error: "send_failed", detail: error.message });
    }

    return res.status(200).json({ success: true, id: data?.id || null, message: "received" });
  } catch (err) {
    console.error("[contact] unexpected:", err);
    return res.status(500).json({ success: false, error: "internal_error" });
  }
}
