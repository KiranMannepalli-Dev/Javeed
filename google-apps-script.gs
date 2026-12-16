/**
 * BABU Dental Clinic — Google Apps Script (Appointments + Tick-Box Confirmations + Resend Email)
 *
 * SETUP:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this entire file and Save.
 * 3. (Recommended) Project Settings -> Script Properties -> Add:
 *      RESEND_API_KEY = <your Resend API key>
 * 4. Run `resetFreshSheet` once (authorize when prompted) to create Dashboard + Appointments tabs.
 * 5. Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 6. Copy the Web App URL into `GOOGLE_SHEETS_WEBAPP_URL` in `src/config/sheets.js`.
 */

const CONFIG = {
  SPREADSHEET_ID: "", // Leave empty when bound to your Sheet
  RESEND_API_KEY:
    PropertiesService.getScriptProperties().getProperty("RESEND_API_KEY") ||
    "PASTE_YOUR_RESEND_API_KEY_HERE",
  FROM_EMAIL: "BABU Dental Clinic <onboarding@resend.dev>",
  CLINIC_EMAIL: "babudentalclinicbydrjaveed@gmail.com",
  SEND_PATIENT_CONFIRMATION: false, // Set true only after verifying your custom domain in Resend
};

const COL = {
  BOOKED_AT: 1,
  FULL_NAME: 2,
  PHONE: 3,
  EMAIL: 4,
  AGE: 5,
  TREATMENT: 6,
  CLINIC: 7,
  DATE: 8,
  TIME: 9,
  NOTES: 10,
  CONFIRM_BOX: 11,
  CANCEL_BOX: 12,
  STATUS: 13,
  WHATSAPP: 14,
};

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Empty request body" });
    }

    const data = JSON.parse(e.postData.contents);
    const bookedAt = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone() || "Asia/Kolkata",
      "dd-MMM-yyyy hh:mm a"
    );

    const record = {
      bookedAt: bookedAt,
      fullName: data.fullName || data.name || "",
      phone: data.phone || data.contact || data.contactNo || "",
      email: data.email || "",
      age: data.age || "",
      treatment: data.treatment || data.service || data.subject || "",
      clinic: data.clinic || "Kandukur",
      date: data.date || "",
      time: data.time || "",
      notes: data.notes || data.message || "",
    };

    saveToSheet(record);

    if (
      CONFIG.RESEND_API_KEY &&
      CONFIG.RESEND_API_KEY !== "PASTE_YOUR_RESEND_API_KEY_HERE"
    ) {
      sendClinicEmail(record);
    }

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

/**
 * Simple trigger: automatically updates Status when Confirm/Cancel tick boxes are clicked.
 */
function onEdit(e) {
  if (!e || !e.range) return;
  const sheet = e.range.getSheet();
  if (sheet.getName() !== "Appointments") return;

  const row = e.range.getRow();
  const col = e.range.getColumn();
  if (row < 2) return;

  if (col !== COL.CONFIRM_BOX && col !== COL.CANCEL_BOX) return;

  const checked = e.value === "TRUE";
  const confirmCell = sheet.getRange(row, COL.CONFIRM_BOX);
  const cancelCell = sheet.getRange(row, COL.CANCEL_BOX);
  const statusCell = sheet.getRange(row, COL.STATUS);

  if (col === COL.CONFIRM_BOX && checked) {
    cancelCell.setValue(false);
    statusCell.setValue("Confirmed");
  } else if (col === COL.CANCEL_BOX && checked) {
    confirmCell.setValue(false);
    statusCell.setValue("Canceled");
  } else {
    statusCell.setValue("Pending");
  }
}

function getSpreadsheet() {
  const ss = CONFIG.SPREADSHEET_ID
    ? SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();

  if (!ss) {
    throw new Error(
      "Open Apps Script from Extensions > Apps Script inside your Sheet, OR set CONFIG.SPREADSHEET_ID."
    );
  }
  return ss;
}

function findNextDataRow(sheet) {
  const values = sheet.getRange(1, COL.FULL_NAME, Math.max(sheet.getLastRow(), 1), 1).getValues();
  for (let i = values.length - 1; i >= 0; i--) {
    if (String(values[i][0]).trim() !== "") {
      return i + 2;
    }
  }
  return 2;
}

function saveToSheet(record) {
  const ss = getSpreadsheet();
  const sheet = ensureAppointmentsSheet(ss);
  ensureDashboard(ss);

  const rawPhone = String(record.phone || "").trim();
  const safePhone = rawPhone.startsWith("+") ? "'" + rawPhone : rawPhone;
  const waFormula = buildWhatsAppFormula(record);

  const nextRow = findNextDataRow(sheet);
  sheet
    .getRange(nextRow, 1, 1, COL.WHATSAPP)
    .setValues([
      [
        record.bookedAt,
        record.fullName,
        safePhone,
        record.email,
        record.age,
        record.treatment,
        record.clinic,
        record.date,
        record.time,
        record.notes,
        false,
        false,
        "Pending",
        waFormula,
      ],
    ]);

  // Insert checkboxes & plain-text phone on the new row (works for unlimited rows)
  sheet.getRange(nextRow, COL.CONFIRM_BOX, 1, 2).insertCheckboxes();
  sheet.getRange(nextRow, COL.PHONE).setNumberFormat("@");

  // Ensure the Sheet Filter covers all rows including the new booking
  const existingFilter = sheet.getFilter();
  if (existingFilter) {
    existingFilter.remove();
  }
  sheet.getRange(1, 1, sheet.getMaxRows(), COL.WHATSAPP).createFilter();

  sheet.autoResizeColumns(1, COL.WHATSAPP);
}

function buildWhatsAppFormula(record) {
  const digits = String(record.phone || "").replace(/\D/g, "");
  if (!digits) return "";
  const waPhone = digits.length === 10 ? "91" + digits : digits;
  const msg =
    "Hi " +
    (record.fullName || "there") +
    ", your appointment at BABU Dental Clinic, Kandukur" +
    (record.treatment ? " for " + record.treatment : "") +
    (record.date ? " on " + record.date : "") +
    (record.time ? " at " + record.time : "") +
    " is CONFIRMED. Call +91 95155 48719 for any changes.";
  const url = "https://wa.me/" + waPhone + "?text=" + encodeURIComponent(msg);
  return '=HYPERLINK("' + url + '", "Send WhatsApp")';
}

function ensureAppointmentsSheet(ss) {
  const headers = [
    "Booked At",
    "Full Name",
    "Phone Number",
    "Email Address",
    "Age",
    "Treatment",
    "Clinic",
    "Preferred Date",
    "Preferred Time",
    "Notes",
    "Confirm ✓",
    "Cancel ✗",
    "Status",
    "WhatsApp",
  ];

  let sheet = ss.getSheetByName("Appointments");
  if (!sheet) {
    sheet = ss.insertSheet("Appointments");
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.setRowHeight(1, 36);

    sheet
      .getRange(1, 1, 1, headers.length)
      .setBackground("#0F766E")
      .setFontColor("#FFFFFF")
      .setFontWeight("bold")
      .setVerticalAlignment("middle");

    sheet.getRange("C2:C").setNumberFormat("@");

    // Open-ended range M2:M applies Status colors to unlimited rows
    const statusRange = sheet.getRange("M2:M");
    sheet.setConditionalFormatRules([
      buildStatusRule(statusRange, "Pending", "#FEF3C7", "#92400E"),
      buildStatusRule(statusRange, "Confirmed", "#D1FAE5", "#065F46"),
      buildStatusRule(statusRange, "Canceled", "#FEE2E2", "#991B1B"),
    ]);

    // Enable Sheet Filter across all columns & rows
    sheet.getRange(1, 1, sheet.getMaxRows(), headers.length).createFilter();

    sheet.autoResizeColumns(1, headers.length);
  }
  return sheet;
}

function ensureDashboard(ss) {
  if (ss.getSheetByName("Dashboard")) return;

  const dash = ss.insertSheet("Dashboard", 0);
  dash.setHiddenGridlines(true);

  dash
    .getRange("B2:C2")
    .merge()
    .setValue("BABU DENTAL — APPOINTMENTS")
    .setBackground("#0F766E")
    .setFontColor("#FFFFFF")
    .setFontSize(13)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle");
  dash.setRowHeight(2, 38);

  const rows = [
    ["Total Bookings", "=COUNTA(Appointments!B2:B)"],
    ["Today's Bookings", '=COUNTIF(Appointments!H2:H,TEXT(TODAY(),"yyyy-mm-dd"))'],
    ["Pending", '=COUNTIF(Appointments!M2:M,"Pending")'],
    ["Confirmed", '=COUNTIF(Appointments!M2:M,"Confirmed")'],
    ["Canceled", '=COUNTIF(Appointments!M2:M,"Canceled")'],
  ];

  dash.getRange(4, 2, rows.length, 2).setValues(rows);
  dash.getRange(4, 2, rows.length, 1).setFontWeight("bold").setBackground("#F0FDFA");
  dash
    .getRange(4, 3, rows.length, 1)
    .setFontWeight("bold")
    .setHorizontalAlignment("right")
    .setBackground("#FFFFFF");
  dash
    .getRange(4, 2, rows.length, 2)
    .setBorder(true, true, true, true, true, true, "#CBD5E1", SpreadsheetApp.BorderStyle.SOLID);

  dash.setColumnWidth(1, 24);
  dash.setColumnWidth(2, 200);
  dash.setColumnWidth(3, 120);
}

// Run this once to wipe old tabs and create a clean Dashboard + Appointments sheet
function resetFreshSheet() {
  const ss = getSpreadsheet();
  const oldSheets = ss.getSheets();
  const temp = ss.insertSheet("_temp_reset_");

  oldSheets.forEach((s) => ss.deleteSheet(s));

  ensureAppointmentsSheet(ss);
  ensureDashboard(ss);
  ss.deleteSheet(temp);
}

function buildStatusRule(range, text, bgHex, fontHex) {
  return SpreadsheetApp.newConditionalFormatRule()
    .whenTextEqualTo(text)
    .setBackground(bgHex)
    .setFontColor(fontHex)
    .setBold(true)
    .setRanges([range])
    .build();
}

function sendClinicEmail(record) {
  const digits = String(record.phone || "").replace(/\D/g, "");
  const waPhone = digits.length === 10 ? "91" + digits : digits;
  const waMsg =
    "Hi " +
    (record.fullName || "there") +
    ", your appointment at BABU Dental Clinic, Kandukur" +
    (record.treatment ? " for " + record.treatment : "") +
    (record.date ? " on " + record.date : "") +
    (record.time ? " at " + record.time : "") +
    " is booked!";
  const waLink = waPhone
    ? `https://wa.me/${waPhone}?text=${encodeURIComponent(waMsg)}`
    : "";
  const telLink = digits ? `tel:+${waPhone}` : "";

  const detailRows = [
    ["Patient Name", record.fullName || "—"],
    ["Phone Number", record.phone || "—"],
    ["Email Address", record.email || "—"],
    ["Age", record.age || "—"],
    ["Clinic", record.clinic || "Kandukur"],
    ["Booked At", record.bookedAt || "—"],
    ["Notes", record.notes || "—"],
  ]
    .map(
      ([label, val], idx) => `
        <tr style="background:${idx % 2 === 0 ? "#FFFFFF" : "#F8FAFC"};">
          <td style="padding:11px 16px;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:600;color:#475569;width:155px;">${escapeHtml(label)}</td>
          <td style="padding:11px 16px;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:500;color:#0F172A;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="margin:0;padding:24px 12px;background:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;">
      <table role="presentation" style="width:100%;max-width:600px;margin:0 auto;border-collapse:collapse;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #DBEAFE;box-shadow:0 8px 24px rgba(15,23,42,0.06);">
        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#2563EB,#1D4ED8);padding:26px 28px;color:#FFFFFF;">
            <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#BFDBFE;">
              BABU DENTAL CLINIC · KANDUKUR
            </p>
            <h1 style="margin:0;font-size:22px;font-weight:700;line-height:1.25;color:#FFFFFF;">
              New Appointment Request
            </h1>
            <p style="margin:6px 0 0;font-size:13px;color:#DBEAFE;">
              Submitted by ${escapeHtml(record.fullName || "Patient")}
            </p>
          </td>
        </tr>

        <!-- Highlighted Slot Banner -->
        <tr>
          <td style="padding:18px 24px;background:#EDF6FF;border-bottom:1px solid #DBEAFE;">
            <table role="presentation" style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:4px 8px 4px 0;vertical-align:top;">
                  <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#2563EB;">Treatment</div>
                  <div style="margin-top:3px;font-size:14px;font-weight:700;color:#0F172A;">${escapeHtml(record.treatment || "General Checkup")}</div>
                </td>
                <td style="padding:4px 8px;vertical-align:top;">
                  <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#2563EB;">Preferred Date</div>
                  <div style="margin-top:3px;font-size:14px;font-weight:700;color:#0F172A;">${escapeHtml(record.date || "—")}</div>
                </td>
                <td style="padding:4px 0 4px 8px;vertical-align:top;">
                  <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#2563EB;">Time Slot</div>
                  <div style="margin-top:3px;font-size:14px;font-weight:700;color:#0F172A;">${escapeHtml(record.time || "—")}</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Patient Details Table -->
        <tr>
          <td style="padding:20px 24px 8px;">
            <table role="presentation" style="width:100%;border-collapse:collapse;border:1px solid #E2E8F0;border-radius:10px;overflow:hidden;">
              ${detailRows}
            </table>
          </td>
        </tr>

        <!-- Action Buttons -->
        <tr>
          <td style="padding:18px 24px 26px;">
            ${
              waLink
                ? `<a href="${waLink}" style="display:inline-block;background:#25D366;color:#FFFFFF;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:700;font-size:13px;margin-right:10px;margin-bottom:8px;">Send WhatsApp Confirmation</a>`
                : ""
            }
            ${
              telLink
                ? `<a href="${telLink}" style="display:inline-block;background:#2563EB;color:#FFFFFF;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:700;font-size:13px;margin-bottom:8px;">Call Patient</a>`
                : ""
            }
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="padding:14px 24px;background:#F8FAFC;border-top:1px solid #E2E8F0;font-size:11px;color:#64748B;text-align:center;">
            BABU Dental Clinic · 1st Floor, Suresh Complex, Pamur Bus Stand Rd, Kandukur, AP 523105
          </td>
        </tr>
      </table>
    </div>
  `;

  sendViaResend({
    to: [CONFIG.CLINIC_EMAIL],
    subject: `New Appointment: ${record.fullName} (${record.date} ${record.time})`,
    html: html,
    reply_to: record.email || undefined,
  });
}

function sendViaResend({ to, subject, html, reply_to }) {
  const payload = { from: CONFIG.FROM_EMAIL, to: to, subject: subject, html: html };
  if (reply_to) payload.reply_to = reply_to;

  const response = UrlFetchApp.fetch("https://api.resend.com/emails", {
    method: "post",
    contentType: "application/json",
    headers: { Authorization: "Bearer " + CONFIG.RESEND_API_KEY },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  });

  const status = response.getResponseCode();
  if (status < 200 || status >= 300) {
    throw new Error("Resend error (" + status + "): " + response.getContentText());
  }
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
