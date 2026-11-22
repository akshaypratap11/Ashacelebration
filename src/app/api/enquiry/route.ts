import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { limited } from "@/lib/rate-limit";
import { parseDay } from "@/lib/dates";

const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name cannot exceed 80 characters"),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Must be a valid 10-digit Indian mobile number"),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .optional()
    .or(z.literal("")),
  venue: z.string().min(1, "Venue is required"),
  eventType: z.string().trim().max(100).optional().or(z.literal("")),
  eventDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format. Expected YYYY-MM-DD.")
    .optional()
    .or(z.literal("")),
  guests: z.coerce
    .number()
    .int()
    .min(1, "Minimum 1 guest")
    .max(10000, "Maximum 10,000 guests")
    .optional(),
  message: z
    .string()
    .trim()
    .max(1000, "Message cannot exceed 1000 characters")
    .optional()
    .or(z.literal("")),
  website: z.string().max(0, "Honeypot triggered").optional().or(z.literal("")),
});

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";

    // Rate limit: 5 requests per minute per IP
    if (limited(ip, 5, 60000)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Honeypot check: silently succeed if bot filled the hidden input
    if (body.website) {
      return NextResponse.json({ ok: true, id: "bot-discarded" });
    }

    const result = enquirySchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { ok: false, errors: result.error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    const data = result.data;

    // Lookup venue if slug provided
    const venue = await db.venue.findFirst({
      where: { slug: data.venue },
    });

    // Save to database
    const enquiry = await db.enquiry.create({
      data: {
        name: data.name,
        phone: data.phone,
        email: data.email || null,
        venueId: venue?.id || null,
        eventType: data.eventType || null,
        eventDate: data.eventDate ? parseDay(data.eventDate) : null,
        guests: data.guests || null,
        message: data.message || null,
        source: "website",
        status: "NEW",
      },
    });

    // TODO: admin WhatsApp/email alert in Step 10

    return NextResponse.json({ ok: true, id: enquiry.id }, { status: 200 });
  } catch (err) {
    console.error("[Enquiry API Error]:", err);
    return NextResponse.json(
      { ok: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
