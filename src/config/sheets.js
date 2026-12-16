import { runSecurityFirewall } from "../security/firewall.ts";

/**
 * Google Sheets Apps Script Web App endpoint (optional).
 * Replace this URL with your deployed Google Apps Script Web App URL
 * when connecting a live clinic spreadsheet alongside Resend emails.
 */
export const GOOGLE_SHEETS_WEBAPP_URL =
  "https://script.google.com/macros/s/AKfycbwk84UqXeJlQzzIL2ud8bJyAT2QwMZNjrZI32QqNWW6SzQrLMHRbCn2yf7xwily8YLvRw/exec";

/**
 * Runs the TypeScript security firewall, then submits sanitized form payloads
 * to Google Sheets Apps Script (or falls back to /api/send-email).
 */
export async function submitToGoogleSheets(rawPayload) {
  const verdict = runSecurityFirewall(rawPayload);
  if (!verdict.allowed) {
    return { ok: false, blocked: true, error: verdict.reason };
  }

  const body = JSON.stringify(verdict.payload);

  if (GOOGLE_SHEETS_WEBAPP_URL) {
    try {
      await fetch(GOOGLE_SHEETS_WEBAPP_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body,
      });
      return { ok: true, sheets: true };
    } catch {
      return { ok: false, sheets: false };
    }
  }

  try {
    const res = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok && data.ok !== false, ...data };
  } catch {
    return { ok: false };
  }
}
