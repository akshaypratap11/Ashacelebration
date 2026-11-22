"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "@/i18n/routing";
import { useSearchParams } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { Button } from "@/components/ui/Button";
import { GoldDivider } from "@/components/ui/GoldDivider";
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
  initialType?: string;
  initialGuests?: string | number;
}

export function BookingWizard({
  initialVenue = "marriage-lawn",
  initialDate,
  initialSlot = "FULL_DAY",
  initialType,
  initialGuests,
}: BookingWizardProps) {
  const t = useTranslations("booking");
  const locale = useLocale() as "en" | "hi";
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const { business, venues } = SITE_CONTENT;
  const hasWhatsapp = !isPlaceholder(business.whatsapp);

  // Read query parameters directly via useSearchParams()
  const qVenue = searchParams?.get("venue") as "marriage-lawn" | "party-lawn" | null;
  const qDate = searchParams?.get("date");
  const qSlot = searchParams?.get("slot") as "FULL_DAY" | "MORNING" | "EVENING" | null;
  const qType = searchParams?.get("type");
  const qGuests = searchParams?.get("guests");

  // Booking state
  const [venueSlug, setVenueSlug] = useState<"marriage-lawn" | "party-lawn">(
    qVenue || initialVenue || "marriage-lawn"
  );
  const [slot, setSlot] = useState<"FULL_DAY" | "MORNING" | "EVENING">(
    qSlot || initialSlot || "FULL_DAY"
  );
  
  const defaultDate = qDate || initialDate || (() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().slice(0, 10);
  })();
  const [eventDate, setEventDate] = useState(defaultDate);

  const resolveInitialType = (val?: string | null) => {
    if (!val) return "WEDDING";
    const u = val.toUpperCase();
    if (u.includes("ENGAGEMENT") || val.includes("सगाई")) return "RING_CEREMONY";
    if (u.includes("BIRTHDAY") || val.includes("जन्मदिन")) return "BIRTHDAY_PARTY";
    if (u.includes("ANNIVERSARY") || val.includes("सालगिरह")) return "BIRTHDAY_PARTY";
    if (u.includes("CORPORATE") || val.includes("कॉर्पोरेट")) return "CORPORATE_EVENT";
    if (u.includes("SANGEET") || val.includes("संगीत") || val.includes("मेहंदी")) return "SANGEET_MEHENDI";
    return "WEDDING";
  };

  const [eventType, setEventType] = useState(resolveInitialType(qType || initialType));
  const [guestCount, setGuestCount] = useState(
    Number(qGuests || initialGuests) || 100
  );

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
        <span className="text-eyebrow font-medium text-gold uppercase tracking-[0.22em] block mb-2">
          {business.wordmark}
        </span>
        <h1 className="text-h1 font-heading font-normal text-ink">
          {t("title")}
        </h1>
        <GoldDivider className="my-2.5 opacity-60" />
        <p className="text-body font-light text-ink/75 max-w-xl mx-auto">
          {t("subtitle")}
        </p>
      </div>

      <div className="bg-ivory-dark/30 border border-gold/30 rounded-[2px] p-6 sm:p-10 shadow-xs">
        {conflictWarning && (
          <div className="mb-6 p-4 rounded-[2px] bg-maroon/10 border border-maroon/30 text-ink flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-maroon shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-sm text-maroon">Date Conflict</p>
              <p className="text-xs text-ink/80 mt-0.5">
                Another booking already exists for this space on {eventDate}. Please choose another date or slot.
              </p>
            </div>
          </div>
        )}

        {errorMsg && !conflictWarning && (
          <div className="mb-6 p-4 rounded-[2px] bg-maroon/10 border border-maroon/30 text-maroon text-xs">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Step 1: Venue & Date */}
          <div>
            <h3 className="font-heading text-lg font-normal text-ink pb-2 border-b border-gold/20 mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-[2px] bg-maroon text-ivory text-xs flex items-center justify-center font-medium">
                1
              </span>
              <span>{t("step1")}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1.5">
                  {t("selectVenue")} *
                </label>
                <select
                  value={venueSlug}
                  onChange={(e) => setVenueSlug(e.target.value as "marriage-lawn" | "party-lawn")}
                  className="w-full h-11 px-3 text-xs uppercase tracking-wider rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold font-medium"
                >
                  <option value="marriage-lawn">{venues.marriageLawn.name[locale]}</option>
                  <option value="party-lawn">{venues.partyLawn.name[locale]}</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1.5">
                  {t("selectDate")} *
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  required
                  className="w-full h-11 px-3 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1.5">
                  {t("slotType")} *
                </label>
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value as any)}
                  className="w-full h-11 px-3 text-xs uppercase tracking-wider rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold font-medium"
                >
                  <option value="FULL_DAY">{t("slotFullDay")}</option>
                  <option value="EVENING">{t("slotEvening")}</option>
                  <option value="MORNING">{t("slotMorning")}</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1.5">
                  {t("eventType")} *
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full h-11 px-3 text-xs uppercase tracking-wider rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold font-medium"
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
            <h3 className="font-heading text-lg font-normal text-ink pb-2 border-b border-gold/20 mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-[2px] bg-maroon text-ivory text-xs flex items-center justify-center font-medium">
                2
              </span>
              <span>{t("step3")}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1.5">
                  {t("clientName")} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full h-11 px-3 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1.5">
                  {t("clientPhone")} *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full h-11 px-3 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1.5">
                  {t("clientCity")} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your City"
                  value={clientCity}
                  onChange={(e) => setClientCity(e.target.value)}
                  className="w-full h-11 px-3 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1.5">
                  {t("guestCount")} *
                </label>
                <input
                  type="number"
                  required
                  min={50}
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full h-11 px-3 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1.5">
                  {t("clientEmail")}
                </label>
                <input
                  type="email"
                  placeholder="name@example.com (optional)"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full h-11 px-3 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1.5">
                  {t("notes")}
                </label>
                <textarea
                  rows={2}
                  placeholder="Special requests or requirements..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold font-medium"
                />
              </div>
            </div>
          </div>

          {/* Step 3: Tariff Notice */}
          <div className="p-5 rounded-[2px] bg-ivory border border-gold/30">
            <h4 className="font-heading text-sm font-medium text-ink mb-1">
              Reservation & Tariff Guidance
            </h4>
            <div className="text-xs text-ink/70 font-light leading-relaxed space-y-1">
              <div>
                <span>Selected Sanctuary: </span>
                <span className="font-medium text-ink">{currentVenue.name[locale]}</span>
              </div>
              <p>
                Formal contract and custom package quote will be presented based on your celebration requirements.
              </p>
            </div>
          </div>

          {/* Submission Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
            <Button
              type="submit"
              disabled={isPending}
              variant="primary"
              size="lg"
              className="flex-1 gap-2 shadow-xs"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-gold" />
                  <span>Reserving Celebration Date...</span>
                </>
              ) : (
                <>
                  <Calendar className="w-4 h-4 text-gold-light" />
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
                  className="w-full sm:w-auto gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire on WhatsApp</span>
                </Button>
              </a>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
