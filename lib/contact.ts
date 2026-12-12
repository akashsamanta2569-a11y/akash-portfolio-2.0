export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 2000,
} as const;

export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
export const RATE_LIMIT_MAX_REQUESTS = 5;
export const DUPLICATE_COOLDOWN_MS = 30 * 1000; // 30 seconds

export interface SanitizedContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  sheetRow: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
}

export type ValidationResult =
  | {
      ok: true;
      data: SanitizedContactSubmission;
    }
  | {
      ok: false;
      isSpam?: boolean;
      error: string;
      fieldErrors?: Partial<Record<"name" | "email" | "subject" | "message", string>>;
    };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

/**
 * Escapes leading characters interpreted as formulas by Google Sheets / Excel.
 */
export function escapeSpreadsheetFormula(value: string): string {
  if (/^[\s]*[=+\-@\t\r]/.test(value)) {
    return `'${value}`;
  }
  return value;
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > CONTACT_LIMITS.emailMax) return false;
  if (/[\r\n\s]/.test(email)) return false;
  return EMAIL_REGEX.test(email);
}

export function validateContactPayload(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return {
      ok: false,
      error: "Invalid request payload.",
    };
  }

  const record = body as Record<string, unknown>;

  // Honeypot spam protection
  const honeypot = typeof record.website === "string" ? record.website.trim() : "";
  if (honeypot.length > 0) {
    return {
      ok: false,
      isSpam: true,
      error: "Unable to process submission.",
    };
  }

  const rawName = sanitizeText(record.name, CONTACT_LIMITS.nameMax + 10);
  const rawEmail = sanitizeText(record.email, CONTACT_LIMITS.emailMax + 10).toLowerCase();
  const rawSubject = sanitizeText(record.subject, CONTACT_LIMITS.subjectMax + 10);
  const rawMessage = sanitizeText(record.message, CONTACT_LIMITS.messageMax + 10);

  const fieldErrors: Partial<Record<"name" | "email" | "subject" | "message", string>> = {};

  if (rawName.length < CONTACT_LIMITS.nameMin) {
    fieldErrors.name = `Please enter your name (at least ${CONTACT_LIMITS.nameMin} characters).`;
  } else if (rawName.length > CONTACT_LIMITS.nameMax) {
    fieldErrors.name = `Name must be ${CONTACT_LIMITS.nameMax} characters or fewer.`;
  }

  if (!isValidEmail(rawEmail)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (rawSubject.length > CONTACT_LIMITS.subjectMax) {
    fieldErrors.subject = `Subject must be ${CONTACT_LIMITS.subjectMax} characters or fewer.`;
  }

  if (rawMessage.length < CONTACT_LIMITS.messageMin) {
    fieldErrors.message = `Please write a message of at least ${CONTACT_LIMITS.messageMin} characters.`;
  } else if (rawMessage.length > CONTACT_LIMITS.messageMax) {
    fieldErrors.message = `Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    const firstError =
      fieldErrors.name ||
      fieldErrors.email ||
      fieldErrors.subject ||
      fieldErrors.message ||
      "Please check your form entries.";
    return {
      ok: false,
      error: firstError,
      fieldErrors,
    };
  }

  const finalSubject = rawSubject || "General Inquiry";

  return {
    ok: true,
    data: {
      name: rawName,
      email: rawEmail,
      subject: finalSubject,
      message: rawMessage,
      sheetRow: {
        name: escapeSpreadsheetFormula(rawName),
        email: escapeSpreadsheetFormula(rawEmail),
        subject: escapeSpreadsheetFormula(finalSubject),
        message: escapeSpreadsheetFormula(rawMessage),
      },
    },
  };
}

interface RateBucket {
  timestamps: number[];
}

const ipBuckets = new Map<string, RateBucket>();
const recentFingerprints = new Map<string, number>();

export function checkRateLimit(
  clientKey: string,
  fingerprint: string,
  now = Date.now()
): { allowed: true } | { allowed: false; retryAfterSeconds: number; reason: string } {
  // Prune stale buckets periodically
  for (const [key, bucket] of ipBuckets.entries()) {
    const active = bucket.timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) {
      ipBuckets.delete(key);
    } else {
      bucket.timestamps = active;
    }
  }

  for (const [fp, ts] of recentFingerprints.entries()) {
    if (now - ts >= DUPLICATE_COOLDOWN_MS) {
      recentFingerprints.delete(fp);
    }
  }

  const lastDuplicateAt = recentFingerprints.get(fingerprint);
  if (lastDuplicateAt !== undefined && now - lastDuplicateAt < DUPLICATE_COOLDOWN_MS) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((DUPLICATE_COOLDOWN_MS - (now - lastDuplicateAt)) / 1000)
    );
    return {
      allowed: false,
      retryAfterSeconds,
      reason: "This message was just submitted. Please wait a moment before sending again.",
    };
  }

  const bucket = ipBuckets.get(clientKey) ?? { timestamps: [] };
  const activeTimestamps = bucket.timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (activeTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = activeTimestamps[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000)
    );
    return {
      allowed: false,
      retryAfterSeconds,
      reason: "Too many messages sent recently. Please try again in a few minutes.",
    };
  }

  activeTimestamps.push(now);
  ipBuckets.set(clientKey, { timestamps: activeTimestamps });
  recentFingerprints.set(fingerprint, now);

  return { allowed: true };
}

export function formatIstTimestamp(date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const map: Record<string, string> = {};
  for (const part of parts) {
    map[part.type] = part.value;
  }

  return `${map.year}-${map.month}-${map.day} ${map.hour}:${map.minute}:${map.second} IST`;
}
