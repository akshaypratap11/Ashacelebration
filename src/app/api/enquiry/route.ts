import { NextResponse } from "next/server";
import { z } from "zod";

// Basic in-memory rate limiter (ready for Redis/KV in production)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }
  entry.count += 1;
  return false;
}

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Must be a valid 10-digit Indian mobile number"),
  eventDate: z.string().optional(),
  guests: z.coerce.number().min(10, "Minimum 10 guests required").optional(),
  eventType: z.string().optional(),
  venue: z.string().min(1, "Venue is required"),
  website: z.string().max(0, "Honeypot triggered").optional().or(z.literal("")),
});

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Check honeypot
    if (body.website) {
      // Silently discard spam bots
      return NextResponse.json({ ok: true });
    }

    const result = enquirySchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { ok: false, errors: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = result.data;
    console.log("[Enquiry Submission Received]:", {
      name: data.name,
      phone: data.phone,
      venue: data.venue,
      eventDate: data.eventDate || "Not specified",
      guests: data.guests || "Not specified",
      eventType: data.eventType || "Not specified",
      timestamp: new Date().toISOString(),
    });

    // TODO: persist to DB in Step 7

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Enquiry Handler Error]:", err);
    return NextResponse.json(
      { ok: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
