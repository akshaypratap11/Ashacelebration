import { z } from "zod";

export const indianPhoneRegex = /^[6-9]\d{9}$/;

export const EnquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(80, { message: "Name must not exceed 80 characters" }),
  phone: z
    .string()
    .trim()
    .regex(indianPhoneRegex, {
      message: "Enter a valid 10-digit Indian mobile number (e.g. 9876543210)",
    }),
  interest: z
    .enum(["marriage-lawn", "party-lawn", "hotel", "not-sure"], {
      errorMap: () => ({ message: "Please select an area of interest" }),
    })
    .default("marriage-lawn"),
  eventType: z.string().trim().max(100).optional().or(z.literal("")),
  eventDate: z.string().trim().max(20).optional().or(z.literal("")),
  guests: z.coerce
    .number()
    .int()
    .min(1, { message: "Guest count must be at least 1" })
    .max(10000, { message: "Guest count must not exceed 10,000" })
    .optional(),
  message: z.string().trim().max(1000, { message: "Message cannot exceed 1000 characters" }).optional(),
  locale: z.enum(["en", "hi"]).default("en"),
  website: z.string().max(0, { message: "Bot submission detected" }).optional().or(z.literal("")),
  turnstileToken: z.string().optional(),
});

export type EnquiryInput = z.infer<typeof EnquirySchema>;

export const ENQUIRY_INTERESTS = [
  { value: "marriage-lawn", label: { en: "Marriage Lawn", hi: "मैरिज लॉन" } },
  { value: "party-lawn", label: { en: "Party Lawn", hi: "पार्टी लॉन" } },
  { value: "hotel", label: { en: "Hotel & Rooms", hi: "होटल व कमरे" } },
  { value: "not-sure", label: { en: "Not Sure", hi: "निश्चित नहीं" } },
] as const;

export const EVENT_TYPES = [
  { value: "Wedding", label: { en: "Wedding", hi: "विवाह" } },
  { value: "Engagement", label: { en: "Engagement", hi: "सगाई" } },
  { value: "Reception", label: { en: "Reception", hi: "रिसेप्शन" } },
  { value: "Sangeet / Haldi", label: { en: "Sangeet / Haldi", hi: "संगीत / हल्दी" } },
  { value: "Birthday", label: { en: "Birthday Party", hi: "जन्मदिन" } },
  { value: "Anniversary", label: { en: "Anniversary", hi: "सालगिरह" } },
  { value: "Corporate", label: { en: "Corporate Event", hi: "कॉर्पोरेट" } },
  { value: "Kitty Party", label: { en: "Kitty Party", hi: "किटी पार्टी" } },
  { value: "Other", label: { en: "Other Occasion", hi: "अन्य" } },
] as const;
