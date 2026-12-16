const CLINIC_EMAIL = "babudentalclinicbydrjaveed@gmail.com";
const FROM_EMAIL = "BABU Dental Clinic <onboarding@resend.dev>";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildEmailPayload(data = {}) {
  const isEnquiry = data.formType === "enquiry";
  const patientName = data.fullName || data.name || "Website Visitor";
  const subject = isEnquiry
    ? `New Enquiry: ${data.subject || "General"} — ${patientName}`
    : `New Appointment Request: ${data.service || data.treatment || "Dental Consultation"} — ${patientName}`;

  const rows = [
    ["Form Type", isEnquiry ? "Contact Enquiry" : "Appointment Booking"],
    ["Patient Name", data.fullName || data.name],
    ["Phone / Contact", data.phone || data.contact],
    ["Email", data.email],
    ["Age", data.age],
    ["Treatment / Service", data.service || data.treatment],
    ["Clinic", data.clinic],
    ["Preferred Date", data.date],
    ["Preferred Time", data.time],
    ["Subject", data.subject],
    ["Message / Notes", data.message || data.notes],
    ["Submitted At", new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })],
  ].filter(([, val]) => val !== undefined && String(val).trim() !== "");

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#1e293b;width:180px;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#334155;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join("");

  const rawPhone = String(data.phone || data.contact || data.contactNo || "");
  const digits = rawPhone.replace(/\D/g, "");
  const waPhone = digits.length === 10 ? "91" + digits : digits;
  const waMsg =
    "Hi " +
    patientName +
    ", your appointment at BABU Dental Clinic, Kandukur" +
    (data.service || data.treatment ? " for " + (data.service || data.treatment) : "") +
    (data.date ? " on " + data.date : "") +
    (data.time ? " at " + data.time : "") +
    " is booked!";
  const waLink = waPhone
    ? `https://wa.me/${waPhone}?text=${encodeURIComponent(waMsg)}`
    : "";

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #d8ecff;border-radius:12px;overflow:hidden;">
      <div style="background:#2563eb;color:#ffffff;padding:20px 24px;">
        <h2 style="margin:0;font-size:18px;">BABU Dental Clinic — Kandukur</h2>
        <p style="margin:4px 0 0;font-size:13px;opacity:0.9;">${escapeHtml(subject)}</p>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:14px;background:#ffffff;">
        ${rowsHtml}
      </table>
      ${
        waLink
          ? `<div style="padding:16px 24px;background:#f8fafc;border-top:1px solid #e2e8f0;"><a href="${waLink}" style="display:inline-block;background:#25D366;color:#ffffff;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:bold;font-size:13px;">Send WhatsApp Confirmation</a></div>`
          : ""
      }
    </div>
  `;

  return {
    from: FROM_EMAIL,
    to: CLINIC_EMAIL,
    reply_to: data.email || undefined,
    subject,
    html,
  };
}

export async function sendResendEmail(data, apiKey) {
  if (!apiKey) {
    throw new Error("Missing RESEND_API_KEY");
  }

  const emailPayload = buildEmailPayload(data);
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(emailPayload),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.message || `Resend error (${response.status})`);
  }
  return result;
}

const ALLOWED_ORIGINS = [
  "https://www.babudental.in",
  "https://babudental.in",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];

const ipHits = new Map();
const IP_WINDOW_MS = 60 * 1000;
const IP_MAX_HITS = 6;

function isAllowedOrigin(req) {
  const origin = req.headers?.origin || "";
  if (!origin) return true;
  if (ALLOWED_ORIGINS.includes(origin)) return true;
  return origin.endsWith(".vercel.app");
}

function checkIpRateLimit(req) {
  const forwarded = req.headers?.["x-forwarded-for"];
  const ip =
    (typeof forwarded === "string" ? forwarded.split(",")[0].trim() : "") ||
    req.socket?.remoteAddress ||
    "unknown";
  const now = Date.now();
  const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < IP_WINDOW_MS);
  if (recent.length >= IP_MAX_HITS) return false;
  recent.push(now);
  ipHits.set(ip, recent);
  return true;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ ok: false, error: "Origin blocked by firewall" });
  }

  if (!checkIpRateLimit(req)) {
    return res.status(429).json({ ok: false, error: "Too many requests" });
  }

  try {
    const raw =
      typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
    if (raw.length > 10000) {
      return res.status(413).json({ ok: false, error: "Payload too large" });
    }
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    if (body.website) {
      return res.status(403).json({ ok: false, error: "Bot submission blocked" });
    }
    const result = await sendResendEmail(body, process.env.RESEND_API_KEY);
    return res.status(200).json({ ok: true, id: result.id });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}
