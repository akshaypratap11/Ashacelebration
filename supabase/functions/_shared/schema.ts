// supabase/functions/_shared/schema.ts
// NOTE: Keep in sync with src/lib/request-schema.ts

import { z } from "https://esm.sh/zod@3.24.2";

export function todayInKolkata(): string {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utc + 5.5 * 3600000);
  return ist.toISOString().slice(0, 10);
}

const indianPhoneRegex = /^[6-9]\d{9}$/;

// Common base shape
const baseShape = {
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name cannot exceed 80 characters"),
  phone: z
    .string()
    .trim()
    .regex(indianPhoneRegex, "Must be a valid 10-digit Indian mobile number starting with 6-9"),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .optional()
    .or(z.literal("")),
  locale: z.enum(["en", "hi"]).default("en"),
  message: z
    .string()
    .trim()
    .max(1000, "Message cannot exceed 1000 characters")
    .optional()
    .or(z.literal("")),
  source: z.string().trim().max(100).optional(),
  website: z.string().max(0, "Honeypot field must be empty").optional().or(z.literal("")),
  turnstileToken: z.string().optional(),
};

// Marriage Lawn Object
const marriageLawnObject = z.object({
  ...baseShape,
  kind: z.literal("marriage_lawn"),
  eventType: z.string().trim().min(1, "Event type is required").max(100),
  dateFlexible: z.boolean().default(false),
  eventDate: z.string().trim().optional().or(z.literal("")),
  slot: z.enum(["day", "night", "full_day"]).optional(),
  guests: z.coerce
    .number()
    .int()
    .min(10, "Minimum guest count is 10")
    .max(10000, "Maximum guest count is 10,000")
    .optional(),
});

// Party Lawn Object
const partyLawnObject = z.object({
  ...baseShape,
  kind: z.literal("party_lawn"),
  eventType: z.string().trim().min(1, "Event type is required").max(100),
  dateFlexible: z.boolean().default(false),
  eventDate: z.string().trim().optional().or(z.literal("")),
  slot: z.enum(["day", "night", "full_day"]).optional(),
  guests: z.coerce
    .number()
    .int()
    .min(10, "Minimum guest count is 10")
    .max(10000, "Maximum guest count is 10,000")
    .optional(),
});

// Hotel Object
const hotelObject = z.object({
  ...baseShape,
  kind: z.literal("hotel"),
  roomTypeSlug: z.string().trim().optional(),
  checkIn: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid checkIn date format (YYYY-MM-DD)"),
  checkOut: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid checkOut date format (YYYY-MM-DD)"),
  adults: z.coerce.number().int().min(1, "At least 1 adult required").max(10, "Max 10 adults").default(1),
  children: z.coerce.number().int().min(0, "Children cannot be negative").max(6, "Max 6 children").default(0),
  rooms: z.coerce.number().int().min(1, "At least 1 room required").max(10, "Max 10 rooms").default(1),
});

// Union schema with superRefine
export const BookingRequestSchema = z
  .discriminatedUnion("kind", [marriageLawnObject, partyLawnObject, hotelObject])
  .superRefine((data, ctx) => {
    const today = todayInKolkata();

    if (data.kind === "marriage_lawn" || data.kind === "party_lawn") {
      if (!data.dateFlexible) {
        if (!data.eventDate) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["eventDate"],
            message: "Event date is required when dateFlexible is false",
          });
        } else {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(data.eventDate)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: ["eventDate"],
              message: "Invalid date format. Expected YYYY-MM-DD",
            });
          } else if (data.eventDate < today) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: ["eventDate"],
              message: "Event date cannot be in the past",
            });
          }
        }

        if (!data.slot) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["slot"],
            message: "Slot is required when dateFlexible is false",
          });
        }
      }
    } else if (data.kind === "hotel") {
      if (data.checkIn < today) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["checkIn"],
          message: "Check-in date cannot be in the past",
        });
      }

      if (data.checkOut <= data.checkIn) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["checkOut"],
          message: "Check-out date must be strictly after check-in date",
        });
        return;
      }

      const inDate = new Date(`${data.checkIn}T00:00:00Z`);
      const outDate = new Date(`${data.checkOut}T00:00:00Z`);
      const diffNights = Math.round((outDate.getTime() - inDate.getTime()) / (1000 * 60 * 60 * 24));

      if (diffNights > 30) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["checkOut"],
          message: "Maximum stay duration is 30 nights",
        });
      }
    }
  });

export type BookingRequestInput = z.infer<typeof BookingRequestSchema>;
