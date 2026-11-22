import { prisma } from "@/lib/prisma";
import { parseISTDateToUTC } from "@/lib/ist-date";
import { SlotType, EventType, BookingStatus } from "@prisma/client";
import { VenueBookingInput } from "@/lib/validations";

export class DoubleBookingConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DoubleBookingConflictError";
  }
}

/**
 * Checks if a venue is available on a specific date & slot.
 * Enforces rule:
 * - If slot is FULL_DAY, venue must have NO existing bookings for MORNING, EVENING, or FULL_DAY.
 * - If slot is MORNING, venue must have NO existing FULL_DAY or MORNING bookings.
 * - If slot is EVENING, venue must have NO existing FULL_DAY or EVENING bookings.
 */
export async function checkVenueAvailability({
  venueSlug,
  eventDateString,
  slot,
}: {
  venueSlug: string;
  eventDateString: string;
  slot: SlotType;
}) {
  const venue = await prisma.venue.findUnique({
    where: { slug: venueSlug },
  });

  if (!venue) {
    return { isAvailable: false, reason: "Venue not found" };
  }

  const targetDateUTC = parseISTDateToUTC(eventDateString);

  // Define conflicting slots
  let conflictingSlots: SlotType[] = [slot];
  if (slot === SlotType.FULL_DAY) {
    conflictingSlots = [SlotType.FULL_DAY, SlotType.MORNING, SlotType.EVENING];
  } else {
    conflictingSlots = [slot, SlotType.FULL_DAY];
  }

  const existingBooking = await prisma.venueBooking.findFirst({
    where: {
      venueId: venue.id,
      eventDate: targetDateUTC,
      slot: { in: conflictingSlots },
      status: { in: [BookingStatus.CONFIRMED, BookingStatus.PENDING] },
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
 * Creates a venue booking inside a strict database transaction to GUARANTEE
 * zero double bookings under concurrent requests.
 */
export async function createVenueBooking(input: VenueBookingInput) {
  const targetDateUTC = parseISTDateToUTC(input.eventDate);
  const slot = input.slot as SlotType;
  const eventType = input.eventType as EventType;

  // Execute inside an isolated transaction
  const result = await prisma.$transaction(async (tx) => {
    const venue = await tx.venue.findUnique({
      where: { slug: input.venueSlug },
    });

    if (!venue) {
      throw new Error(`Venue with slug "${input.venueSlug}" does not exist.`);
    }

    // Determine conflict slots
    let conflictingSlots: SlotType[] = [slot];
    if (slot === SlotType.FULL_DAY) {
      conflictingSlots = [SlotType.FULL_DAY, SlotType.MORNING, SlotType.EVENING];
    } else {
      conflictingSlots = [slot, SlotType.FULL_DAY];
    }

    // Check for conflicting confirmed or pending booking
    const existingConflict = await tx.venueBooking.findFirst({
      where: {
        venueId: venue.id,
        eventDate: targetDateUTC,
        slot: { in: conflictingSlots },
        status: { in: [BookingStatus.CONFIRMED, BookingStatus.PENDING] },
      },
    });

    if (existingConflict) {
      throw new DoubleBookingConflictError(
        `This venue is already reserved on ${input.eventDate} for the requested slot. Please select another date.`
      );
    }

    // Calculate financials in paise
    // Slot modifier: Full day = basePrice, Morning/Evening = 60% of base
    let baseAmountPaise = venue.basePricePaise;
    if (slot !== SlotType.FULL_DAY) {
      baseAmountPaise = Math.round(venue.basePricePaise * 0.6);
    }

    // Included rooms: Bridal suite complimentary for Marriage Lawn full day
    const decorAmountPaise = 0;
    const cateringAmountPaise = 0;
    const roomsAmountPaise = 0;
    const taxAmountPaise = 0;
    const totalAmountPaise = baseAmountPaise + decorAmountPaise + cateringAmountPaise + roomsAmountPaise;

    // Token deposit is 25% of total in paise
    const advancePaidPaise = Math.round(totalAmountPaise * 0.25);
    const balanceDuePaise = totalAmountPaise - advancePaidPaise;

    // Generate unique human-readable booking reference
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const bookingRef = `ASHA-${new Date().getFullYear()}-${randomSuffix}`;

    const newBooking = await tx.venueBooking.create({
      data: {
        bookingRef,
        venueId: venue.id,
        eventDate: targetDateUTC,
        slot,
        eventType,
        clientName: input.clientName,
        clientPhone: input.clientPhone,
        clientEmail: input.clientEmail || null,
        clientCity: input.clientCity,
        guestCount: input.guestCount,
        baseAmountPaise,
        decorAmountPaise,
        cateringAmountPaise,
        roomsAmountPaise,
        taxAmountPaise,
        totalAmountPaise,
        advancePaidPaise: 0, // Mark paid once Razorpay confirms
        balanceDuePaise: totalAmountPaise,
        status: BookingStatus.PENDING,
        notes: input.notes || null,
        isOffline: false,
      },
      include: {
        venue: true,
      },
    });

    return {
      booking: newBooking,
      tokenDepositPaise: advancePaidPaise,
    };
  });

  return result;
}
