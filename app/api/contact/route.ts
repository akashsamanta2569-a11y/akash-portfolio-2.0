import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  checkRateLimit,
  formatIstTimestamp,
  validateContactPayload,
} from "../../../lib/contact";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const validation = validateContactPayload(body);
  if (!validation.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: validation.error,
        ...(validation.fieldErrors ? { fieldErrors: validation.fieldErrors } : {}),
      },
      { status: 400 }
    );
  }

  const { data } = validation;
  const clientIp = getClientIp(request);
  const fingerprint = crypto
    .createHash("sha256")
    .update(`${clientIp}|${data.email}|${data.subject}|${data.message}`)
    .digest("hex");

  const rateStatus = checkRateLimit(clientIp, fingerprint);
  if (!rateStatus.allowed) {
    return NextResponse.json(
      { ok: false, error: rateStatus.reason },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateStatus.retryAfterSeconds),
        },
      }
    );
  }

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL?.trim();
  const scriptSecret = process.env.GOOGLE_SCRIPT_SECRET?.trim();

  if (!scriptUrl || !scriptSecret || !scriptUrl.startsWith("https://")) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Contact form backend is not configured yet. Please email akashsamanta2569@gmail.com directly.",
      },
      { status: 503 }
    );
  }

  const submissionId = `MSG-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const timestampIst = formatIstTimestamp();

  try {
    const upstreamResponse = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        secret: scriptSecret,
        submissionId,
        timestampIst,
        name: data.sheetRow.name,
        email: data.sheetRow.email,
        subject: data.sheetRow.subject,
        message: data.sheetRow.message,
        status: "Unread",
      }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });

    const rawText = await upstreamResponse.text();
    let parsed: { ok?: boolean; saved?: boolean; submissionId?: string; error?: string } | null =
      null;

    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }

    if (!upstreamResponse.ok || !parsed?.ok || !parsed?.saved) {
      return NextResponse.json(
        {
          ok: false,
          error: "Could not save your message right now. Please try again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        submissionId: parsed.submissionId || submissionId,
        message: "Your message has been sent successfully!",
      },
      { status: 200 }
    );
  } catch (err) {
    const isTimeout =
      err instanceof Error &&
      (err.name === "TimeoutError" || err.name === "AbortError");

    return NextResponse.json(
      {
        ok: false,
        error: isTimeout
          ? "The request timed out while saving your message. Please retry."
          : "Network error while sending your message. Please retry.",
      },
      { status: isTimeout ? 504 : 502 }
    );
  }
}
