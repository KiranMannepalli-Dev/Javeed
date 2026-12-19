export type SubmissionFormType = "booking" | "enquiry";

export interface RawFormPayload {
  formType?: SubmissionFormType | string;
  fullName?: string;
  name?: string;
  phone?: string;
  contact?: string;
  contactNo?: string;
  email?: string;
  age?: string | number;
  service?: string;
  treatment?: string;
  clinic?: string;
  date?: string;
  time?: string;
  subject?: string;
  notes?: string;
  message?: string;
  website?: string; // optional honeypot field
  [key: string]: unknown;
}

export interface SanitizedPayload {
  formType: SubmissionFormType;
  fullName: string;
  name: string;
  phone: string;
  contact: string;
  email: string;
  age: string;
  service: string;
  treatment: string;
  clinic: string;
  date: string;
  time: string;
  subject: string;
  notes: string;
  message: string;
  submittedAt: string;
}

export type FirewallResult =
  | { allowed: true; payload: SanitizedPayload }
  | { allowed: false; reason: string };

const RATE_LIMIT_KEY = "babu_dental_fw_timestamps";
const MAX_SUBMISSIONS_WINDOW = 3;
const WINDOW_MS = 2 * 60 * 1000; // 2 minutes

const SUSPICIOUS_PATTERNS: RegExp[] = [
  /<\s*script\b/i,
  /javascript\s*:/i,
  /on\w+\s*=\s*["']/i,
  /(\bunion\b.*\bselect\b|\bdrop\s+table\b|\binsert\s+into\b)/i,
  /<\s*iframe\b/i,
];

/**
 * Strips HTML tags, control characters, and collapses excessive whitespace.
 */
export function sanitizeText(input: unknown, maxLength = 300): string {
  if (input === null || input === undefined) return "";
  const withoutControls = Array.from(String(input), (ch) => {
    const code = ch.charCodeAt(0);
    return code < 32 || code === 127 ? " " : ch;
  }).join("");

  return withoutControls
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function hasSuspiciousContent(values: string[]): boolean {
  return values.some((val) =>
    SUSPICIOUS_PATTERNS.some((pattern) => pattern.test(val))
  );
}

function checkClientRateLimit(): boolean {
  if (typeof window === "undefined" || !window.sessionStorage) return true;
  try {
    const now = Date.now();
    const raw = window.sessionStorage.getItem(RATE_LIMIT_KEY);
    const parsed: number[] = raw ? JSON.parse(raw) : [];
    const recent = parsed.filter((ts) => now - ts < WINDOW_MS);
    if (recent.length >= MAX_SUBMISSIONS_WINDOW) {
      return false;
    }
    recent.push(now);
    window.sessionStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(recent));
    return true;
  } catch {
    return true;
  }
}

/**
 * TypeScript Security Firewall: validates, inspects for XSS/SQLi/bot payloads,
 * enforces client rate limiting, and returns a strictly sanitized payload.
 */
export function runSecurityFirewall(raw: RawFormPayload): FirewallResult {
  // 1. Honeypot bot trap
  if (raw.website && String(raw.website).trim() !== "") {
    return { allowed: false, reason: "Automated submission blocked." };
  }

  // 2. Client-side rate limit
  if (!checkClientRateLimit()) {
    return {
      allowed: false,
      reason: "Too many requests. Please wait a couple of minutes before trying again.",
    };
  }

  // 3. Inspect raw strings for XSS / SQLi signatures before stripping tags
  const rawStrings = Object.values(raw)
    .filter((v) => typeof v === "string")
    .map((v) => String(v));

  if (hasSuspiciousContent(rawStrings)) {
    return {
      allowed: false,
      reason: "Request blocked by security firewall due to invalid characters.",
    };
  }

  const formType: SubmissionFormType =
    raw.formType === "enquiry" ? "enquiry" : "booking";

  const fullName = sanitizeText(raw.fullName ?? raw.name, 100);
  const rawPhone = sanitizeText(raw.phone ?? raw.contact ?? raw.contactNo, 25);
  const phoneDigits = rawPhone.replace(/\D/g, "");
  const email = sanitizeText(raw.email, 120);
  const age = sanitizeText(raw.age, 10);
  const service = sanitizeText(raw.service ?? raw.treatment, 120);
  const clinic = sanitizeText(raw.clinic, 120);
  const date = sanitizeText(raw.date, 30);
  const time = sanitizeText(raw.time, 30);
  const subject = sanitizeText(raw.subject, 120);
  const notes = sanitizeText(raw.notes ?? raw.message, 800);

  if (fullName.length < 2) {
    return { allowed: false, reason: "Please enter a valid full name." };
  }

  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return {
      allowed: false,
      reason: "Please enter a valid 10-digit phone number.",
    };
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { allowed: false, reason: "Please enter a valid email address." };
  }

  return {
    allowed: true,
    payload: {
      formType,
      fullName,
      name: fullName,
      phone: rawPhone,
      contact: rawPhone,
      email,
      age,
      service,
      treatment: service,
      clinic,
      date,
      time,
      subject,
      notes,
      message: notes,
      submittedAt: new Date().toISOString(),
    },
  };
}
