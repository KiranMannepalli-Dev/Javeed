/**
 * Google Sheets Apps Script Web App endpoint.
 * Replace this URL with your deployed Google Apps Script Web App URL
 * when connecting the live clinic spreadsheet.
 */
export const GOOGLE_SHEETS_WEBAPP_URL = "";

/**
 * Submits form payloads (booking or enquiry) to Google Sheets.
 * Falls back gracefully to a simulated success in demo mode when URL is unset.
 */
export async function submitToGoogleSheets(payload) {
  if (!GOOGLE_SHEETS_WEBAPP_URL) {
    await new Promise((resolve) => setTimeout(resolve, 750));
    return { ok: true, demo: true };
  }

  const response = await fetch(GOOGLE_SHEETS_WEBAPP_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      submittedAt: new Date().toISOString(),
    }),
  });

  return { ok: response.ok || response.type === "opaque", demo: false };
}
