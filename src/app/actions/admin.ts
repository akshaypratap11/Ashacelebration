"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { BookingStatus, Slot } from "@prisma/client";
import { parseISTDateToUTC } from "@/lib/ist-date";
import { revalidatePath } from "next/cache";

export async function getAdminDashboardStats() {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  const [totalBookings, confirmedBookings, pendingBookings, recentBookings] =
    await Promise.all([
      prisma.eventBooking.count(),
      prisma.eventBooking.count({ where: { status: BookingStatus.CONFIRMED } }),
      prisma.eventBooking.count({ where: { status: BookingStatus.HOLD } }),
      prisma.eventBooking.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        include: { venue: true },
      }),
    ]);

  const totalRevenuePaise = 0;

  return {
    totalBookings,
    confirmedBookings,
    pendingBookings,
    recentBookings,
    totalRevenuePaise,
  };
}

export async function updateBookingStatusAction(
  bookingId: string,
  status: BookingStatus
) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const booking = await prisma.eventBooking.findUnique({
    where: { id: bookingId },
  });

  if (!booking) throw new Error("Booking not found");

  const updated = await prisma.eventBooking.update({
    where: { id: bookingId },
    data: {
      status,
    },
  });

  // Log in AuditLog
  await prisma.auditLog.create({
    data: {
      userId: session.user.id,
      action: "UPDATE_STATUS",
      entity: "EventBooking",
      entityId: bookingId,
      meta: { status },
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/bookings");
  return { success: true, booking: updated };
}

export async function createOfflineBookingAction(formData: {
  venueSlug: string;
  eventDate: string;
  slot: Slot | "MORNING" | "EVENING" | "FULL_DAY" | "DAY" | "NIGHT";
  eventType: string;
  clientName: string;
  clientPhone: string;
  guestCount: number;
  totalAmountPaise?: number;
  advancePaidPaise?: number;
  notes?: string;
}) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const slot: Slot =
    formData.slot === "MORNING"
      ? Slot.DAY
      : formData.slot === "EVENING"
      ? Slot.NIGHT
      : (formData.slot as Slot);

  const targetDateUTC = parseISTDateToUTC(formData.eventDate);

  // Check conflicts in transaction
  const result = await prisma.$transaction(async (tx) => {
    const venue = await tx.venue.findUnique({
      where: { slug: formData.venueSlug },
    });

    if (!venue) throw new Error("Venue not found");

    let conflictingSlots: Slot[] = [slot];
    if (slot === Slot.FULL_DAY) {
      conflictingSlots = [Slot.FULL_DAY, Slot.DAY, Slot.NIGHT];
    } else {
      conflictingSlots = [slot, Slot.FULL_DAY];
    }

    const conflict = await tx.eventBooking.findFirst({
      where: {
        venueId: venue.id,
        date: targetDateUTC,
        slot: { in: conflictingSlots },
        status: { in: [BookingStatus.CONFIRMED, BookingStatus.HOLD] },
      },
    });

    if (conflict) {
      throw new Error(`Conflict! Venue is already booked on ${formData.eventDate} for slot ${slot}`);
    }

    const randomRef = `OFFLINE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const booking = await tx.eventBooking.create({
      data: {
        ref: randomRef,
        venueId: venue.id,
        date: targetDateUTC,
        slot,
        eventType: formData.eventType,
        customerName: formData.clientName,
        customerPhone: formData.clientPhone,
        guests: formData.guestCount,
        status: BookingStatus.CONFIRMED,
        notes: formData.notes || "Offline staff reservation",
        source: "offline",
      },
    });

    return booking;
  });

  revalidatePath("/admin");
  revalidatePath("/admin/bookings");
  return { success: true, booking: result };
}
