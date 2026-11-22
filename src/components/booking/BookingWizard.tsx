"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import { Card } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Badge } from "@/ui/Badge";
import { RoyalFlourish } from "@/ui/Ornament";
import { createBookingAction } from "@/app/actions/booking";
import {
  Calendar,
  AlertCircle,
  Loader2,
  CreditCard,
  MessageCircle,
} from "lucide-react";
import { SITE_CONTENT, isPlaceholder } from "@/data/site-content";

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
  const locale = useLocale() as "en" | "hi";
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const { business, venues } = SITE_CONTENT;
  const hasWhatsapp = !isPlaceholder(business.whatsapp);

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
  const [guestCount, setGuestCount] = useState(100);

  // Client Details
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientCity, setClientCity] = useState("");
  const [notes, setNotes] = useState("");

  // Error & Status
  const [errorMsg, setErrorMsg] = useState("");
  const [conflictWarning, setConflictWarning] = useState(false);

  const currentVenue = venueSlug === "marriage-lawn" ? venues.marriageLawn : venues.partyLawn;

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

      router.push(`/booking/confirmation?ref=${res.bookingRef}`);
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-10">
        <Badge variant="gold" className="mb-2">
          Asha Celebration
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
              <p className="font-bold text-sm">Date Conflict</p>
              <p className="text-xs mt-0.5">
                Another booking already exists for this space on {eventDate}. Please choose another date or slot.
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
                  onChange={(e) => setVenueSlug(e.target.value as "marriage-lawn" | "party-lawn")}
                  className="w-full h-11 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
                >
                  <option value="marriage-lawn">{venues.marriageLawn.name[locale]}</option>
                  <option value="party-lawn">{venues.partyLawn.name[locale]}</option>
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
                  placeholder="Your Full Name"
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
                  placeholder="10-digit mobile number"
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
                  placeholder="Your City"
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
                  placeholder="name@example.com (optional)"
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
                  placeholder="Special requests or requirements..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
                />
              </div>
            </div>
          </div>

          {/* Step 3: Tariff Notice */}
          <div className="p-6 rounded-sm bg-ivory-100 border border-gold-300">
            <h4 className="font-heading text-base font-bold text-ink-900 mb-2">
              Tariff & Pricing
            </h4>
            <div className="text-xs text-ink-600 leading-relaxed space-y-1">
              <div>
                <span>Selected Space: </span>
                <span className="font-semibold text-ink-900">{currentVenue.name[locale]}</span>
                <span> • Indicative Base Fee: </span>
                <span className="font-semibold text-crimson-700">{currentVenue.priceNote[locale]}</span>
              </div>
              <p>
                Final quote is customized according to your guest count, catering preferences, and chosen setup.
              </p>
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
                  <span>Checking Availability...</span>
                </>
              ) : (
                <>
                  <Calendar className="w-5 h-5" />
                  <span>Submit Date Reservation Request</span>
                </>
              )}
            </Button>

            {hasWhatsapp && (
              <a
                href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, "")}?text=Namaste%20Asha%20Celebration,%20I%20want%20to%20inquire%20about%20booking%20dates.`}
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
                  <span>Inquire on WhatsApp</span>
                </Button>
              </a>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
}
