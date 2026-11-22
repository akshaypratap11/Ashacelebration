"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { BookingStatus, SlotType, EventType } from "@prisma/client";
import { parseISTDateToUTC } from "@/lib/ist-date";
import { revalidatePath } from "next/cache";

export async function getAdminDashboardStats() {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  const [totalBookings, confirmedBookings, pendingBookings, recentBookings, payments] =
    await Promise.all([
      prisma.venueBooking.count(),
      prisma.venueBooking.count({ where: { status: BookingStatus.CONFIRMED } }),
      prisma.venueBooking.count({ where: { status: BookingStatus.PENDING } }),
      prisma.venueBooking.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        include: { venue: true },
      }),
      prisma.payment.findMany({
        where: { status: "SUCCESS" },
        select: { amountPaise: true },
      }),
    ]);

  const totalRevenuePaise = payments.reduce((acc, p) => acc + p.amountPaise, 0);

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
  status: BookingStatus,
  advancePaidPaise?: number
) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const booking = await prisma.venueBooking.findUnique({
    where: { id: bookingId },
  });

  if (!booking) throw new Error("Booking not found");

  const newAdvance = advancePaidPaise ?? booking.advancePaidPaise;
  const newBalance = booking.totalAmountPaise - newAdvance;

  const updated = await prisma.venueBooking.update({
    where: { id: bookingId },
    data: {
      status,
      advancePaidPaise: newAdvance,
      balanceDuePaise: newBalance,
    },
  });

  // Log in AuditLog
  await prisma.auditLog.create({
    data: {
      userId: session.user.id,
      action: "UPDATE_STATUS",
      entity: "VenueBooking",
      entityId: bookingId,
      metadata: { status, advancePaidPaise: newAdvance },
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/bookings");
  return { success: true, booking: updated };
}

export async function createOfflineBookingAction(formData: {
  venueSlug: string;
  eventDate: string;
  slot: SlotType;
  eventType: EventType;
  clientName: string;
  clientPhone: string;
  guestCount: number;
  totalAmountPaise: number;
  advancePaidPaise: number;
  notes?: string;
}) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const targetDateUTC = parseISTDateToUTC(formData.eventDate);

  // Check conflicts in transaction
  const result = await prisma.$transaction(async (tx) => {
    const venue = await tx.venue.findUnique({
      where: { slug: formData.venueSlug },
    });

    if (!venue) throw new Error("Venue not found");

    let conflictingSlots: SlotType[] = [formData.slot];
    if (formData.slot === SlotType.FULL_DAY) {
      conflictingSlots = [SlotType.FULL_DAY, SlotType.MORNING, SlotType.EVENING];
    } else {
      conflictingSlots = [formData.slot, SlotType.FULL_DAY];
    }

    const conflict = await tx.venueBooking.findFirst({
      where: {
        venueId: venue.id,
        eventDate: targetDateUTC,
        slot: { in: conflictingSlots },
        status: { in: [BookingStatus.CONFIRMED, BookingStatus.PENDING] },
      },
    });

    if (conflict) {
      throw new Error(`Conflict! Venue is already booked on ${formData.eventDate} for slot ${formData.slot}`);
    }

    const randomRef = `OFFLINE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const booking = await tx.venueBooking.create({
      data: {
        bookingRef: randomRef,
        venueId: venue.id,
        eventDate: targetDateUTC,
        slot: formData.slot,
        eventType: formData.eventType,
        clientName: formData.clientName,
        clientPhone: formData.clientPhone,
        guestCount: formData.guestCount,
        baseAmountPaise: formData.totalAmountPaise,
        totalAmountPaise: formData.totalAmountPaise,
        advancePaidPaise: formData.advancePaidPaise,
        balanceDuePaise: formData.totalAmountPaise - formData.advancePaidPaise,
        status: BookingStatus.CONFIRMED,
        isOffline: true,
        notes: formData.notes || "Offline staff reservation",
      },
    });

    if (formData.advancePaidPaise > 0) {
      await tx.payment.create({
        data: {
          paymentRef: `CASH-${Date.now()}`,
          venueBookingId: booking.id,
          amountPaise: formData.advancePaidPaise,
          method: "CASH",
          status: "SUCCESS",
          notes: "Offline Cash / Bank Deposit Received",
        },
      });
    }

    return booking;
  });

  revalidatePath("/admin");
  revalidatePath("/admin/bookings");
  return { success: true, booking: result };
}
