import { prisma } from "@/lib/prisma";
import { parseISTDateToUTC } from "@/lib/ist-date";
import { Slot, BookingStatus } from "@prisma/client";
import { conflicts, isFree } from "@/lib/booking";

export class DoubleBookingConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DoubleBookingConflictError";
  }
}

/**
 * Checks if a venue is available on a specific date & slot.
 */
export async function checkVenueAvailability({
  venueSlug,
  eventDateString,
  slot,
}: {
  venueSlug: string;
  eventDateString: string;
  slot: Slot | "MORNING" | "EVENING" | "DAY" | "NIGHT" | "FULL_DAY";
}) {
  const venue = await prisma.venue.findUnique({
    where: { slug: venueSlug },
  });

  if (!venue) {
    return { isAvailable: false, reason: "Venue not found" };
  }

  const normalizedSlot: Slot =
    slot === "MORNING" ? Slot.DAY : slot === "EVENING" ? Slot.NIGHT : (slot as Slot);

  const targetDateUTC = parseISTDateToUTC(eventDateString);
  const conflictingSlots = conflicts(normalizedSlot);

  const existingBooking = await prisma.eventBooking.findFirst({
    where: {
      venueId: venue.id,
      date: targetDateUTC,
      slot: { in: conflictingSlots },
      status: { in: [BookingStatus.CONFIRMED, BookingStatus.HOLD] },
    },
  });

  return {
    isAvailable: !existingBooking,
    venue,
    targetDateUTC,
    existingBookingId: existingBooking?.id,
  };
}

/**
 * Creates a venue booking inside a strict database transaction
 */
export async function createVenueBooking(input: {
  venueSlug: string;
  eventDate: string;
  slot: string;
  eventType?: string;
  clientName: string;
  clientPhone: string;
  clientEmail?: string | null;
  guestCount?: number;
  notes?: string | null;
}) {
  const targetDateUTC = parseISTDateToUTC(input.eventDate);
  const slot: Slot =
    input.slot === "MORNING"
      ? Slot.DAY
      : input.slot === "EVENING"
      ? Slot.NIGHT
      : (input.slot as Slot);

  const result = await prisma.$transaction(async (tx) => {
    const venue = await tx.venue.findUnique({
      where: { slug: input.venueSlug },
    });

    if (!venue) {
      throw new Error(`Venue with slug "${input.venueSlug}" does not exist.`);
    }

    const free = await isFree(tx as any, venue.id, targetDateUTC, slot);
    if (!free) {
      throw new DoubleBookingConflictError(
        `This venue is already reserved on ${input.eventDate} for the requested slot. Please select another date.`
      );
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const bookingRef = `AC-${new Date().getFullYear()}-${randomSuffix}`;

    const newBooking = await tx.eventBooking.create({
      data: {
        ref: bookingRef,
        venueId: venue.id,
        date: targetDateUTC,
        slot,
        eventType: input.eventType || "WEDDING",
        customerName: input.clientName,
        customerPhone: input.clientPhone,
        customerEmail: input.clientEmail || null,
        guests: input.guestCount ? Number(input.guestCount) : null,
        status: BookingStatus.HOLD,
        notes: input.notes || null,
        source: "website",
      },
      include: {
        venue: true,
      },
    });

    return {
      booking: {
        ...newBooking,
        bookingRef: newBooking.ref,
        clientName: newBooking.customerName,
        clientPhone: newBooking.customerPhone,
        totalAmountPaise: 0,
      },
      tokenDepositPaise: 0,
    };
  });

  return result;
}
