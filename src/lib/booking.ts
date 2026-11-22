import { Prisma, BookingStatus, Slot, EventBooking } from "@prisma/client";
import { db } from "./db";
import { fmtDay, parseDay, todayIST } from "./dates";

export const HOLD_HOURS = 48;

export function conflicts(slot: Slot): Slot[] {
  if (slot === Slot.FULL_DAY) {
    return [Slot.DAY, Slot.NIGHT, Slot.FULL_DAY];
  }
  return [slot, Slot.FULL_DAY];
}

export async function isFree(
  tx: Prisma.TransactionClient,
  venueId: string,
  date: Date,
  slot: Slot
): Promise<boolean> {
  const conflictingSlots = conflicts(slot);
  const now = new Date();

  // Check blocked dates
  const blocked = await tx.blockedDate.findFirst({
    where: {
      venueId,
      date,
      slot: { in: conflictingSlots },
    },
  });

  if (blocked) {
    return false;
  }

  // Check active event bookings
  // Active = CONFIRMED, or HOLD with holdExpiresAt > now
  const booking = await tx.eventBooking.findFirst({
    where: {
      venueId,
      date,
      slot: { in: conflictingSlots },
      OR: [
        { status: BookingStatus.CONFIRMED },
        {
          status: BookingStatus.HOLD,
          holdExpiresAt: { gt: now },
        },
      ],
    },
  });

  return !booking;
}

const REF_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateRefCode(): string {
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += REF_CHARS[Math.floor(Math.random() * REF_CHARS.length)];
  }
  return `AC-${code}`;
}

export interface HoldDateInput {
  venueSlug: string;
  date: string; // YYYY-MM-DD
  slot: Slot;
  eventType: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  guests?: number;
  notes?: string;
  source?: string;
}

export async function holdDate(input: HoldDateInput): Promise<EventBooking> {
  const today = todayIST();
  if (input.date < today) {
    throw new Error("DATE_NOT_AVAILABLE");
  }

  const parsedDate = parseDay(input.date);

  const venue = await db.venue.findFirst({
    where: { slug: input.venueSlug, active: true },
  });

  if (!venue) {
    throw new Error(`Venue not found: ${input.venueSlug}`);
  }

  const maxRetries = 3;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await db.$transaction(
        async (tx) => {
          // Take postgres advisory xact lock based on hashtext(venueId + dateString)
          const lockKey = `${venue.id}:${input.date}`;
          await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${lockKey}))`;

          // Re-check isFree within the locked transaction
          const free = await isFree(tx, venue.id, parsedDate, input.slot);
          if (!free) {
            throw new Error("DATE_NOT_AVAILABLE");
          }

          const ref = generateRefCode();
          const holdExpiresAt = new Date(Date.now() + HOLD_HOURS * 3600 * 1000);

          return await tx.eventBooking.create({
            data: {
              ref,
              venueId: venue.id,
              date: parsedDate,
              slot: input.slot,
              eventType: input.eventType,
              guests: input.guests,
              customerName: input.customerName,
              customerPhone: input.customerPhone,
              customerEmail: input.customerEmail,
              status: BookingStatus.HOLD,
              holdExpiresAt,
              notes: input.notes,
              source: input.source ?? "website",
            },
          });
        },
        {
          isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
        }
      );
    } catch (err: any) {
      if (err.message === "DATE_NOT_AVAILABLE") {
        throw err;
      }

      // Retry on Prisma serialization error (P2034) or unique constraint collision (P2002)
      if (err.code === "P2034" || err.code === "P2002") {
        lastError = err;
        await new Promise((r) => setTimeout(r, 50 * attempt));
        continue;
      }

      throw err;
    }
  }

  throw lastError || new Error("Failed to hold date after retries");
}

export async function bookedMap(
  venueSlug: string,
  fromDay: string,
  toDay: string
): Promise<Record<string, Slot[]>> {
  const venue = await db.venue.findFirst({
    where: { slug: venueSlug, active: true },
  });

  if (!venue) {
    return {};
  }

  const fromDate = parseDay(fromDay);
  const toDate = parseDay(toDay);
  const now = new Date();

  // Fetch active bookings
  const bookings = await db.eventBooking.findMany({
    where: {
      venueId: venue.id,
      date: {
        gte: fromDate,
        lte: toDate,
      },
      OR: [
        { status: BookingStatus.CONFIRMED },
        {
          status: BookingStatus.HOLD,
          holdExpiresAt: { gt: now },
        },
      ],
    },
    select: {
      date: true,
      slot: true,
    },
  });

  // Fetch blocked dates
  const blocks = await db.blockedDate.findMany({
    where: {
      venueId: venue.id,
      date: {
        gte: fromDate,
        lte: toDate,
      },
    },
    select: {
      date: true,
      slot: true,
    },
  });

  const map: Record<string, Slot[]> = {};

  for (const b of [...bookings, ...blocks]) {
    const dayKey = fmtDay(b.date);
    if (!map[dayKey]) {
      map[dayKey] = [];
    }
    if (!map[dayKey].includes(b.slot)) {
      map[dayKey].push(b.slot);
    }
  }

  return map;
}

export async function releaseExpiredHolds(): Promise<number> {
  const now = new Date();
  const result = await db.eventBooking.updateMany({
    where: {
      status: BookingStatus.HOLD,
      holdExpiresAt: { lt: now },
    },
    data: {
      status: BookingStatus.EXPIRED,
    },
  });

  return result.count;
}
