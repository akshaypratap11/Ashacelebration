import { z } from "zod";

export const indianPhoneRegex = /^(?:\+91|91)?[6-9]\d{9}$/;

export const VenueBookingSchema = z.object({
  bookingRef: z.string().optional(),
  venueSlug: z.enum(["marriage-lawn", "party-lawn"], {
    errorMap: () => ({ message: "Please select either Marriage Lawn or Party Lawn" }),
  }),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
    message: "Event date must be in YYYY-MM-DD format",
  }),
  slot: z.enum(["MORNING", "EVENING", "FULL_DAY"], {
    errorMap: () => ({ message: "Please select a valid time slot" }),
  }),
  eventType: z.enum(
    [
      "WEDDING",
      "RECEPTION",
      "SANGEET_MEHENDI",
      "RING_CEREMONY",
      "BIRTHDAY_PARTY",
      "ANNIVERSARY",
      "CORPORATE_EVENT",
      "OTHER",
    ],
    {
      errorMap: () => ({ message: "Please select an event occasion" }),
    }
  ),
  clientName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),
  clientPhone: z
    .string()
    .regex(indianPhoneRegex, "Enter a valid 10-digit Indian WhatsApp mobile number"),
  clientEmail: z
    .string()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("")),
  clientCity: z.string().min(2, "City name must be at least 2 characters"),
  guestCount: z.coerce
    .number()
    .min(50, "Guest count must be at least 50")
    .max(5000, "Guest count cannot exceed 5000"),
  notes: z.string().max(1000).optional(),
});

export type VenueBookingInput = z.infer<typeof VenueBookingSchema>;

export const RoomBookingSchema = z.object({
  roomId: z.string().min(1, "Please select a room"),
  checkInDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid check-in date"),
  checkOutDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid check-out date"),
  guestCount: z.coerce.number().min(1).max(5),
  clientName: z.string().min(2, "Full name required"),
  clientPhone: z
    .string()
    .regex(indianPhoneRegex, "Valid 10-digit mobile number required"),
  clientEmail: z.string().email().optional().or(z.literal("")),
  notes: z.string().optional(),
});

export type RoomBookingInput = z.infer<typeof RoomBookingSchema>;

export const InquirySchema = z.object({
  name: z.string().min(2, "Name required"),
  phone: z.string().regex(indianPhoneRegex, "Valid phone number required"),
  email: z.string().email().optional().or(z.literal("")),
  eventType: z.enum([
    "WEDDING",
    "RECEPTION",
    "SANGEET_MEHENDI",
    "RING_CEREMONY",
    "BIRTHDAY_PARTY",
    "ANNIVERSARY",
    "CORPORATE_EVENT",
    "OTHER",
  ]),
  preferredDate: z.string().optional(),
  estimatedGuests: z.coerce.number().optional(),
  selectedVenueSlug: z.string().optional(),
  message: z.string().max(1000).optional(),
});

export type InquiryInput = z.infer<typeof InquirySchema>;

export const AdminLoginSchema = z.object({
  email: z.string().email("Please enter a valid administrator email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type AdminLoginInput = z.infer<typeof AdminLoginSchema>;
