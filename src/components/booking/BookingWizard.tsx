"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { Card } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Badge } from "@/ui/Badge";
import { RoyalFlourish } from "@/ui/Ornament";
import { formatMoneyPaise } from "@/lib/ist-date";
import { createBookingAction, confirmPaymentAction } from "@/app/actions/booking";
import {
  Calendar,
  Clock,
  Users,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  CreditCard,
  MessageCircle,
} from "lucide-react";

interface BookingWizardProps {
  initialVenue?: "marriage-lawn" | "party-lawn";
  initialDate?: string;
  initialSlot?: "FULL_DAY" | "MORNING" | "EVENING";
}

export function BookingWizard({
  initialVenue = "marriage-lawn",
  initialDate,
  initialSlot = "FULL_DAY",
}: BookingWizardProps) {
  const t = useTranslations("booking");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Booking state
  const [venueSlug, setVenueSlug] = useState<"marriage-lawn" | "party-lawn">(initialVenue);
  const [slot, setSlot] = useState<"FULL_DAY" | "MORNING" | "EVENING">(initialSlot);
  
  const defaultDate = initialDate || (() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().slice(0, 10);
  })();
  const [eventDate, setEventDate] = useState(defaultDate);

  const [eventType, setEventType] = useState("WEDDING");
  const [guestCount, setGuestCount] = useState(venueSlug === "marriage-lawn" ? 800 : 250);

  // Client Details
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientCity, setClientCity] = useState("");
  const [notes, setNotes] = useState("");

  // Error & Status
  const [errorMsg, setErrorMsg] = useState("");
  const [conflictWarning, setConflictWarning] = useState(false);

  // Dynamic Price Calculation (in Paise)
  // Marriage lawn base: ₹1,80,000 (18000000 paise). Party lawn: ₹75,000 (7500000 paise)
  const baseRatePaise = venueSlug === "marriage-lawn" ? 18000000 : 7500000;
  const slotMultiplier = slot === "FULL_DAY" ? 1.0 : 0.6;
  const totalAmountPaise = Math.round(baseRatePaise * slotMultiplier);
  const advanceTokenPaise = Math.round(totalAmountPaise * 0.25);
  const balanceDuePaise = totalAmountPaise - advanceTokenPaise;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setConflictWarning(false);

    const payload = {
      venueSlug,
      eventDate,
      slot,
      eventType: eventType as any,
      clientName,
      clientPhone,
      clientEmail: clientEmail || undefined,
      clientCity,
      guestCount: Number(guestCount),
      notes: notes || undefined,
    };

    startTransition(async () => {
      const res = await createBookingAction(payload);
      if (!res.success) {
        if (res.conflict) {
          setConflictWarning(true);
        }
        setErrorMsg(res.error || "Failed to reserve celebration date.");
        return;
      }

      // If simulated Razorpay or live, we can proceed to confirmation
      // Auto-confirm simulated payment for smooth preview
      if (res.razorpayOrder?.id) {
        await confirmPaymentAction({
          bookingId: res.bookingId,
          razorpayOrderId: res.razorpayOrder.id,
          razorpayPaymentId: `pay_auto_${Date.now()}`,
          razorpaySignature: "simulated_valid",
        });
      }

      router.push(`/booking/confirmation?ref=${res.bookingRef}`);
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-10">
        <Badge variant="gold" className="mb-2">
          Guaranteed Exclusivity
        </Badge>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-ink-900">
          {t("title")}
        </h1>
        <RoyalFlourish className="my-2 opacity-80" />
        <p className="text-sm text-ink-600 max-w-xl mx-auto">
          {t("subtitle")}
        </p>
      </div>

      <Card ornate className="bg-white shadow-xl border-gold-300">
        {conflictWarning && (
          <div className="mb-6 p-4 rounded-sm bg-crimson-50 border border-crimson-300 text-crimson-900 flex items-start gap-3 animate-fade-in">
            <AlertCircle className="w-5 h-5 text-crimson-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm">Date Conflict Detected</p>
              <p className="text-xs mt-0.5">
                Another family has already reserved this lawn for {eventDate}. Because we strictly honor the 1-wedding-per-day rule, please choose an alternative date.
              </p>
            </div>
          </div>
        )}

        {errorMsg && !conflictWarning && (
          <div className="mb-6 p-4 rounded-sm bg-crimson-50 border border-crimson-300 text-crimson-800 text-xs">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Step 1: Venue & Date */}
          <div>
            <h3 className="font-heading text-lg font-bold text-ink-900 pb-2 border-b border-gold-200/50 mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-crimson-700 text-ivory-100 text-xs flex items-center justify-center font-bold">
                1
              </span>
              <span>{t("step1")}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                  {t("selectVenue")} *
                </label>
                <select
                  value={venueSlug}
                  onChange={(e) => {
                    const v = e.target.value as "marriage-lawn" | "party-lawn";
                    setVenueSlug(v);
                    setGuestCount(v === "marriage-lawn" ? 800 : 250);
                  }}
                  className="w-full h-11 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
                >
                  <option value="marriage-lawn">The Grand Marriage Lawn (800 - 2,000 Guests)</option>
                  <option value="party-lawn">The Emerald Party Lawn (150 - 600 Guests)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                  {t("selectDate")} *
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  required
                  className="w-full h-11 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                  {t("slotType")} *
                </label>
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value as any)}
                  className="w-full h-11 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
                >
                  <option value="FULL_DAY">{t("slotFullDay")}</option>
                  <option value="EVENING">{t("slotEvening")}</option>
                  <option value="MORNING">{t("slotMorning")}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                  {t("eventType")} *
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full h-11 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
                >
                  <option value="WEDDING">{t("eventWedding")}</option>
                  <option value="SANGEET_MEHENDI">{t("eventSangeet")}</option>
                  <option value="RING_CEREMONY">{t("eventEngagement")}</option>
                  <option value="BIRTHDAY_PARTY">{t("eventBirthday")}</option>
                  <option value="CORPORATE_EVENT">{t("eventCorporate")}</option>
                </select>
              </div>
            </div>
          </div>

          {/* Step 2: Guest Details */}
          <div>
            <h3 className="font-heading text-lg font-bold text-ink-900 pb-2 border-b border-gold-200/50 mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-crimson-700 text-ivory-100 text-xs flex items-center justify-center font-bold">
                2
              </span>
              <span>{t("step3")}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                  {t("clientName")} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Yashwardhan Singh"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full h-11 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                  {t("clientPhone")} *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full h-11 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                  {t("clientCity")} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Varanasi / Lucknow"
                  value={clientCity}
                  onChange={(e) => setClientCity(e.target.value)}
                  className="w-full h-11 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                  {t("guestCount")} *
                </label>
                <input
                  type="number"
                  required
                  min={50}
                  max={4000}
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full h-11 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                  {t("clientEmail")}
                </label>
                <input
                  type="email"
                  placeholder="name@example.com (for booking receipt)"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full h-11 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                  {t("notes")}
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Mandap arrival time, special dietary preferences, baraat band coordination..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
                />
              </div>
            </div>
          </div>

          {/* Step 3: Transparent Financial Breakdown */}
          <div className="p-6 rounded-sm bg-ivory-100 border border-gold-300">
            <h4 className="font-heading text-base font-bold text-ink-900 mb-4 flex items-center justify-between">
              <span>{t("priceBreakdown")}</span>
              <span className="text-xs text-gold-700 font-semibold uppercase tracking-wider">
                All Rates in INR
              </span>
            </h4>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-center justify-between text-ink-700">
                <span>{t("baseVenueCharge")} ({venueSlug === "marriage-lawn" ? "Marriage Lawn" : "Party Lawn"} • {slot})</span>
                <span className="font-semibold text-ink-900">{formatMoneyPaise(totalAmountPaise)}</span>
              </div>
              <div className="flex items-center justify-between text-forest-700">
                <span>{t("includedRooms")}</span>
                <span className="font-semibold">Complimentary (₹0)</span>
              </div>
              <div className="pt-3 border-t border-gold-200/60 flex items-center justify-between text-sm sm:text-base font-bold text-ink-900">
                <span>Total Celebration Investment</span>
                <span className="text-crimson-700">{formatMoneyPaise(totalAmountPaise)}</span>
              </div>
              <div className="pt-2 border-t border-dashed border-gold-300 flex items-center justify-between text-xs sm:text-sm text-gold-800 font-bold bg-gold-50/60 p-2.5 rounded-sm">
                <span>{t("advanceDeposit")}</span>
                <span className="text-base text-gold-900">{formatMoneyPaise(advanceTokenPaise)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-ink-500 px-2.5">
                <span>{t("balanceOnArrival")}</span>
                <span>{formatMoneyPaise(balanceDuePaise)}</span>
              </div>
            </div>
          </div>

          {/* Submission Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row gap-4">
            <Button
              type="submit"
              disabled={isPending}
              variant="gold"
              size="lg"
              className="flex-1 py-4 text-base font-bold gap-2 shadow-lg"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Securing Calendar Slot...</span>
                </>
              ) : (
                <>
                  <CreditCard className="w-5 h-5" />
                  <span>Pay Token Advance ({formatMoneyPaise(advanceTokenPaise)})</span>
                </>
              )}
            </Button>

            <a
              href={`https://wa.me/919458586766?text=Namaste%20Asha%20Celebration,%20I%20want%20to%20reserve%20${venueSlug}%20on%20${eventDate}%20for%20${clientName}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:w-auto"
            >
              <Button
                type="button"
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto py-4 text-base gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Reserve via WhatsApp</span>
              </Button>
            </a>
          </div>
        </form>
      </Card>
    </div>
  );
}
