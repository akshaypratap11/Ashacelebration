"use server";

import { prisma } from "@/lib/prisma";
import { parseISTDateToUTC } from "@/lib/ist-date";
import { checkVenueAvailability, createVenueBooking, DoubleBookingConflictError } from "@/lib/booking-service";
import { VenueBookingSchema, InquirySchema } from "@/lib/validations";
import { SlotType, BookingStatus } from "@prisma/client";
import { createRazorpayOrder, verifyRazorpaySignature } from "@/lib/razorpay";
import { revalidatePath } from "next/cache";

/**
 * Real-time availability check action
 */
export async function checkAvailabilityAction({
  venueSlug,
  eventDate,
  slot,
}: {
  venueSlug: string;
  eventDate: string;
  slot: string;
}) {
  try {
    const res = await checkVenueAvailability({
      venueSlug,
      eventDateString: eventDate,
      slot: slot as SlotType,
    });
    return {
      success: true,
      isAvailable: res.isAvailable,
      venueName: res.venue?.nameEn,
    };
  } catch (error) {
    console.error("Availability check failed:", error);
    return {
      success: false,
      isAvailable: false,
      error: "Failed to verify calendar availability",
    };
  }
}

/**
 * Creates venue booking inside a strict DB transaction to prevent double bookings
 */
export async function createBookingAction(formData: unknown) {
  try {
    const parsed = VenueBookingSchema.safeParse(formData);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.errors[0]?.message || "Invalid input data",
      };
    }

    const { booking, tokenDepositPaise } = await createVenueBooking(parsed.data);

    // Initialize Razorpay order for token deposit if amount > 0
    let razorpayOrder = null;
    if (tokenDepositPaise > 0) {
      const orderRes = await createRazorpayOrder({
        amountPaise: tokenDepositPaise,
        receipt: booking.bookingRef,
        notes: {
          bookingId: booking.id,
          bookingRef: booking.bookingRef,
          clientName: booking.clientName,
        },
      });
      razorpayOrder = orderRes.order;
    }

    revalidatePath("/admin/bookings");
    revalidatePath("/booking");

    return {
      success: true,
      bookingRef: booking.bookingRef,
      bookingId: booking.id,
      tokenDepositPaise,
      totalAmountPaise: booking.totalAmountPaise,
      razorpayOrder,
      clientName: booking.clientName,
      clientPhone: booking.clientPhone,
    };
  } catch (err: unknown) {
    console.error("Booking creation error:", err);
    if (err instanceof DoubleBookingConflictError) {
      return {
        success: false,
        conflict: true,
        error: err.message,
      };
    }
    return {
      success: false,
      error: "An unexpected error occurred while reserving your date. Please try again.",
    };
  }
}

/**
 * Confirms payment and updates booking to CONFIRMED
 */
export async function confirmPaymentAction({
  bookingId,
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature,
}: {
  bookingId: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}) {
  try {
    const isValid = verifyRazorpaySignature({
      orderId: razorpayOrderId,
      paymentId: razorpayPaymentId,
      signature: razorpaySignature,
    });

    if (!isValid) {
      return { success: false, error: "Payment verification signature mismatch." };
    }

    // Update in transaction
    const updated = await prisma.$transaction(async (tx) => {
      const booking = await tx.venueBooking.findUnique({
        where: { id: bookingId },
      });

      if (!booking) {
        throw new Error("Booking not found");
      }

      const advancePaise = Math.round(booking.totalAmountPaise * 0.25);

      // Record payment
      await tx.payment.create({
        data: {
          paymentRef: `PAY-${Date.now()}`,
          venueBookingId: booking.id,
          amountPaise: advancePaise,
          currency: "INR",
          method: "RAZORPAY",
          status: "SUCCESS",
          razorpayOrderId,
          razorpayPaymentId,
          razorpaySignature,
          notes: "Online Advance Token",
        },
      });

      // Update booking to CONFIRMED
      return await tx.venueBooking.update({
        where: { id: booking.id },
        data: {
          status: BookingStatus.CONFIRMED,
          advancePaidPaise: advancePaise,
          balanceDuePaise: booking.totalAmountPaise - advancePaise,
        },
      });
    });

    revalidatePath("/admin/bookings");
    revalidatePath("/admin");

    return {
      success: true,
      bookingRef: updated.bookingRef,
      status: updated.status,
    };
  } catch (err) {
    console.error("Payment confirmation failed:", err);
    return { success: false, error: "Failed to confirm payment record" };
  }
}

/**
 * Submits quick contact or event inquiry
 */
export async function submitInquiryAction(data: unknown) {
  try {
    const parsed = InquirySchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.errors[0]?.message || "Invalid inquiry data",
      };
    }

    const { preferredDate, ...rest } = parsed.data;

    const inquiry = await prisma.inquiry.create({
      data: {
        ...rest,
        preferredDate: preferredDate ? parseISTDateToUTC(preferredDate) : null,
      },
    });

    return {
      success: true,
      inquiryId: inquiry.id,
      message: "Thank you! Our management team will connect with you.",
    };
  } catch (err) {
    console.error("Inquiry submission error:", err);
    return { success: false, error: "Failed to submit your inquiry" };
  }
}
