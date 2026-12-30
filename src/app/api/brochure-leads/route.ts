import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { BROCHURE_REGISTRY, createBrochureToken } from "@/lib/brochure-config";
import { MailConfigurationError, sendEnquiryEmail } from "@/lib/enquiry-mail";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/;
const PHONE_PATTERN = /^\+?[\d\s().-]{7,30}$/;

const ipAttempts = new Map<string, { count: number; expires: number }>();
const recentLeads = new Map<string, { leadId: string; expires: number }>();

function jsonResponse(body: object, status = 200, extraHeaders?: Record<string, string>) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...extraHeaders },
  });
}

async function persistBrochureLead(record: Record<string, string>) {
  try {
    const dir = path.join(process.cwd(), "data");
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, "brochure-leads.jsonl");
    await fs.appendFile(file, JSON.stringify(record) + "\n", "utf8");
  } catch (err) {
    // Do not fail lead delivery if filesystem is read-only (e.g. serverless production)
    console.warn(
      "Brochure lead file persistence skipped:",
      err instanceof Error ? err.message : "FS_UNAVAILABLE"
    );
  }
}

export async function POST(request: Request) {
  try {
    // 1. Same-origin check
    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin) {
      return jsonResponse({ error: "Please submit the form from this website." }, 403);
    }

    // 2. IP rate limiting (max 8 requests per 10 minutes)
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
    const now = Date.now();
    for (const [k, v] of ipAttempts) {
      if (v.expires <= now) ipAttempts.delete(k);
    }
    const rate = ipAttempts.get(ip) || { count: 0, expires: now + 10 * 60 * 1000 };
    if (rate.count >= 8) {
      return jsonResponse(
        { error: "Too many requests. Please wait a few minutes and try again." },
        429,
        { "Retry-After": String(Math.ceil((rate.expires - now) / 1000)) }
      );
    }
    rate.count++;
    ipAttempts.set(ip, rate);

    // 3. Parse JSON payload
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ error: "Invalid request payload." }, 400);
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return jsonResponse({ error: "Invalid submission." }, 400);
    }

    const data = body as Record<string, unknown>;

    // 4. Honeypot spam protection
    if (typeof data.website === "string" && data.website.trim().length > 0) {
      return jsonResponse({ error: "The submission could not be accepted." }, 400);
    }

    // 5. Server-side validation
    const brochureId = typeof data.brochureId === "string" ? data.brochureId.trim() : "";
    if (!brochureId || !Object.hasOwn(BROCHURE_REGISTRY, brochureId)) {
      return jsonResponse({ error: "Unknown project brochure." }, 400);
    }
    const brochure = BROCHURE_REGISTRY[brochureId];

    const name = typeof data.name === "string" ? data.name.trim() : "";
    if (name.length < 2 || name.length > 120) {
      return jsonResponse({ error: "Please enter your full name." }, 400);
    }

    const phone = typeof data.phone === "string" ? data.phone.trim() : "";
    if (!PHONE_PATTERN.test(phone)) {
      return jsonResponse({ error: "Please enter a valid phone number." }, 400);
    }

    const email = typeof data.email === "string" ? data.email.trim() : "";
    if (email && (email.length > 254 || !EMAIL_PATTERN.test(email))) {
      return jsonResponse({ error: "Please enter a valid email address." }, 400);
    }

    const sourcePage =
      typeof data.sourcePage === "string" &&
      data.sourcePage.startsWith("/") &&
      !data.sourcePage.startsWith("//") &&
      !/[\r\n]/.test(data.sourcePage)
        ? data.sourcePage.slice(0, 500)
        : "/";

    // 6. Duplicate submission guard (same phone + brochure within 2 minutes after successful delivery)
    for (const [k, entry] of recentLeads) {
      if (entry.expires <= now) recentLeads.delete(k);
    }
    const normalizedPhone = phone.replace(/\D/g, "");
    const dedupeKey = `${brochureId}:${normalizedPhone}`;
    const existingLead = recentLeads.get(dedupeKey);
    const leadId = existingLead ? existingLead.leadId : crypto.randomUUID();

    if (!existingLead) {
      // 7. Send notification email to info@sampangroup.com.bd before marking lead as delivered
      await sendEnquiryEmail({
        title: `Brochure Download Lead — ${brochure.projectName}`,
        sourcePage,
        fields: {
          "Lead ID": leadId,
          Project: brochure.projectName,
          "Full Name": name,
          "Phone Number": phone,
          "Email Address": email || "Not provided",
        },
      });

      // 8. Persist lead record and record deduplication key only after email delivery succeeds
      await persistBrochureLead({
        leadId,
        brochureId,
        projectName: brochure.projectName,
        name,
        phone,
        email: email || "",
        sourcePage,
        submittedAt: new Date(now).toISOString(),
      });

      recentLeads.set(dedupeKey, { leadId, expires: now + 2 * 60 * 1000 });
    }

    // 9. Issue signed time-limited download URL
    const token = createBrochureToken(brochureId, leadId);
    return jsonResponse({
      success: true,
      leadId,
      downloadUrl: `/api/brochure-download?token=${encodeURIComponent(token)}`,
      filename: brochure.filename,
    });
  } catch (error) {
    if (error instanceof MailConfigurationError) {
      return jsonResponse(
        {
          error:
            process.env.NODE_ENV === "production"
              ? "Brochure delivery is temporarily unavailable. Please contact us by phone."
              : error.message,
        },
        503
      );
    }
    const errObj = error && typeof error === "object" ? (error as Record<string, unknown>) : {};
    const code = "code" in errObj ? String(errObj.code) : "DELIVERY_FAILED";
    console.error("Brochure lead error:", code);
    return jsonResponse(
      {
        error:
          code === "EAUTH"
            ? "Email server authentication failed (535). Please verify SMTP_USER and SMTP_PASS."
            : "Unable to process your request right now. Please try again.",
      },
      502
    );
  }
}
